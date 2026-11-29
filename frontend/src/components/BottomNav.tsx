import React from 'react';
import { useI18n } from '../i18n';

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
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
        </svg>
      );
    case 'dashboard':
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="7" height="9" rx="1" />
          <rect x="14" y="3" width="7" height="5" rx="1" />
          <rect x="14" y="12" width="7" height="9" rx="1" />
          <rect x="3" y="16" width="7" height="5" rx="1" />
        </svg>
      );
    case 'guide':
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z" />
          <path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z" />
        </svg>
      );
    case 'export':
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
      );
    case 'history':
      return (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
      className={`hidden md:flex md:flex-col shrink-0 border-r border-current/10 cg-page p-3 justify-between transition-all duration-200 ${
        collapsed ? 'md:w-[68px]' : 'md:w-56 lg:w-60'
      }`}
    >
      <div className="space-y-5">
        {/* Logo + Single Collapse/Expand Toggle */}
        <div className={`flex items-center ${collapsed ? 'flex-col gap-2' : 'justify-between gap-2 px-1'}`}>
          <button
            type="button"
            onClick={onHome}
            title="Go to Home / Project Overview"
            className="flex items-center gap-2 min-w-0 text-left group"
          >
            <img
              src="/icons/icon-192x192.png"
              alt="CogniGuard logo"
              className="w-7 h-7 rounded-lg shrink-0 object-contain"
            />
            {!collapsed && (
              <span className="text-base font-extrabold tracking-tight group-hover:underline truncate">
                CogniGuard
              </span>
            )}
          </button>

          {onToggleCollapse && (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="cg-btn-secondary p-1.5 rounded-lg shrink-0"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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

        <nav className="space-y-1.5">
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
                className={`w-full min-h-[44px] rounded-xl flex items-center text-sm font-bold transition-all ${
                  collapsed ? 'justify-center px-2' : 'gap-3 px-3.5'
                } ${
                  isActive ? 'cg-option-active' : 'cg-text-muted hover:opacity-90 cg-subtle border-transparent'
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
              className={`relative w-full min-h-[44px] rounded-xl flex items-center text-sm font-bold cg-text-muted hover:opacity-90 cg-subtle border-transparent transition-all ${
                collapsed ? 'justify-center px-2' : 'justify-between gap-2 px-3.5'
              }`}
            >
              <span className={`flex items-center ${collapsed ? '' : 'gap-3'}`}>
                <NavIcon id="history" />
                {!collapsed && <span>{t('app.history')}</span>}
              </span>
              {!collapsed ? (
                <span className="px-2 py-0.5 rounded-full text-xs cg-card font-bold">
                  {historyCount}
                </span>
              ) : historyCount > 0 ? (
                <span className="absolute top-1 right-1 px-1 min-w-[16px] h-4 rounded-full text-[10px] leading-4 text-center cg-btn-primary font-bold">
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
          className="cg-btn-secondary w-full min-h-[40px] px-3 rounded-xl text-xs font-bold flex items-center justify-center"
        >
          Project Home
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
      <div className="max-w-3xl mx-auto grid grid-cols-5 gap-1 px-2 pt-1.5">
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
              className={`min-h-[46px] rounded-xl flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors ${
                isActive ? 'cg-option-active' : 'cg-text-muted hover:opacity-80'
              }`}
            >
              <NavIcon id={item.id} />
              <span className="hidden sm:inline">{item.label}</span>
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
            className="relative min-h-[46px] rounded-xl flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold cg-text-muted hover:opacity-80 transition-colors"
          >
            <NavIcon id="history" />
            {historyCount > 0 && (
              <span className="absolute top-1 right-2.5 px-1 min-w-[16px] h-4 rounded-full text-[10px] leading-4 text-center cg-btn-primary font-bold">
                {historyCount}
              </span>
            )}
            <span className="hidden sm:inline">{t('app.history')}</span>
          </button>
        )}
      </div>
    </nav>
  );
};
