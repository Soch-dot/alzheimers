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
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const speakTimerRef = useRef<number | null>(null);
  const { meta } = useI18n();

  const ttsSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  // Populate voices asynchronously (Chrome/Edge fire voiceschanged after initial load)
  useEffect(() => {
    if (!ttsSupported) return;
    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      if (list.length > 0) setVoices(list);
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
      if (speakTimerRef.current !== null) {
        window.clearTimeout(speakTimerRef.current);
        speakTimerRef.current = null;
      }

      try {
        window.speechSynthesis.cancel();
        window.speechSynthesis.resume?.();

        // Short delay prevents Chrome/Windows from dropping speak() right after cancel()
        speakTimerRef.current = window.setTimeout(() => {
          try {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = meta.speechLang;
            utterance.rate = 0.92;

            const available =
              voices.length > 0 ? voices : window.speechSynthesis.getVoices();
            const target = meta.speechLang.toLowerCase();
            const langPrefix = target.split('-')[0];

            const match =
              available.find((v) => v.lang.toLowerCase() === target) ??
              available.find((v) =>
                v.lang.toLowerCase().replace('_', '-').startsWith(`${langPrefix}-`)
              ) ??
              available.find((v) => v.lang.toLowerCase().startsWith(langPrefix)) ??
              (langPrefix === 'mr'
                ? available.find((v) => v.lang.toLowerCase().startsWith('hi'))
                : undefined) ??
              available.find((v) => v.lang.toLowerCase().includes('in')) ??
              available[0];

            if (match) {
              utterance.voice = match;
              utterance.lang = match.lang;
            }

            utterance.onstart = () => setSpeaking(true);
            utterance.onend = () => {
              utteranceRef.current = null;
              setSpeaking(false);
            };
            utterance.onerror = () => {
              utteranceRef.current = null;
              setSpeaking(false);
            };

            utteranceRef.current = utterance;
            setSpeaking(true);
            window.speechSynthesis.speak(utterance);
          } catch {
            setSpeaking(false);
          }
        }, 45);
      } catch {
        setSpeaking(false);
      }
    },
    [ttsSupported, meta.speechLang, voices]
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
