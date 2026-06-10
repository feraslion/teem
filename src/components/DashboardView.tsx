import React, { useState } from 'react';
import { Language, Transaction, Partner, Invoice } from '../types';
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  Wallet, 
  PlusCircle, 
  TrendingUp, 
  DollarSign, 
  UserCheck, 
  Calculator, 
  Sparkles, 
  ArrowRight,
  Printer,
  X,
  CreditCard,
  Building
} from 'lucide-react';

interface DashboardViewProps {
  language: Language;
  transactions: Transaction[];
  onAddTransaction: (tx: Omit<Transaction, 'id' | 'date'>) => void;
  partners: Partner[];
  invoices: Invoice[];
  exchangeRate: number;
  setCurrentTab: (tab: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  language,
  transactions,
  onAddTransaction,
  partners,
  invoices,
  exchangeRate,
  setCurrentTab,
}) => {
  const isAr = language === 'ar';

  // State for Quick Transaction Modal
  const [showTxModal, setShowTxModal] = useState(false);
  const [txType, setTxType] = useState<'payment' | 'receipt'>('receipt');
  const [txDescriptionAr, setTxDescriptionAr] = useState('');
  const [txDescriptionEn, setTxDescriptionEn] = useState('');
  const [txAmount, setTxAmount] = useState('');
  const [txAccount, setTxAccount] = useState('Bank Audi / بنك عودة');

  // State for Quick Calculator
  const [calcUsd, setCalcUsd] = useState('');
  const [calcLbp, setCalcLbp] = useState('');

  // Computations
  const totalPaidInvoices = invoices
    .filter(inv => inv.status === 'paid')
    .reduce((sum, current) => sum + current.amountUsd, 0);

  const totalPendingInvoices = invoices
    .filter(inv => inv.status === 'pending')
    .reduce((sum, current) => sum + current.amountUsd, 0);

  const totalLateInvoices = invoices
    .filter(inv => inv.status === 'late')
    .reduce((sum, current) => sum + current.amountUsd, 0);

  const handleUsdChange = (val: string) => {
    setCalcUsd(val);
    if (!isNaN(Number(val)) && val !== '') {
      setCalcLbp((Number(val) * exchangeRate).toFixed(0));
    } else {
      setCalcLbp('');
    }
  };

  const handleLbpChange = (val: string) => {
    setCalcLbp(val);
    if (!isNaN(Number(val)) && val !== '') {
      setCalcUsd((Number(val) / exchangeRate).toFixed(2));
    } else {
      setCalcUsd('');
    }
  };

  const submitQuickTx = (e: React.FormEvent) => {
    e.preventDefault();
    if (!txDescriptionAr || !txDescriptionEn || !txAmount || Number(txAmount) <= 0) return;

    onAddTransaction({
      type: txType,
      descriptionAr: txDescriptionAr,
      descriptionEn: txDescriptionEn,
      amountUsd: Number(txAmount),
      account: txAccount
    });

    // Reset state & close
    setTxDescriptionAr('');
    setTxDescriptionEn('');
    setTxAmount('');
    setShowTxModal(false);
  };

  // Bespoke SVG path calculations for a gorgeous custom graph (rechart aesthetic)
  const chartData = [5200, 7800, 6100, 9500, 12500, totalPaidInvoices]; // Last element is live
  const maxVal = 15000;
  const graphWidth = 500;
  const graphHeight = 140;

  // Build SVG points line
  const points = chartData.map((val, idx) => {
    const x = (idx / (chartData.length - 1)) * graphWidth;
    const y = graphHeight - (val / maxVal) * (graphHeight - 20);
    return `${x},${y}`;
  }).join(' ');

  // Fill area under points
  const fillPoints = `0,${graphHeight} ${points} ${graphWidth},${graphHeight}`;

  return (
    <div className="space-y-8 animate-fade-in" id="dashboard-view">
      
      {/* Top Welcome Panel */}
      <div className={`flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl bg-gradient-to-tr from-slate-900 via-slate-950 to-zinc-950 border border-slate-805 text-white shadow-xl ${isAr ? 'md:flex-row-reverse text-right' : 'text-left'}`}>
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider font-mono bg-indigo-500/15 text-indigo-400 border border-indigo-500/20 uppercase mb-2">
            <Sparkles className="h-3 w-3" />
            {isAr ? 'منظومة الدفتر المالي المعتمدة' : 'Official Financial Ledger Platform'}
          </span>
          <h2 className="text-xl md:text-2.5xl font-extrabold tracking-tight">
            {isAr ? 'نظرة عامة على الأداء والملاءة' : 'Performance & Liquidity Overview'}
          </h2>
          <p className="text-xs text-zinc-400 mt-1 max-w-xl leading-relaxed">
            {isAr 
              ? 'تابع معدل تدفقات السيولة اليومية، تفاصيل ميزان المدفوعات والمستودعات بشكل متزامن وبدقة محاسبية متكاملة.' 
              : 'Monitor real-time cash flow, balanced books, and outstanding corporate lines under standard Lebanon tax laws.'}
          </p>
        </div>

        <div className={`flex gap-3 shrink-0 ${isAr ? 'flex-row-reverse' : ''}`}>
          <button 
            onClick={() => { setTxType('receipt'); setShowTxModal(true); }}
            className="flex items-center gap-2 px-4.5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-505 transition shadow-lg shadow-indigo-600/15"
          >
            <PlusCircle className="h-4 w-4" />
            <span>{isAr ? 'قبض نقدي / سند' : 'Record Receipt'}</span>
          </button>
          <button 
            onClick={() => { setTxType('payment'); setShowTxModal(true); }}
            className="flex items-center gap-2 px-4.5 py-2.5 rounded-xl bg-zinc-800 text-zinc-100 hover:bg-zinc-700/80 transition text-xs font-semibold border border-zinc-700"
          >
            <CreditCard className="h-4 w-4" />
            <span>{isAr ? 'صرف مالي' : 'Record Payment'}</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Sales/Paid Invoices */}
        <div className="p-5 rounded-2xl bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 shadow-sm hover:shadow-md transition">
          <div className={`flex items-center justify-between ${isAr ? 'flex-row-reverse text-right' : 'text-left'}`}>
            <span className="text-xs font-semibold text-gray-500 dark:text-zinc-400">
              {isAr ? 'إجمالي المبيعات المحصلة' : 'Total Revenue Collected'}
            </span>
            <span className="p-2 rounded-xl bg-indigo-50 text-indigo-650 dark:bg-indigo-950/40 dark:text-indigo-400">
              <TrendingUp className="h-4.5 w-4.5" />
            </span>
          </div>
          <div className={`mt-4 ${isAr ? 'text-right' : 'text-left'}`}>
            <h3 className="text-2xl font-bold font-mono tracking-tight text-gray-900 dark:text-zinc-100">
              ${totalPaidInvoices.toLocaleString()}
            </h3>
            <p className="text-xs font-mono text-gray-400 mt-1 dark:text-zinc-500">
              ≈ {((totalPaidInvoices) * exchangeRate).toLocaleString()} {isAr ? 'ل.ل.' : 'LBP'}
            </p>
          </div>
        </div>

        {/* Pending Receivables */}
        <div className="p-5 rounded-2xl bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 shadow-sm hover:shadow-md transition">
          <div className={`flex items-center justify-between ${isAr ? 'flex-row-reverse text-right' : 'text-left'}`}>
            <span className="text-xs font-semibold text-gray-500 dark:text-zinc-400">
              {isAr ? 'الفواتير قيد الانتظار' : 'Pending Invoices'}
            </span>
            <span className="p-2 rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400">
              <DollarSign className="h-4.5 w-4.5" />
            </span>
          </div>
          <div className={`mt-4 ${isAr ? 'text-right' : 'text-left'}`}>
            <h3 className="text-2xl font-bold font-mono tracking-tight text-gray-900 dark:text-zinc-100">
              ${totalPendingInvoices.toLocaleString()}
            </h3>
            <p className="text-xs font-mono text-gray-400 mt-1 dark:text-zinc-500">
              ≈ {(totalPendingInvoices * exchangeRate).toLocaleString()} {isAr ? 'ل.ل.' : 'LBP'}
            </p>
          </div>
        </div>

        {/* Late Invoices Danger KPI */}
        <div className="p-5 rounded-2xl bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 shadow-sm hover:shadow-md transition">
          <div className={`flex items-center justify-between ${isAr ? 'flex-row-reverse text-right' : 'text-left'}`}>
            <span className="text-xs font-semibold text-gray-500 dark:text-zinc-400">
              {isAr ? 'متأخرات في التحصيل القديم' : 'Late Collections'}
            </span>
            <span className="p-2 rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400">
              <ArrowDownLeft className="h-4.5 w-4.5" />
            </span>
          </div>
          <div className={`mt-4 ${isAr ? 'text-right' : 'text-left'}`}>
            <h3 className="text-2xl font-bold font-mono tracking-tight text-gray-900 dark:text-zinc-100">
              ${totalLateInvoices.toLocaleString()}
            </h3>
            <p className="text-xs font-bold text-rose-600 mt-1 dark:text-rose-400">
              {isAr ? `يتطلب التدقيق السريع` : `Immediate followups required`}
            </p>
          </div>
        </div>

        {/* Corporate Active Accounts */}
        <div className="p-5 rounded-2xl bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 shadow-sm hover:shadow-md transition">
          <div className={`flex items-center justify-between ${isAr ? 'flex-row-reverse text-right' : 'text-left'}`}>
            <span className="text-xs font-semibold text-gray-500 dark:text-zinc-400">
              {isAr ? 'الشركاء والجهات النشطة' : 'Active Partner Entities'}
            </span>
            <span className="p-2 rounded-xl bg-indigo-100 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-400">
              <UserCheck className="h-4.5 w-4.5" />
            </span>
          </div>
          <div className={`mt-4 ${isAr ? 'text-right' : 'text-left'}`}>
            <h3 className="text-2xl font-bold font-mono tracking-tight text-gray-900 dark:text-zinc-100">
              {partners.length}
            </h3>
            <p className="text-xs text-gray-400 mt-1 dark:text-zinc-500">
              {isAr ? 'عملاء وموردين مسجلين' : 'Corporate accounts synced'}
            </p>
          </div>
        </div>

      </div>

      {/* Main Content Layout Block: Charts & Action items */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Custom Interactive SVG Graph Area */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-white border border-slate-100 dark:bg-zinc-900 dark:border-zinc-850 shadow-sm">
          <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-50 dark:border-zinc-800 pb-4 mb-4 ${isAr ? 'sm:flex-row-reverse text-right' : 'text-left'}`}>
            <div>
              <h4 className="text-sm font-bold text-slate-800 dark:text-zinc-100">
                {isAr ? 'منحنى التدفقات والإيرادات اليومية والربعية' : 'Consolidated Monthly Income Trend'}
              </h4>
              <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                {isAr ? 'يناير - يونيو ٢٠٢٦ (بالدولار الأمريكي USD)' : 'Jan - Jun 2026 (USD)'}
              </p>
            </div>
            <div className="flex gap-2 shrink-0">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold bg-indigo-500/10 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse"></span>
                {isAr ? 'سجل مباشر معتمد' : 'Live Ledger Active'}
              </span>
            </div>
          </div>

          {/* Interactive Custom SVG Line Graph */}
          <div className="relative pt-4 overflow-hidden">
            <svg 
              viewBox={`0 0 ${graphWidth} ${graphHeight}`} 
              className="w-full h-44 overflow-visible"
              preserveAspectRatio="none"
              aria-label="Revenue Chart"
            >
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line x1="0" y1="20" x2={graphWidth} y2="20" stroke="#f8fafc" strokeWidth="1" className="dark:stroke-zinc-800/60" />
              <line x1="0" y1="60" x2={graphWidth} y2="60" stroke="#f1f5f9" strokeWidth="1" className="dark:stroke-zinc-800/60" />
              <line x1="0" y1="100" x2={graphWidth} y2="100" stroke="#f1f5f9" strokeWidth="1" className="dark:stroke-zinc-800/60" />
              <line x1="0" y1={graphHeight} x2={graphWidth} y2={graphHeight} stroke="#e2e8f0" strokeWidth="1.5" className="dark:stroke-zinc-800" />

              {/* Gradient Fill under path */}
              <polygon points={fillPoints} fill="url(#chartGradient)" />

              {/* Line path */}
              <polyline
                fill="none"
                stroke="#4f46e5"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={points}
              />

              {/* Data points dots */}
              {chartData.map((val, idx) => {
                const x = (idx / (chartData.length - 1)) * graphWidth;
                const y = graphHeight - (val / maxVal) * (graphHeight - 20);
                return (
                  <circle
                    key={idx}
                    cx={x}
                    cy={y}
                    r="4.5"
                    className="fill-white stroke-indigo-600 stroke-2.5 transition cursor-pointer hover:r-5 focus:outline-none"
                    tabIndex={0}
                    title={`$${val}`}
                  />
                );
              })}
            </svg>

            {/* X-Axis labels */}
            <div className={`flex justify-between text-[11px] font-mono font-medium text-slate-400 mt-2 px-1 ${isAr ? 'flex-row-reverse' : ''}`}>
              <span>{isAr ? 'كانون ٢' : 'Jan'}</span>
              <span>{isAr ? 'شباط' : 'Feb'}</span>
              <span>{isAr ? 'آذار' : 'Mar'}</span>
              <span>{isAr ? 'نيسان' : 'Apr'}</span>
              <span>{isAr ? 'أيار' : 'May'}</span>
              <span className="text-indigo-600 dark:text-indigo-400 font-extrabold">{isAr ? 'حزيران (الآن)' : 'Jun (Live)'}</span>
            </div>
          </div>
        </div>

        {/* Currency Quick Exchange Tool & Actions */}
        <div className="p-6 rounded-2xl bg-gradient-to-tr from-slate-50 to-slate-100/50 dark:from-zinc-900/60 dark:to-zinc-900/30 border border-slate-200/60 dark:border-zinc-800/70 shadow-sm flex flex-col justify-between">
          <div>
            <div className={`flex items-center gap-2 mb-4 ${isAr ? 'flex-row-reverse text-right' : 'text-left'}`}>
              <Calculator className="h-4.5 w-4.5 text-indigo-600 dark:text-indigo-400" />
              <h4 className="text-sm font-bold text-slate-800 dark:text-zinc-100">
                {isAr ? 'محول النقد والدفع المزدوج' : 'USD / LBP Exchange Converter'}
              </h4>
            </div>

            <div className="space-y-4">
              <div>
                <label className={`block text-[11px] font-semibold text-slate-500 dark:text-zinc-400 mb-1 ${isAr ? 'text-right' : 'text-left'}`}>
                  {isAr ? 'المقدار بالدولار الأمريكي ($)' : 'Amount in USD ($)'}
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-xs text-slate-400 font-bold">$</span>
                  <input
                    type="number"
                    value={calcUsd}
                    onChange={(e) => handleUsdChange(e.target.value)}
                    placeholder="e.g. 100"
                    className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-7 pr-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 font-mono dark:border-zinc-800 dark:bg-zinc-950 dark:text-white transition"
                  />
                </div>
              </div>

              <div>
                <label className={`block text-[11px] font-semibold text-slate-500 dark:text-zinc-400 mb-1 ${isAr ? 'text-right' : 'text-left'}`}>
                  {isAr ? 'المقدار بالليرة اللبنانية (ل.ل.)' : 'Liras Equivalent (LBP)'}
                </label>
                <div className="relative">
                  <span className="absolute right-3 top-2.5 text-xs text-slate-400 font-semibold">{isAr ? 'L.L.' : 'ل.ل.'}</span>
                  <input
                    type="text"
                    value={calcLbp}
                    onChange={(e) => handleLbpChange(e.target.value.replace(/,/g, ''))}
                    placeholder="e.g. 8,950,000"
                    className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-3 pr-10 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 font-mono dark:border-zinc-800 dark:bg-zinc-950 dark:text-white transition"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className={`mt-6 pt-4 border-t border-slate-200/50 dark:border-zinc-800/40 text-[11px] text-slate-400 flex justify-between ${isAr ? 'flex-row-reverse' : ''}`}>
            <span>{isAr ? 'النسبة المدخلة المقدرة:' : 'Calculation Rate Key:'}</span>
            <span className="font-extrabold font-mono text-indigo-600 dark:text-indigo-400">1 USD = {exchangeRate.toLocaleString()} LBP</span>
          </div>
        </div>

      </div>

      {/* Grid: Recent Transactions Logs (Table) vs Featured Client balances */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Transactions list */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-white border border-slate-100 dark:bg-zinc-900 dark:border-zinc-850 shadow-sm">
          <div className={`flex items-center justify-between border-b border-slate-50 dark:border-zinc-805 pb-4 mb-4 ${isAr ? 'flex-row-reverse' : ''}`}>
            <div>
              <h4 className="text-sm font-bold text-slate-800 dark:text-zinc-100">
                {isAr ? 'أحدث المعاملات وحركة الحسابات' : 'Recent Cash Movements'}
              </h4>
              <p className="text-[11px] text-slate-400">
                {isAr ? 'المقبوضات والمدفوعات لليوم وأول أمس' : 'Daily ledger journals and vaults feed'}
              </p>
            </div>
            <button 
              onClick={() => setCurrentTab('reports')}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 inline-flex items-center gap-1"
            >
              <span>{isAr ? 'عرض دفتر البنك' : 'Show Bank Book'}</span>
              <ArrowRight className={`h-3 w-3 ${isAr ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* List/Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[500px]">
              <thead>
                <tr className={`text-[11px] uppercase tracking-wider text-slate-400 border-b border-slate-100 dark:border-zinc-800 pb-2 ${isAr ? 'text-right' : 'text-left'}`}>
                  <th className={`pb-2 ${isAr ? 'text-right' : ''}`}>{isAr ? 'الموضوع / المعاملة' : 'Details / Narration'}</th>
                  <th className="pb-2">{isAr ? 'الحساب المستهدف' : 'Vault/Account'}</th>
                  <th className="pb-2">{isAr ? 'التاريخ' : 'Date'}</th>
                  <th className={`pb-2 text-right ${isAr ? 'text-left' : ''}`}>{isAr ? 'القيمة' : 'Value'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-zinc-800/60">
                {transactions.slice(0, 4).map((tx) => {
                  const isIncoming = tx.type === 'receipt' || tx.type === 'income';
                  return (
                    <tr key={tx.id} className="text-xs hover:bg-slate-50/50 dark:hover:bg-zinc-850/20 transition">
                      <td className="py-3.5 pr-2">
                        <div className={`flex items-center gap-3 ${isAr ? 'flex-row-reverse text-right' : 'text-left'}`}>
                          <span className={`p-1.5 rounded-lg ${
                            isIncoming 
                              ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400' 
                              : 'bg-rose-50 text-rose-600 dark:bg-rose-950/30 dark:text-rose-455'
                          }`}>
                            {isIncoming ? (
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            ) : (
                              <ArrowDownLeft className="h-3.5 w-3.5" />
                            )}
                          </span>
                          <div>
                            <p className="font-semibold text-slate-850 dark:text-zinc-200 leading-tight">
                              {isAr ? tx.descriptionAr : tx.descriptionEn}
                            </p>
                            <p className="text-[10px] text-slate-400 mt-0.5 leading-none font-mono">
                              {tx.type.toUpperCase()}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 text-slate-655 dark:text-zinc-400 font-medium">
                        {tx.account}
                      </td>
                      <td className="py-3.5 font-mono text-slate-400 text-[11px]">
                        {tx.date}
                      </td>
                      <td className={`py-3.5 font-bold font-mono text-right ${
                        isIncoming ? 'text-emerald-600 dark:text-emerald-450' : 'text-rose-600 dark:text-rose-450'
                      } ${isAr ? 'text-left' : ''}`}>
                        {isIncoming ? '+' : '-'}${tx.amountUsd.toLocaleString()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Featured Clients Outstanding summary */}
        <div className="p-6 rounded-2xl bg-white border border-slate-100 dark:bg-zinc-900 dark:border-zinc-850 shadow-sm flex flex-col justify-between">
          <div>
            <div className={`flex items-center justify-between border-b border-slate-50 dark:border-zinc-800 pb-4 mb-4 ${isAr ? 'flex-row-reverse' : ''}`}>
              <div>
                <h4 className="text-sm font-bold text-slate-800 dark:text-zinc-100">
                  {isAr ? 'أبرز الحسابات شركائنا' : 'Top Customer Lines'}
                </h4>
                <p className="text-[11px] text-slate-400">
                  {isAr ? 'أرصدة ذمم الملاءة والتحصيل المالي' : 'Receivable balances awaiting bank wire'}
                </p>
              </div>
            </div>

            <div className="space-y-3.5">
              {partners.slice(0, 3).map((partner) => (
                <div 
                  key={partner.id} 
                  className={`p-3 rounded-xl border border-slate-50 bg-slate-50/25 dark:border-zinc-800/40 dark:bg-zinc-950/20 flex items-center justify-between ${
                    isAr ? 'flex-row-reverse text-right' : 'text-left'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-zinc-800 dark:text-indigo-400 font-mono text-[10px] font-bold">
                      {partner.type === 'client' ? 'C' : 'S'}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800 dark:text-zinc-200 leading-tight">
                        {isAr ? partner.nameAr : partner.nameEn}
                      </p>
                      <p className="text-[10px] text-slate-400 mt-1 leading-none">{partner.phone}</p>
                    </div>
                  </div>

                  <div className={`text-right ${isAr ? 'text-left' : ''}`}>
                    <p className={`text-xs font-extrabold font-mono ${partner.balanceUsd > 0 ? 'text-amber-600' : 'text-slate-500'}`}>
                      ${partner.balanceUsd.toLocaleString()}
                    </p>
                    <p className="text-[9px] font-mono text-slate-400 mt-0.5">
                      ≈ {((partner.balanceUsd) * exchangeRate).toLocaleString()} ل.ل.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => setCurrentTab('partners')}
            className={`w-full text-center mt-5 text-xs text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 font-bold py-2 border border-dashed border-slate-200 dark:border-zinc-850 rounded-xl transition hover:bg-slate-50/50 dark:hover:bg-zinc-850/10`}
          >
            {isAr ? 'عرض تفاصيل كافة الشركات' : 'Manage All Corporate Entities'}
          </button>
        </div>

      </div>

      {/* QUICK TRANSACTION RECORD MODAL */}
      {showTxModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 animate-fade-in backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-slate-150 dark:bg-zinc-900 dark:border-zinc-800 animate-slide-up">
            <div className={`flex items-center justify-between border-b border-slate-100 pb-3 mb-4 dark:border-zinc-800 ${isAr ? 'flex-row-reverse' : ''}`}>
              <h3 className="text-sm font-bold text-slate-800 dark:text-zinc-100">
                {isAr 
                  ? (txType === 'receipt' ? 'قبض نقدي وسند جديد' : 'صرف ونفقة جديدة')
                  : (txType === 'receipt' ? 'Add Receipt Transaction' : 'Add Payment Transaction')}
              </h3>
              <button 
                onClick={() => setShowTxModal(false)}
                className="rounded-lg p-1 text-slate-405 hover:bg-slate-50 dark:hover:bg-zinc-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={submitQuickTx} className="space-y-4">
              <div>
                <label className={`block text-xs font-semibold text-slate-550 dark:text-zinc-405 mb-1 ${isAr ? 'text-right' : 'text-left'}`}>
                  {isAr ? 'البيان (بالعربية)' : 'Description (Arabic)'}
                </label>
                <input
                  type="text"
                  required
                  placeholder={isAr ? 'مثال: دفعة من الزبون نقداً' : 'e.g. دفعة إيجار'}
                  value={txDescriptionAr}
                  onChange={(e) => setTxDescriptionAr(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white py-2 px-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-850 dark:bg-zinc-950 dark:text-white"
                  dir={isAr ? 'rtl' : 'ltr'}
                />
              </div>

              <div>
                <label className={`block text-xs font-semibold text-slate-555 dark:text-zinc-405 mb-1 ${isAr ? 'text-right' : 'text-left'}`}>
                  {isAr ? 'البيان (بالإنجليزي)' : 'Description (English)'}
                </label>
                <input
                  type="text"
                  required
                  placeholder={isAr ? 'e.g. Rent allowance' : 'e.g. Office maintenance fee'}
                  value={txDescriptionEn}
                  onChange={(e) => setTxDescriptionEn(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white py-2 px-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-850 dark:bg-zinc-950 dark:text-white"
                  dir="ltr"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`block text-xs font-semibold text-slate-555 dark:text-zinc-405 mb-1 ${isAr ? 'text-right' : 'text-left'}`}>
                    {isAr ? 'المبلغ بالدولار ($)' : 'Amount (USD)'}
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    placeholder="e.g. 500"
                    value={txAmount}
                    onChange={(e) => setTxAmount(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white py-2 px-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-850 dark:bg-zinc-950 dark:text-white font-mono"
                  />
                </div>

                <div>
                  <label className={`block text-xs font-semibold text-slate-555 dark:text-zinc-405 mb-1 ${isAr ? 'text-right' : 'text-left'}`}>
                    {isAr ? 'الحساب الليدجر' : 'Register Account'}
                  </label>
                  <select
                    value={txAccount}
                    onChange={(e) => setTxAccount(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white py-2 px-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-850 dark:bg-zinc-950 dark:text-white"
                  >
                    <option value="Bank Audi / بنك عودة">Bank Audi / بنك عودة</option>
                    <option value="Safe Vault / الخزنة الرئيسية">Safe Vault / الخزنة</option>
                    <option value="Petty Cash / صندوق النثريات">Petty Cash / النثريات</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-zinc-800 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowTxModal(false)}
                  className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold hover:bg-slate-50 text-slate-700 dark:border-zinc-8050 dark:hover:bg-zinc-800 dark:text-zinc-350"
                >
                  {isAr ? 'تراجع' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-550 text-white text-xs font-bold transition shadow-lg shadow-indigo-600/10"
                >
                  {isAr ? 'تأكيد وحفظ السند' : 'Confirm & Save Entry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
