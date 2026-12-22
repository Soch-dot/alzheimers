import React from 'react';
import { useI18n } from '../i18n';
import { CogniGuardLogo } from './CogniGuardLogo';

export type NavTab = 'assess' | 'dashboard' | 'guide' | 'export';

interface NavProps {
  active: NavTab;
  onSelect: (tab: NavTab) => void;
  onHome?: () => void;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  historyCount?: number;
  onOpenHistory?: () => void;
}

const NavIcon: React.FC<{ id: NavTab | 'history' }> = ({ id }) => {
  switch (id) {
    case 'assess':
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
        </svg>
      );
    case 'dashboard':
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 3v18h18" />
          <path d="M7 14l4-4 4 3 5-6" />
        </svg>
      );
    case 'guide':
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M9.1 9a3 3 0 015.8 1c0 2-3 3-3 3" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      );
    case 'export':
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
      );
    case 'history':
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <polyline points="12 7 12 12 15 15" />
        </svg>
      );
  }
};

export const SidebarNav: React.FC<NavProps> = ({
  active,
  onSelect,
  onHome,
  collapsed = false,
  onToggleCollapse,
  historyCount = 0,
  onOpenHistory,
}) => {
  const { t } = useI18n();

  const items: { id: NavTab; label: string }[] = [
    { id: 'assess', label: t('nav.assess') },
    { id: 'dashboard', label: t('nav.dashboard') },
    { id: 'guide', label: t('nav.guide') },
    { id: 'export', label: t('nav.export') },
  ];

  return (
    <aside
      aria-label="Primary sidebar navigation"
      className={`hidden md:flex md:flex-col shrink-0 border-r-2 border-current/10 cg-card rounded-none border-y-0 border-l-0 p-3.5 justify-between transition-all duration-200 ${
        collapsed ? 'md:w-[74px]' : 'md:w-60 lg:w-64'
      }`}
    >
      <div className="space-y-6">
        <div className={`flex items-center ${collapsed ? 'flex-col gap-2.5' : 'justify-between gap-2 px-1'}`}>
          <button
            type="button"
            onClick={onHome}
            title="Go to Home"
            className="flex items-center gap-2.5 min-w-0 text-left group"
          >
            <CogniGuardLogo className="w-9 h-9" />
            {!collapsed && (
              <span className="text-xl font-black tracking-tight group-hover:underline truncate">
                CogniGuard
              </span>
            )}
          </button>

          {onToggleCollapse && (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label={collapsed ? 'Expand menu' : 'Collapse menu'}
              title={collapsed ? 'Expand menu' : 'Collapse menu'}
              className="cg-btn-secondary p-2 rounded-xl shrink-0"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <line x1="9" y1="3" x2="9" y2="21" />
                {collapsed ? (
                  <polyline points="13 9 16 12 13 15" />
                ) : (
                  <polyline points="15 9 12 12 15 15" />
                )}
              </svg>
            </button>
          )}
        </div>

        <nav className="space-y-2">
          {items.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  navigator.vibrate?.(15);
                  onSelect(item.id);
                }}
                title={item.label}
                aria-label={item.label}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full min-h-[50px] rounded-2xl flex items-center text-base font-extrabold transition-all ${
                  collapsed ? 'justify-center px-2' : 'gap-3.5 px-4'
                } ${
                  isActive
                    ? 'cg-option-active'
                    : 'cg-text-muted border-2 border-transparent hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                <NavIcon id={item.id} />
                {!collapsed && <span>{item.label}</span>}
              </button>
            );
          })}

          {onOpenHistory && (
            <button
              type="button"
              onClick={() => {
                navigator.vibrate?.(15);
                onOpenHistory();
              }}
              title={`${t('app.history')} (${historyCount})`}
              aria-label={`${t('app.history')} (${historyCount})`}
              className={`relative w-full min-h-[50px] rounded-2xl flex items-center text-base font-extrabold cg-text-muted border-2 border-transparent hover:bg-black/5 dark:hover:bg-white/5 transition-all ${
                collapsed ? 'justify-center px-2' : 'justify-between gap-2 px-4'
              }`}
            >
              <span className={`flex items-center ${collapsed ? '' : 'gap-3.5'}`}>
                <NavIcon id="history" />
                {!collapsed && <span>{t('app.history')}</span>}
              </span>
              {!collapsed ? (
                <span className="px-2.5 py-0.5 rounded-full text-xs cg-subtle font-black">
                  {historyCount}
                </span>
              ) : historyCount > 0 ? (
                <span className="absolute top-1 right-1 px-1 min-w-[18px] h-[18px] rounded-full text-[10px] leading-[18px] text-center cg-btn-primary font-black border-0">
                  {historyCount}
                </span>
              ) : null}
            </button>
          )}
        </nav>
      </div>

      {onHome && !collapsed && (
        <button
          type="button"
          onClick={onHome}
          className="cg-btn-secondary w-full min-h-[46px] px-4 rounded-2xl text-sm font-extrabold flex items-center justify-center gap-2"
        >
          ← {t('app.home')}
        </button>
      )}
    </aside>
  );
};

export const BottomNav: React.FC<NavProps> = ({
  active,
  onSelect,
  historyCount = 0,
  onOpenHistory,
}) => {
  const { t } = useI18n();

  const items: { id: NavTab; label: string }[] = [
    { id: 'assess', label: t('nav.assess') },
    { id: 'dashboard', label: t('nav.dashboard') },
    { id: 'guide', label: t('nav.guide') },
    { id: 'export', label: t('nav.export') },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 cg-nav pb-safe overflow-x-hidden"
    >
      <div className="max-w-3xl mx-auto grid grid-cols-5 gap-1 px-1.5 pt-1.5">
        {items.map((item) => {
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                navigator.vibrate?.(15);
                onSelect(item.id);
              }}
              aria-label={item.label}
              title={item.label}
              aria-current={isActive ? 'page' : undefined}
              className={`min-h-[58px] rounded-2xl flex flex-col items-center justify-center gap-1 px-1 text-[11px] font-extrabold leading-tight transition-colors ${
                isActive ? 'cg-option-active' : 'cg-text-muted hover:opacity-80'
              }`}
            >
              <NavIcon id={item.id} />
              <span className="truncate max-w-full">{item.label}</span>
            </button>
          );
        })}

        {onOpenHistory && (
          <button
            type="button"
            onClick={() => {
              navigator.vibrate?.(15);
              onOpenHistory();
            }}
            aria-label={`${t('app.history')} (${historyCount})`}
            title={`${t('app.history')} (${historyCount})`}
            className="relative min-h-[58px] rounded-2xl flex flex-col items-center justify-center gap-1 px-1 text-[11px] font-extrabold leading-tight cg-text-muted hover:opacity-80 transition-colors"
          >
            <NavIcon id="history" />
            {historyCount > 0 && (
              <span className="absolute top-1 right-2 px-1 min-w-[16px] h-4 rounded-full text-[10px] leading-4 text-center cg-btn-primary font-black border-0">
                {historyCount}
              </span>
            )}
            <span className="truncate max-w-full">{t('app.past')}</span>
          </button>
        )}
      </div>
    </nav>
  );
};
