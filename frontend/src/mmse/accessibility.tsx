import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n';

export type TextSize = 'normal' | 'large' | 'xl';

interface AccessibilitySettings {
  textSize: TextSize;
  highContrast: boolean;
  autoRead: boolean;
}

interface AccessibilityContextValue extends AccessibilitySettings {
  setTextSize: (size: TextSize) => void;
  setHighContrast: (enabled: boolean) => void;
  setAutoRead: (enabled: boolean) => void;
  speaking: boolean;
  ttsSupported: boolean;
  speak: (text: string) => void;
  stopSpeaking: () => void;
}

const STORAGE_KEY = 'cogniguard_a11y_v1';

const DEFAULT_SETTINGS: AccessibilitySettings = {
  textSize: 'normal',
  highContrast: false,
  autoRead: false,
};

function loadSettings(): AccessibilitySettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<AccessibilitySettings>;
    return {
      textSize:
        parsed.textSize === 'large' || parsed.textSize === 'xl'
          ? parsed.textSize
          : 'normal',
      highContrast: Boolean(parsed.highContrast),
      autoRead: Boolean(parsed.autoRead),
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

const AccessibilityContext = createContext<AccessibilityContextValue>({
  ...DEFAULT_SETTINGS,
  setTextSize: () => {},
  setHighContrast: () => {},
  setAutoRead: () => {},
  speaking: false,
  ttsSupported: false,
  speak: () => {},
  stopSpeaking: () => {},
});

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [settings, setSettings] = useState<AccessibilitySettings>(loadSettings);
  const [speaking, setSpeaking] = useState(false);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const speakTimerRef = useRef<number | null>(null);
  const resumeTimerRef = useRef<number | null>(null);
  const { meta } = useI18n();

  const ttsSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  // Populate voices asynchronously (Chrome/Edge fire voiceschanged after initial load)
  useEffect(() => {
    if (!ttsSupported) return;
    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      if (list.length > 0) voicesRef.current = list;
    };
    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
    };
  }, [ttsSupported]);

  useEffect(() => {
    document.documentElement.dataset.textSize = settings.textSize;
    document.documentElement.dataset.contrast = settings.highContrast
      ? 'high'
      : 'normal';
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // ignore
    }
  }, [settings]);

  const stopSpeaking = useCallback(() => {
    if (speakTimerRef.current !== null) {
      window.clearTimeout(speakTimerRef.current);
      speakTimerRef.current = null;
    }
    if (resumeTimerRef.current !== null) {
      window.clearInterval(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
    if (!ttsSupported) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
    utteranceRef.current = null;
    setSpeaking(false);
  }, [ttsSupported]);

  const speak = useCallback(
    (text: string) => {
      if (!ttsSupported || !text.trim()) return;
      const synth = window.speechSynthesis;

      const clearResumeWatchdog = () => {
        if (resumeTimerRef.current !== null) {
          window.clearInterval(resumeTimerRef.current);
          resumeTimerRef.current = null;
        }
      };

      const start = () => {
        try {
          const utterance = new SpeechSynthesisUtterance(text);
          const requested = (meta.speechLang || 'en-IN').toLowerCase();
          const langPrefix = requested.split('-')[0];
          const norm = (l: string) => l.toLowerCase().replace('_', '-');

          // Voices can arrive late; refresh synchronously on each click.
          const fresh = synth.getVoices();
          if (fresh.length > 0) voicesRef.current = fresh;
          const pool = voicesRef.current;

          const match =
            pool.find((v) => norm(v.lang) === requested) ??
            pool.find((v) => norm(v.lang).startsWith(`${langPrefix}-`)) ??
            pool.find((v) => norm(v.lang).startsWith(langPrefix)) ??
            (langPrefix === 'mr'
              ? pool.find((v) => norm(v.lang).startsWith('hi'))
              : undefined);

          if (match) {
            utterance.voice = match;
            utterance.lang = match.lang;
          } else {
            // Chrome/Edge on Windows stay completely silent when utterance.lang
            // has no installed voice, so fall back to the system default voice.
            utterance.lang = navigator.language || 'en-US';
          }
          utterance.rate = 0.92;
          utterance.pitch = 1;
          utterance.volume = 1;

          utterance.onstart = () => {
            clearResumeWatchdog();
            setSpeaking(true);
          };
          utterance.onend = () => {
            clearResumeWatchdog();
            utteranceRef.current = null;
            setSpeaking(false);
          };
          utterance.onerror = () => {
            clearResumeWatchdog();
            utteranceRef.current = null;
            setSpeaking(false);
          };

          // Keep a strong reference: Chrome may garbage-collect the utterance
          // mid-sentence and cut the audio off.
          utteranceRef.current = utterance;
          setSpeaking(true);
          synth.speak(utterance);
          // Chrome sometimes parks synthesis in a paused state right after speak().
          try {
            synth.resume();
          } catch {
            // ignore
          }
          resumeTimerRef.current = window.setInterval(() => {
            try {
              if (synth.paused) synth.resume();
              if (!synth.speaking && !synth.pending) clearResumeWatchdog();
            } catch {
              clearResumeWatchdog();
            }
          }, 250);
        } catch {
          setSpeaking(false);
        }
      };

      // A cancel() immediately followed by speak() is silently dropped on
      // Chrome/Windows. Only delay when we actually need to cancel something,
      // otherwise speak inside the user gesture (needed on iOS Safari).
      if (speakTimerRef.current !== null) {
        window.clearTimeout(speakTimerRef.current);
        speakTimerRef.current = null;
      }
      if (synth.speaking || synth.pending) {
        try {
          synth.cancel();
        } catch {
          // ignore
        }
        speakTimerRef.current = window.setTimeout(() => {
          speakTimerRef.current = null;
          start();
        }, 90);
      } else {
        start();
      }
    },
    [ttsSupported, meta.speechLang]
  );

  useEffect(() => () => stopSpeaking(), [stopSpeaking]);

  const setTextSize = useCallback(
    (textSize: TextSize) => setSettings((prev) => ({ ...prev, textSize })),
    []
  );
  const setHighContrast = useCallback(
    (highContrast: boolean) => setSettings((prev) => ({ ...prev, highContrast })),
    []
  );
  const setAutoRead = useCallback(
    (autoRead: boolean) => setSettings((prev) => ({ ...prev, autoRead })),
    []
  );

  return (
    <AccessibilityContext.Provider
      value={{
        ...settings,
        setTextSize,
        setHighContrast,
        setAutoRead,
        speaking,
        ttsSupported,
        speak,
        stopSpeaking,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = (): AccessibilityContextValue =>
  useContext(AccessibilityContext);
