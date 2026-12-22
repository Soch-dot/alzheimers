import React from 'react';
import { useI18n } from '../i18n';
import { CogniGuardLogo } from './CogniGuardLogo';

interface LayoutProps {
  children: React.ReactNode;
  compactHero?: boolean;
  topActions?: React.ReactNode;
  sidebar?: React.ReactNode;
  sidebarExpanded?: boolean;
  onLogoClick?: () => void;
  /** Optional wider content column for the assessment screens. */
  wide?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  topActions,
  sidebar,
  sidebarExpanded = false,
  onLogoClick,
  wide = false,
}) => {
  const { t } = useI18n();
  return (
    <div className="h-dvh w-full flex overflow-hidden cg-page">
      {sidebar}

      <div className="flex-1 min-w-0 flex flex-col overflow-hidden">
        <header className="shrink-0 border-b-2 border-current/10 cg-page/95 backdrop-blur-md">
          <div className="max-w-5xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onLogoClick}
              title="Go to Home"
              className={`${sidebarExpanded ? 'md:hidden ' : ''}flex items-center gap-2.5 min-w-0 text-left group`}
            >
              <CogniGuardLogo className="w-8 h-8 md:hidden" />
              <span className="text-lg font-black tracking-tight truncate group-hover:underline">
                {t('app.title')}
              </span>
            </button>

            {topActions && (
              <div className="flex items-center gap-2 shrink-0 ml-auto">{topActions}</div>
            )}
          </div>
        </header>

        <main className="flex-1 overflow-y-auto overflow-x-hidden">
          <div className={`${wide ? 'max-w-[1400px]' : 'max-w-5xl'} w-full mx-auto px-3 sm:px-6 py-4 sm:py-6 pb-24 md:pb-8`}>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
