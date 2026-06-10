import React, { useState } from 'react';
import { Language, Theme } from '../types';
import { 
  Sliders, 
  Settings, 
  ArrowLeftRight, 
  WifiOff, 
  FolderSync, 
  HardDriveDownload, 
  Database, 
  Zap,
  Printer,
  Compass,
  CheckCircle,
  HelpCircle,
  ArrowRight
} from 'lucide-react';

interface SettingsViewProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  exchangeRate: number;
  setExchangeRate: (rate: number) => void;
  offlineMode: boolean;
  setOfflineMode: (offline: boolean) => void;
  onRestoreDefaults: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  language,
  setLanguage,
  theme,
  setTheme,
  exchangeRate,
  setExchangeRate,
  offlineMode,
  setOfflineMode,
  onRestoreDefaults,
}) => {
  const isAr = language === 'ar';

  const [rateInput, setRateInput] = useState(exchangeRate.toString());
  const [vat, setVat] = useState('11');
  const [fiscalClose, setFiscalClose] = useState('12-31');
  const [dualPrice, setDualPrice] = useState(true);

  // Integration states
  const [useDrive, setUseDrive] = useState(true);
  const [useDropbox, setUseDropbox] = useState(false);
  const [useWhatsApp, setUseWhatsApp] = useState(true);

  const [showSaveMessage, setShowSaveMessage] = useState(false);
  const [dbOptimizing, setDbOptimizing] = useState(false);
  const [dbOptimizedMessage, setDbOptimizedMessage] = useState(false);

  const handleSaveRate = (e: React.FormEvent) => {
    e.preventDefault();
    const rateNum = Number(rateInput);
    if (rateNum > 1000) {
      setExchangeRate(rateNum);
      setShowSaveMessage(true);
      setTimeout(() => setShowSaveMessage(false), 3000);
    }
  };

  const handleOptimizeDb = () => {
    setDbOptimizing(true);
    setDbOptimizedMessage(false);
    setTimeout(() => {
      setDbOptimizing(false);
      setDbOptimizedMessage(true);
      setTimeout(() => setDbOptimizedMessage(false), 4000);
    }, 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in" id="settings-view">
      
      {/* Page Header */}
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-150 pb-5 dark:border-zinc-8050 ${isAr ? 'sm:flex-row-reverse text-right' : 'text-left'}`}>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-zinc-100 flex items-center gap-2">
            <Sliders className="h-5.5 w-5.5 text-indigo-600 dark:text-indigo-400" />
            <span>{isAr ? 'روزنامة تهيئة النظام والعملات والضرائب' : 'Bilingual ERP Core Settings'}</span>
          </h2>
          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-0.5">
            {isAr 
              ? 'تعديل سعر صرف الدولار مقابل الليرة اللبنانية، صيانة قاعدة البيانات المحلية وتعيين محددات القوانين الضريبية المعتمدة.' 
              : 'Calibrate fiscal conversions, sync cloud storage providers, and audit SQLite indexing blocks.'}
          </p>
        </div>
      </div>

      {/* Grid containing forms and details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* USD TO LBP Calibration Form */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 shadow-sm space-y-5">
          <div className={`flex items-center gap-2 border-b pb-3 dark:border-zinc-800 ${isAr ? 'flex-row-reverse text-right' : 'text-left'}`}>
            <ArrowLeftRight className="h-4.5 w-4.5 text-indigo-600 dark:text-indigo-400" />
            <h3 className="text-sm font-bold text-gray-900 dark:text-zinc-100">
              {isAr ? 'تعاير سعر الصرف الرسمي المعتمد في الدفتر' : 'Official Exchange Speed Conversion'}
            </h3>
          </div>

          {showSaveMessage && (
            <div className="p-3 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-900 text-xs font-semibold dark:bg-indigo-950/20 dark:border-indigo-900/40 dark:text-indigo-350">
              {isAr ? 'تم حفظ سعر الصرف وتعميمه على كافة الحسابات والفواتير فوراً!' : 'Exchange rate value synchronized and deployed across all ledgers!'}
            </div>
          )}

          <form onSubmit={handleSaveRate} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={`block text-xs font-semibold text-gray-500 dark:text-zinc-400 mb-1.5 ${isAr ? 'text-right' : ''}`}>
                  {isAr ? 'سعر صرف دولار السوق المالي المقدر (ل.ل.)' : 'Market Dollar Conversion Key (LBP)'}
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-xs text-slate-400 font-bold">ل.ل.</span>
                  <input
                    type="number"
                    value={rateInput}
                    onChange={(e) => setRateInput(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white py-2 pl-10 pr-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 font-mono dark:border-zinc-850 dark:bg-zinc-950 dark:text-white"
                  />
                </div>
                <p className={`text-[10px] text-gray-400 mt-1 ${isAr ? 'text-right' : ''}`}>
                  {isAr ? 'القيمة الشائعة حالياً: 89,500 ل.ل.' : 'Standard value in Lebanon markets: 89,500 LBP'}
                </p>
              </div>

              <div>
                <label className={`block text-xs font-semibold text-gray-500 dark:text-zinc-400 mb-1.5 ${isAr ? 'text-right' : ''}`}>
                  {isAr ? 'نسبة القيمة المضافة VAT المعتمدة (%)' : 'VAT Percentage Value (%)'}
                </label>
                <input
                  type="number"
                  value={vat}
                  onChange={(e) => setVat(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-white py-2 px-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 font-mono dark:border-zinc-850 dark:bg-zinc-950 dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={`block text-xs font-semibold text-gray-500 dark:text-zinc-400 mb-1.5 ${isAr ? 'text-right' : ''}`}>
                  {isAr ? 'تاريخ إغلاق السنة المالية' : 'Fiscal Year Closing Date'}
                </label>
                <input
                  type="text"
                  value={fiscalClose}
                  onChange={(e) => setFiscalClose(e.target.value)}
                  placeholder="e.g. 12-31"
                  className="w-full rounded-xl border border-gray-200 bg-white py-2 px-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 font-mono dark:border-zinc-850 dark:bg-zinc-950 dark:text-white"
                />
              </div>

              {/* Dual price settings toggles */}
              <div className="flex items-center gap-2 pt-6">
                <input
                  type="checkbox"
                  id="dualPriceCheck"
                  checked={dualPrice}
                  onChange={(e) => setDualPrice(e.target.checked)}
                  className="rounded text-indigo-600 focus:ring-indigo-600 h-4 w-4 border-gray-300"
                />
                <label htmlFor="dualPriceCheck" className="text-xs font-semibold text-gray-750 dark:text-zinc-300">
                  {isAr ? 'تمكين عرض السعر المزدوج (دولار وليرة)' : 'Enable Dual USD/LBP Pricing layout'}
                </label>
              </div>
            </div>

            <button
              type="submit"
              className="w-full text-center py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-550 text-white text-xs font-bold transition shadow-lg shadow-indigo-600/10"
            >
              {isAr ? 'حفظ وتطبيق إعدادات السعر والصرف' : 'Commit Fiscal Parameter Adjustments'}
            </button>
          </form>
        </div>

        {/* Offline Toggle & Database Management section */}
        <div className="p-6 rounded-2xl bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 shadow-sm flex flex-col justify-between">
          <div>
            <div className={`flex items-center gap-2 border-b pb-3 mb-4 ${isAr ? 'flex-row-reverse text-right' : 'text-left'}`}>
              <Database className="h-4.5 w-4.5 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-sm font-bold text-gray-900 dark:text-zinc-100">
                {isAr ? 'وضع عدم الاتصال وقاعدة البيانات' : 'Vault Offline Management'}
              </h3>
            </div>

            <div className="space-y-4">
              {/* Toggle offline state */}
              <div className={`flex items-center justify-between p-2.5 rounded-xl border border-gray-100 dark:border-zinc-850/50 ${
                offlineMode ? 'bg-amber-50 dark:bg-amber-950/25' : ''
              } ${isAr ? 'flex-row-reverse' : ''}`}>
                <div className={`space-y-0.5 ${isAr ? 'text-right' : ''}`}>
                  <p className="text-xs font-bold text-gray-900 dark:text-zinc-100">{isAr ? 'تشغيل وضع عدم الاتصال الحاد' : 'Simulate Offline Mode'}</p>
                  <p className="text-[10px] text-gray-400">{isAr ? 'سيرسل البيانات فقط لمخزن التصفح' : 'Saves entries locally in sandbox only'}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setOfflineMode(!offlineMode)}
                  className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 outline-none ${
                    offlineMode ? 'bg-amber-500' : 'bg-gray-200'
                  }`}
                >
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition duration-200 ${
                    offlineMode ? 'translate-x-5' : 'translate-x-0'
                  }`}></span>
                </button>
              </div>

              {/* Database Map representation */}
              <div className="space-y-2">
                <p className={`text-[10px] font-bold text-gray-400 uppercase tracking-widest ${isAr ? 'text-right' : ''}`}>
                  {isAr ? 'توزيع حجم قاعدة البيانات المحلية' : 'Local Storage Volume Index'}
                </p>
                
                {/* Visual colored bars */}
                <div className="h-2 w-full bg-gray-100 rounded-full flex overflow-hidden dark:bg-zinc-950">
                  <div className="h-full bg-indigo-600" style={{ width: '45%' }} title="Products Block"></div>
                  <div className="h-full bg-indigo-500" style={{ width: '25%' }} title="Invoices Block"></div>
                  <div className="h-full bg-amber-500" style={{ width: '20%' }} title="Partners Block"></div>
                  <div className="h-full bg-rose-500" style={{ width: '10%' }} title="Logs Block"></div>
                </div>

                <div className={`grid grid-cols-2 gap-2 text-[10px] text-gray-400 font-mono ${isAr ? 'text-right' : ''}`}>
                  <div className="flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-indigo-600"></span>
                    <span>{isAr ? 'الأصناف (45%)' : 'Products (45%)'}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-indigo-500"></span>
                    <span>{isAr ? 'الفواتير (25%)' : 'Invoices (25%)'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2.5 mt-5">
            {/* Action buttons */}
            <button
              onClick={handleOptimizeDb}
              disabled={dbOptimizing}
              className={`w-full text-center py-2 rounded-xl text-xs font-bold border border-gray-150 text-gray-700 hover:bg-gray-50 flex items-center justify-center gap-2 dark:border-zinc-850 dark:text-zinc-300 dark:hover:bg-zinc-800`}
            >
              <Zap className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>
                {dbOptimizing ? (isAr ? 'يرتب الجداول...' : 'Optimizing books...') : (isAr ? 'ضغط وصيانة قاعدة البيانات' : 'Optimize & Clean Databases')}
              </span>
            </button>

            {dbOptimizedMessage && (
              <p className="text-[10px] font-bold text-center text-indigo-600 dark:text-indigo-400">
                {isAr ? 'تم إعادة تنظيم وهيكلة السجلات وترتيب الفهارس!' : 'Table defragmentation and key cleanups verified!'}
              </p>
            )}

            {/* Restore defaults button */}
            <button
              onClick={() => {
                if (confirm(isAr ? 'هل أنت متأكد من استرجاع البيانات الأولية للتجربة؟ سيؤدي هذا لتعديل الإضافات التي قمت بها.' : 'Are you sure you want to restore default mock values? This will wipe recent additions.')) {
                  onRestoreDefaults();
                }
              }}
              className="w-full text-center py-1.5 rounded-lg text-[11px] font-medium text-rose-500 bg-rose-50 hover:bg-rose-100/80 transition dark:bg-rose-950/20 dark:text-rose-400"
            >
              {isAr ? 'استعادة البيانات الأولية للتجريب' : 'Restore Default Mock Registry'}
            </button>
          </div>
        </div>

      </div>

      {/* Cloud Integrations block */}
      <div className="p-6 rounded-2xl bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 shadow-sm">
        <h4 className={`text-sm font-bold text-gray-900 dark:text-zinc-100 mb-4 border-b pb-3 border-gray-1050 dark:border-zinc-800 ${
          isAr ? 'text-right' : ''
        }`}>
          {isAr ? 'التكامل السحابي الخارجي وبوابات المراسلة والنسخ' : 'External ERP API Integration Gates'}
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          
          <div className="p-4 rounded-xl border border-gray-100 bg-gray-50/20 flex items-center justify-between dark:border-zinc-850 dark:bg-zinc-950/25">
            <div className="space-y-0.5">
              <p className="font-bold text-gray-900 dark:text-zinc-150">Google Drive </p>
              <p className="text-[10px] text-gray-400">{isAr ? 'حفظ الفواتير المصدرة كـ PDF تلقائياً' : 'Auto sync receipts PDF folder'}</p>
            </div>
            <button
              onClick={() => setUseDrive(!useDrive)}
              className={`px-3 py-1 rounded text-[10px] font-bold ${
                useDrive ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-400' : 'bg-gray-100 text-gray-500'
              }`}
            >
              {useDrive ? (isAr ? 'متصل' : 'LINKED') : (isAr ? 'ربط' : 'CONNECT')}
            </button>
          </div>

          <div className="p-4 rounded-xl border border-gray-100 bg-gray-50/20 flex items-center justify-between dark:border-zinc-850 dark:bg-zinc-950/25">
            <div className="space-y-0.5">
              <p className="font-bold text-gray-900 dark:text-zinc-150">WhatsApp API</p>
              <p className="text-[10px] text-gray-400">{isAr ? 'إرسال رابط الفاتورة الفوري للزبون' : 'Send invoice alert link to phone'}</p>
            </div>
            <button
              onClick={() => setUseWhatsApp(!useWhatsApp)}
              className={`px-3 py-1 rounded text-[10px] font-bold ${
                useWhatsApp ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-400' : 'bg-gray-100 text-gray-500'
              }`}
            >
              {useWhatsApp ? (isAr ? 'نشط' : 'ACTIVE') : (isAr ? 'ربط' : 'CONNECT')}
            </button>
          </div>

          <div className="p-4 rounded-xl border border-gray-100 bg-gray-50/20 flex items-center justify-between dark:border-zinc-850 dark:bg-zinc-950/25">
            <div className="space-y-0.5">
              <p className="font-bold text-gray-900 dark:text-zinc-150">Dropbox Storage</p>
              <p className="text-[10px] text-gray-400">{isAr ? 'نسخة قاعدة بيانات مشفرة أسبوعياً' : 'Weekly binary backup log'}</p>
            </div>
            <button
              onClick={() => setUseDropbox(!useDropbox)}
              className={`px-3 py-1 rounded text-[10px] font-bold ${
                useDropbox ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-400' : 'bg-gray-100 text-gray-500'
              }`}
            >
              {useDropbox ? (isAr ? 'نشط' : 'ACTIVE') : (isAr ? 'ربط' : 'CONNECT')}
            </button>
          </div>

        </div>
      </div>

    </div>
  );
};
