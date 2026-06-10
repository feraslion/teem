import React from 'react';
import { Language, Theme } from '../types';
import { Sun, Moon, Bell, Globe, ArrowLeftRight, Wifi, WifiOff, LogOut, Shield } from 'lucide-react';

interface HeaderProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  exchangeRate: number;
  unreadCount: number;
  offlineMode: boolean;
  currentUser: { nameAr: string; nameEn: string; roleAr: string; roleEn: string } | null;
  onLogout: () => void;
  setCurrentTab: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  setLanguage,
  theme,
  setTheme,
  exchangeRate,
  unreadCount,
  offlineMode,
  currentUser,
  onLogout,
  setCurrentTab,
}) => {
  const isAr = language === 'ar';

  return (
    <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-slate-100 bg-white px-6 dark:border-zinc-900 dark:bg-zinc-950 transition-colors duration-200">
      {/* Search / Left Header section Info */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          {currentUser ? (
            <div className={`flex items-center gap-3 ${isAr ? 'flex-row-reverse text-right' : 'text-left'}`}>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-indigo-600 to-violet-700 text-white font-bold text-sm shadow-sm">
                {isAr ? 'ك ح' : 'CL'}
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-semibold text-slate-800 dark:text-zinc-100">
                  {isAr ? currentUser.nameAr : currentUser.nameEn}
                </p>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-zinc-400">
                  <span className="flex h-1.5 w-1.5 rounded-full bg-indigo-600"></span>
                  <span>{isAr ? currentUser.roleAr : currentUser.roleEn}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-sm text-slate-500">{isAr ? 'زائر غير مسجل' : 'Guest Mode'}</div>
          )}
        </div>

        {/* Vertical Separator */}
        <span className="h-6 w-px bg-slate-100 dark:bg-zinc-800 hidden sm:block"></span>

        {/* Live Currency Rate Widget */}
        <div className="hidden md:flex items-center gap-2 rounded-full bg-slate-50 px-3.5 py-1.5 text-xs text-slate-700 border border-slate-150 dark:bg-zinc-900/60 dark:text-zinc-300 dark:border-zinc-850">
          <ArrowLeftRight className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
          <span className="font-semibold font-mono text-center">
            {isAr ? `صرف السوق المالي: ١ $ = ${exchangeRate.toLocaleString()} ل.ل.` : `Exchange Rate: 1 $ = ${exchangeRate.toLocaleString()} LBP`}
          </span>
        </div>
      </div>

      {/* Buttons / Right Header section */}
      <div className="flex items-center gap-3">
        {/* Offline indicator */}
        <div 
          onClick={() => setCurrentTab('settings')}
          className={`cursor-pointer flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold border ${
            offlineMode 
              ? 'bg-amber-50 text-amber-700 border-amber-200/60 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/30' 
              : 'bg-indigo-50 text-indigo-700 border-indigo-200/60 dark:bg-indigo-950/20 dark:text-indigo-400 dark:border-indigo-900/30'
          }`}
          title={isAr ? 'انقر لتفضيلات البيانات وقاعدة البيانات' : 'Click for data & DB preferences'}
        >
          {offlineMode ? (
            <>
              <WifiOff className="h-3.5 w-3.5" />
              <span className="hidden lg:inline">{isAr ? 'وضع محلي' : 'Offline'}</span>
            </>
          ) : (
            <>
              <Wifi className="h-3.5 w-3.5 animate-pulse" />
              <span className="hidden lg:inline">{isAr ? 'سحابي متصل' : 'Sync Live'}</span>
            </>
          )}
        </div>

        {/* Language Switcher */}
        <button
          onClick={() => setLanguage(isAr ? 'en' : 'ar')}
          className="flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-350 dark:hover:bg-zinc-800 transition"
          aria-label="Toggle language"
        >
          <Globe className="h-4 w-4 text-slate-500 dark:text-zinc-400" />
          <span>{isAr ? 'English' : 'العربية'}</span>
        </button>

        {/* Dark Mode Theme Switcher */}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-650 hover:bg-slate-50 hover:text-slate-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 transition"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
        </button>

        {/* Notifications Quick Access */}
        <button
          onClick={() => setCurrentTab('notifications')}
          className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-650 hover:bg-slate-50 hover:text-slate-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100 transition"
          aria-label="View notifications"
        >
          <Bell className="h-4.5 w-4.5" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white shadow-sm ring-2 ring-white dark:ring-zinc-950">
              {unreadCount}
            </span>
          )}
        </button>

        {currentUser && (
          <button
            onClick={onLogout}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-rose-200 bg-rose-50/50 text-rose-600 hover:bg-rose-100 dark:border-rose-950/40 dark:bg-rose-950/20 dark:text-rose-450 dark:hover:bg-rose-950/40 transition"
            title={isAr ? 'تسجيل الخروج الذاتي' : 'Instant Logout'}
          >
            <LogOut className="h-4 w-4" />
          </button>
        )}
      </div>
    </header>
  );
};
