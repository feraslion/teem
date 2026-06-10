import React, { useState } from 'react';
import { Language, AppNotification } from '../types';
import { 
  BellRing, 
  CheckCircle, 
  Trash2, 
  AlertTriangle, 
  Clock, 
  ShieldAlert, 
  Info,
  X,
  Sliders,
  Mail,
  Smartphone
} from 'lucide-react';

interface NotificationsViewProps {
  language: Language;
  notifications: AppNotification[];
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
  onDeleteNotif: (id: string) => void;
}

export const NotificationsView: React.FC<NotificationsViewProps> = ({
  language,
  notifications,
  onMarkRead,
  onMarkAllRead,
  onDeleteNotif,
}) => {
  const isAr = language === 'ar';

  const [activeTab, setActiveTab] = useState<'all' | 'critical' | 'warning' | 'info'>('all');

  // Preferences local states
  const [emailAlert, setEmailAlert] = useState(true);
  const [smsAlert, setSmsAlert] = useState(false);
  const [browserAlert, setBrowserAlert] = useState(true);

  // Filter notifs
  const filteredNotifs = notifications.filter(n => {
    if (activeTab === 'all') return true;
    return n.priority === activeTab;
  });

  const unreadCount = notifications.filter(n => !n.read).length;
  const criticalCount = notifications.filter(n => n.priority === 'critical' && !n.read).length;
  const warningCount = notifications.filter(n => n.priority === 'warning' && !n.read).length;

  return (
    <div className="space-y-6 animate-fade-in" id="notifications-view">
      
      {/* Page Header */}
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-150 pb-5 dark:border-zinc-800 ${isAr ? 'sm:flex-row-reverse text-right' : 'text-left'}`}>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-zinc-100 flex items-center gap-2">
            <BellRing className="h-5.5 w-5.5 text-indigo-600 dark:text-indigo-400" />
            <span>{isAr ? 'مركز التنبيهات والأمان الفيدرالي' : 'Smart Security & Collections Notifications'}</span>
          </h2>
          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-0.5">
            {isAr 
              ? 'متابعة تنبيهات تجاوز الحد الأدنى للمخزون، متأخرات فواتير العملاء، وسجلات النسخ الاحتياطي وحماية السجلات.' 
              : 'Audit system logs, safety thresholds, and critical ledger collection notifications.'}
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={onMarkAllRead}
            className={`px-4 py-2 rounded-xl bg-zinc-900 text-white hover:bg-zinc-800 text-xs font-semibold dark:bg-zinc-850 dark:hover:bg-zinc-800 transition ${isAr ? 'flex-row-reverse' : ''}`}
          >
            {isAr ? 'تعيين المقروء للكل' : 'Mark All Read'}
          </button>
        )}
      </div>

      {/* Grid Layout: Notifs Console vs Channel Preferences */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Notifs List Feed */}
        <div className="lg:col-span-2 space-y-4">
          
          {/* Active Tab bar filtering */}
          <div className={`p-1.5 bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 rounded-xl flex gap-1.5 overflow-x-auto ${isAr ? 'flex-row-reverse' : ''}`}>
            {(['all', 'critical', 'warning', 'info'] as const).map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                    isActive
                      ? 'bg-indigo-600 text-white font-bold'
                      : 'text-gray-500 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                  }`}
                >
                  {isAr ? (
                    tab === 'all' ? 'كافة الإشعارات' :
                    tab === 'critical' ? 'الحرجة هامة جداً' :
                    tab === 'warning' ? 'التحذيرية' : 'المستندات العامة'
                  ) : tab}
                </button>
              );
            })}
          </div>

          {/* Feed container */}
          <div className="space-y-3">
            {filteredNotifs.length === 0 ? (
              <div className="p-10 rounded-2xl bg-white border border-gray-100 text-center text-gray-400 dark:bg-zinc-900 dark:border-zinc-850">
                {isAr ? 'لا يوجد تنبيهات تطبق هذا التصنيف حالياً.' : 'No alerts indexed under this category.'}
              </div>
            ) : (
              filteredNotifs.map((notif) => {
                const isUnread = !notif.read;
                return (
                  <div 
                    key={notif.id}
                    className={`p-4 rounded-xl border transition-all duration-150 relative ${
                      isUnread 
                        ? 'bg-indigo-50/25 border-indigo-200 dark:bg-indigo-950/5 dark:border-indigo-950/60' 
                        : 'bg-white border-gray-100 dark:bg-zinc-900 dark:border-zinc-850'
                    } ${isAr ? 'text-right' : 'text-left'}`}
                  >
                    {/* Left/Right unread micro dot */}
                    {isUnread && (
                      <span className={`absolute top-4 ${isAr ? 'left-4' : 'right-4'} h-2 w-2 rounded-full bg-indigo-600 animate-pulse`}></span>
                    )}

                    <div className={`flex gap-3 items-start ${isAr ? 'flex-row-reverse' : ''}`}>
                      
                      {/* Priority icon designation */}
                      <span className={`p-2 rounded-xl shrink-0 ${
                        notif.priority === 'critical' ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-450' :
                        notif.priority === 'warning' ? 'bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400' :
                        'bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-450'
                      }`}>
                        {notif.priority === 'critical' ? <ShieldAlert className="h-4.5 w-4.5" /> :
                         notif.priority === 'warning' ? <AlertTriangle className="h-4.5 w-4.5" /> :
                         <Info className="h-4.5 w-4.5" />}
                      </span>

                      {/* Notif texts */}
                      <div className="flex-1 min-w-0 pr-6 pl-2">
                        <div className={`flex items-baseline gap-2 ${isAr ? 'flex-row-reverse' : ''}`}>
                          <h4 className={`text-xs font-bold leading-tight ${isUnread ? 'text-zinc-900 dark:text-white' : 'text-gray-500 dark:text-zinc-400'}`}>
                            {isAr ? notif.titleAr : notif.titleEn}
                          </h4>
                          <span className="text-[10px] text-gray-400 font-mono shrink-0">{notif.time}</span>
                        </div>
                                   {/* Read status click indicator */}
                        {isUnread && (
                          <button
                            onClick={() => onMarkRead(notif.id)}
                            className="mt-2.5 text-[10px] font-extrabold text-indigo-600 dark:text-indigo-400 hover:underline hover:scale-101 inline-flex items-center gap-1"
                          >
                            <CheckCircle className="h-3 w-3" />
                            <span>{isAr ? 'تمييز أنه مقروء ومفحوص' : 'Mark inspected'}</span>
                          </button>
                        )}
                      </div>

                      {/* Delete button option */}
                      <button
                        onClick={() => onDeleteNotif(notif.id)}
                        className="text-gray-300 hover:text-rose-500 p-1 rounded-md transition"
                        title={isAr ? 'مسح الإخطار' : 'Delete notification'}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>

                    </div>
                  </div>
                );
              })
            )}
          </div>

        </div>

        {/* Preferences side panel panel */}
        <div className="p-5 rounded-2xl bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 shadow-sm flex flex-col justify-between">
          <div className="space-y-5">
            
            <div className={`flex items-center gap-2 border-b pb-3 dark:border-zinc-800 ${isAr ? 'flex-row-reverse text-right' : 'text-left'}`}>
              <Sliders className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-xs font-bold text-gray-900 dark:text-zinc-150">
                {isAr ? 'بوابات الإشعار والتواصل التلقائي' : 'Discretionary Notifications Channels'}
              </h3>
            </div>

            <div className="space-y-3">
              {/* Email alerts */}
              <div className={`flex items-center justify-between p-2.5 rounded-lg border border-gray-50 dark:border-zinc-850/40 ${isAr ? 'flex-row-reverse' : ''}`}>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                  <span className="text-xs font-semibold text-gray-700 dark:text-zinc-300">{isAr ? 'إقران البريد الإلكتروني للمحاسب' : 'Accountant Email'}</span>
                </div>
                <input
                  type="checkbox"
                  checked={emailAlert}
                  onChange={(e) => setEmailAlert(e.target.checked)}
                  className="rounded text-indigo-600 focus:ring-indigo-600 h-4 w-4 border-gray-300"
                />
              </div>

              {/* SMS alerts */}
              <div className={`flex items-center justify-between p-2.5 rounded-lg border border-gray-50 dark:border-zinc-850/40 ${isAr ? 'flex-row-reverse' : ''}`}>
                <div className="flex items-center gap-2">
                  <Smartphone className="h-4 w-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                  <span className="text-xs font-semibold text-gray-700 dark:text-zinc-300">{isAr ? 'إرسال SMS عند الفواتير الحرجة' : 'SMS Critical Hooks'}</span>
                </div>
                <input
                  type="checkbox"
                  checked={smsAlert}
                  onChange={(e) => setSmsAlert(e.target.checked)}
                  className="rounded text-indigo-600 focus:ring-indigo-600 h-4 w-4 border-gray-300"
                />
              </div>

              {/* Browser alerts */}
              <div className={`flex items-center justify-between p-2.5 rounded-lg border border-gray-50 dark:border-zinc-850/40 ${isAr ? 'flex-row-reverse' : ''}`}>
                <div className="flex items-center gap-2">
                  <BellRing className="h-4 w-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                  <span className="text-xs font-semibold text-gray-700 dark:text-zinc-300">{isAr ? 'إشعارات المتصفح المنبثقة' : 'In-App Web Alerts'}</span>
                </div>
                <input
                  type="checkbox"
                  checked={browserAlert}
                  onChange={(e) => setBrowserAlert(e.target.checked)}
                  className="rounded text-indigo-600 focus:ring-indigo-600 h-4 w-4 border-gray-300"
                />
              </div>
            </div>

          </div>

          <div className="pt-4 border-t border-gray-50 dark:border-zinc-850 mt-5">
            <p className={`text-[10px] text-gray-400 font-semibold leading-relaxed ${isAr ? 'text-right' : ''}`}>
              {isAr ? 'يتم توجيه وتسيير هذه التنبيهات باستخدام بوابات التوصيل الآمن بالتنسيق مع خادم كابيتال ليدجر في حمرة، بيروت.' : 'Channels routing is secured via standard Hamra, Beirut server API keys.'}
            </p>
          </div>
        </div>

      </div>

    </div>
  );
};
