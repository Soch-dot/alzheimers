import React from 'react';
import { useI18n } from '../i18n';

interface LayoutProps {
  children: React.ReactNode;
  compactHero?: boolean;
  topActions?: React.ReactNode;
  sidebar?: React.ReactNode;
  sidebarExpanded?: boolean;
  onLogoClick?: () => void;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  topActions,
  sidebar,
  sidebarExpanded = false,
  onLogoClick,
}) => {
  const { t } = useI18n();
  return (
    <div className="h-dvh w-full flex overflow-hidden cg-page">
      {sidebar}

      <div className="flex-1 min-w-0 flex flex-col overflow-hidden">
        <header className="shrink-0 border-b border-current/10">
          <div className="max-w-5xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={onLogoClick}
              title="Go to Home"
              className={`${sidebarExpanded ? 'md:hidden ' : ''}flex items-center gap-2 min-w-0 text-left group`}
            >
              <img
                src="/icons/icon-192x192.png"
                alt="CogniGuard logo"
                className="w-7 h-7 rounded-lg shrink-0 object-contain"
              />
              <span className="text-sm sm:text-base font-extrabold tracking-tight truncate group-hover:underline">
                {t('app.title')}
              </span>
            </button>

            {topActions && (
              <div className="flex items-center gap-1.5 shrink-0 ml-auto">{topActions}</div>
            )}
          </div>
        </header>

        <main className="flex-1 overflow-y-auto overflow-x-hidden">
          <div className="max-w-5xl mx-auto px-3 sm:px-6 py-2.5 sm:py-4 pb-20 md:pb-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
