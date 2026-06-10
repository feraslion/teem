import React from 'react';
import { Language } from '../types';
import { 
  Building2, 
  LayoutDashboard, 
  FileSpreadsheet, 
  Package, 
  TrendingUp, 
  Users, 
  Coins, 
  CalendarDays, 
  BellRing, 
  Sliders, 
  LogOut,
  Sparkles,
  Lock,
  Shield
} from 'lucide-react';

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  language: Language;
  onLogout: () => void;
  currentUser: any;
  unreadNotifsCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  setCurrentTab,
  language,
  onLogout,
  currentUser,
  unreadNotifsCount,
}) => {
  const isAr = language === 'ar';

  const navItems = [
    {
      id: 'home',
      labelAr: 'نظرة عامة على الأداء',
      labelEn: 'Performance Overview',
      icon: LayoutDashboard,
    },
    {
      id: 'invoices',
      labelAr: 'إدارة الفواتير المعتمدة',
      labelEn: 'Invoices Management',
      icon: FileSpreadsheet,
    },
    {
      id: 'inventory',
      labelAr: 'إدارة المخزن والسلع',
      labelEn: 'Inventory & Products',
      icon: Package,
    },
    {
      id: 'reports',
      labelAr: 'المحاسبة والتقارير المالية',
      labelEn: 'Financial Reports',
      icon: TrendingUp,
    },
    {
      id: 'partners',
      labelAr: 'العملاء والموردين شركائنا',
      labelEn: 'Client & Supplier Partners',
      icon: Users,
    },
    {
      id: 'payroll',
      labelAr: 'جدول الرواتب والعمليات',
      labelEn: 'Payroll Management',
      icon: Coins,
    },
    {
      id: 'tools',
      labelAr: 'الأدوات والتقويم المالي',
      labelEn: 'Financial Tools & Calendar',
      icon: CalendarDays,
    },
    {
      id: 'notifications',
      labelAr: 'مركز التنبيهات الذكي',
      labelEn: 'Smart Notifications',
      icon: BellRing,
      badge: true,
    },
    {
      id: 'settings',
      labelAr: 'إعدادات النظام والضرائب',
      labelEn: 'Ledger & Tax Settings',
      icon: Sliders,
    },
  ];

  return (
    <aside className={`flex h-full w-72 flex-col border-b md:border-b-0 justify-between bg-white text-slate-700 ${isAr ? 'md:border-l text-right' : 'md:border-r text-left'} border-slate-200 dark:bg-zinc-950 dark:text-zinc-200 dark:border-zinc-900 transition-colors duration-200`}>
      <div className="flex flex-col flex-1 overflow-y-auto">
        
        {/* Branding & Logo */}
        <div className={`p-6 flex items-center gap-3 border-b border-slate-100 dark:border-zinc-900 ${isAr ? 'flex-row-reverse' : 'flex-row'}`}>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-600/20">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white font-sans leading-none">
              {isAr ? 'الدفتر المالي المعتمد' : 'Capital Ledger'}
            </h1>
            <p className="text-[9px] font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mt-1.5">
              {isAr ? 'نظام المحاسبة المؤسساتي' : 'Institutional Accounting'}
            </p>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 space-y-1.5 px-4 py-6">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentTab(item.id)}
                className={`w-full flex items-center py-2.5 px-4 rounded-xl text-xs font-medium transition-all duration-205 gap-3 group ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-400 font-bold'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-905 dark:text-zinc-400 dark:hover:bg-zinc-900/60 dark:hover:text-zinc-100'
                } ${isAr ? 'flex-row-reverse text-right' : 'flex-row text-left'}`}
                id={`nav-${item.id}`}
              >
                <Icon className={`h-4.5 w-4.5 shrink-0 ${
                  isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 group-hover:text-slate-600 dark:text-zinc-500 dark:group-hover:text-zinc-300'
                }`} />
                <span className="flex-1 truncate">
                  {isAr ? item.labelAr : item.labelEn}
                </span>

                {item.badge && unreadNotifsCount > 0 && (
                  <span className={`inline-flex shrink-0 items-center justify-center h-5 px-1.5 rounded-full text-[10px] font-bold ${
                    isActive ? 'bg-indigo-100 text-indigo-800' : 'bg-rose-500/10 text-rose-500 border border-rose-500/10'
                  }`}>
                    {unreadNotifsCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Sidebar Footer */}
      {currentUser && (
        <div className="p-4 border-t border-slate-100 bg-slate-50/50 dark:border-zinc-900 dark:bg-zinc-950/60">
          <div className={`flex items-center gap-3 p-2.5 rounded-xl bg-white border border-slate-150 dark:bg-zinc-900/40 dark:border-zinc-850 ${isAr ? 'flex-row-reverse' : 'flex-row'}`}>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-zinc-800 dark:text-indigo-400 font-mono text-xs font-semibold">
              CL
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-slate-800 dark:text-zinc-200 truncate">
                {isAr ? currentUser.nameAr : currentUser.nameEn}
              </p>
              <div className="flex items-center gap-1 mt-0.5">
                <Shield className="h-2.5 w-2.5 text-indigo-600 dark:text-indigo-400" />
                <span className="text-[9px] text-slate-400 dark:text-zinc-500 font-mono truncate">
                  {isAr ? 'مدير العمليات المحاسبية' : 'ERP System Auditor'}
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={onLogout}
            className={`w-full flex items-center justify-center gap-2 mt-3 py-2 px-3 rounded-lg text-xs font-semibold text-rose-600 hover:bg-rose-50 hover:text-rose-700 dark:hover:bg-rose-950/25 dark:text-rose-450 transition duration-150 ${
              isAr ? 'flex-row-reverse' : 'flex-row'
            }`}
          >
            <LogOut className="h-4 w-4" />
            <span>{isAr ? 'تسجيل خروج آمن' : 'Secure Log Out'}</span>
          </button>
        </div>
      )}
    </aside>
  );
};
