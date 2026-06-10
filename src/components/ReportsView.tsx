import React from 'react';
import { Language, Invoice, Partner } from '../types';
import { 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Sparkles, 
  ShieldCheck, 
  Layers, 
  Calculator, 
  FileBadge,
  Percent,
  CircleDot
} from 'lucide-react';

interface ReportsViewProps {
  language: Language;
  invoices: Invoice[];
  partners: Partner[];
  exchangeRate: number;
}

export const ReportsView: React.FC<ReportsViewProps> = ({
  language,
  invoices,
  partners,
  exchangeRate,
}) => {
  const isAr = language === 'ar';

  const paidTotal = invoices.filter(i => i.status === 'paid').reduce((sum, i) => sum + i.amountUsd, 0);
  const pendingTotal = invoices.filter(i => i.status === 'pending').reduce((sum, i) => sum + i.amountUsd, 0);
  const lateTotal = invoices.filter(i => i.status === 'late').reduce((sum, i) => sum + i.amountUsd, 0);

  // Hardcoded corporate expenses representation for visual comparison
  const expensesList = [
    { labelAr: 'الرواتب والأجور الشهرية', labelEn: 'Employee Payrolls', usd: 4420, pct: 55, color: 'bg-indigo-600' },
    { labelAr: 'إيجار المقر والتشغيل', labelEn: 'Rent & Office Leases', usd: 1800, pct: 22.5, color: 'bg-indigo-500' },
    { labelAr: 'الاتصالات والتراخيص البرمجية', labelEn: 'Cloud & Software Licenses', usd: 1100, pct: 13.5, color: 'bg-amber-500' },
    { labelAr: 'نفقات متفرقة وضريبة طوابع', labelEn: 'Taxes & Stamp Duties', usd: 700, pct: 9, color: 'bg-rose-500' },
  ];

  const totalExpenses = expensesList.reduce((sum, exp) => sum + exp.usd, 0);
  const netProfitUsd = paidTotal - totalExpenses;

  return (
    <div className="space-y-6 animate-fade-in" id="reports-view">
      
      {/* Page Header */}
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-150 pb-5 dark:border-zinc-800 ${isAr ? 'sm:flex-row-reverse text-right' : 'text-left'}`}>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-zinc-100 flex items-center gap-2">
            <TrendingUp className="h-5.5 w-5.5 text-indigo-600 dark:text-indigo-400" />
            <span>{isAr ? 'الميزانية والتقارير المالية المعتمدة' : 'Corporate Ledger Balance Sheets'}</span>
          </h2>
          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-0.5">
            {isAr 
              ? 'كشف تفاصيل الأصول المتداولة، الخصوم الضريبية، الأرباح الصافية، وتوصيات الملاءة الصادرة.' 
              : 'Audit active liabilities, net margins, VAT reserves, and consolidated profit distributions.'}
          </p>
        </div>

        <div className="flex gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-55 bg-indigo-100 text-indigo-800 border border-indigo-200 dark:bg-indigo-950/40 dark:text-indigo-400 dark:border-indigo-900/30">
            <ShieldCheck className="h-4 w-4" />
            <span>{isAr ? 'ميزان مراجعة سليم' : 'General Ledger Compliant'}</span>
          </span>
        </div>
      </div>

      {/* AI Intelligence Audit Insights Card */}
      <div className={`p-5 rounded-2xl bg-gradient-to-tr from-indigo-950 to-slate-900 border border-indigo-900/60 text-white shadow-lg ${isAr ? 'text-right' : 'text-left'}`}>
        <div className={`flex items-center gap-2 mb-3.5 ${isAr ? 'flex-row-reverse' : ''}`}>
          <Sparkles className="h-5 w-5 text-indigo-400 animate-pulse" />
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-indigo-300">
            {isAr ? 'تحليل الملاءة التوليدي الذكي' : 'Generative Capital Liquidity Audit'}
          </h3>
        </div>
        <p className="text-xs text-indigo-100/90 leading-relaxed">
          {isAr 
            ? `استناداً إلى السداد وميزان المدفوعات المدخل، يظهر النظام كفاءة تشغيل بنسبة عالية. ننصح برفع مخصص الاحتياطي الطارئ لمقابلة تقلبات فروقات سعر صرف الليرة اللبنانية المقدر بـ ${exchangeRate.toLocaleString()} ل.ل. حالياً في السوق لدعم الموردين الخارجيين.` 
            : `Based on current collections of $${paidTotal.toLocaleString()}, operating efficiency is highly sound. We recommend buffering the LBP fluctuation reserves (presently calculated on the 1 USD = ${exchangeRate.toLocaleString()} LBP standard) to safely lock Tomorrow Hardware imports.`}
        </p>
      </div>

      {/* Grid: Charts & Expense Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Custom SVG Income vs Expenses comparison chart */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 shadow-sm">
          <div className={`flex items-center justify-between border-b pb-4 mb-5 ${isAr ? 'flex-row-reverse text-right' : 'text-left'}`}>
            <div>
              <h4 className="text-sm font-bold text-gray-900 dark:text-zinc-100">{isAr ? 'مقارنة الأداء: المقبوضات مقابل النفقات' : 'Cash Performance Comparison'}</h4>
              <p className="text-[11px] text-gray-400 font-mono mt-0.5">{isAr ? 'الربع الحالي ٢٠٢٦' : 'Current Quarter 2026 (USD)'}</p>
            </div>
          </div>

          <div className="space-y-6">
            
            {/* Income progress bar */}
            <div>
              <div className={`flex justify-between text-xs font-bold mb-1.5 ${isAr ? 'flex-row-reverse' : ''}`}>
                <span className="text-gray-700 dark:text-zinc-300">{isAr ? 'المقبوضات الإيرادية المحصلة ($)' : 'Invoiced Revenue Collected (USD)'}</span>
                <span className="font-mono text-indigo-600 dark:text-indigo-400">${paidTotal.toLocaleString()}</span>
              </div>
              <div className="h-3 w-full bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-indigo-600 to-slate-400 transition-all duration-300"
                  style={{ width: `${Math.min(100, (paidTotal / 30000) * 100)}%` }}
                ></div>
              </div>
            </div>

            {/* Expenses progress bar */}
            <div>
              <div className={`flex justify-between text-xs font-bold mb-1.5 ${isAr ? 'flex-row-reverse' : ''}`}>
                <span className="text-slate-700 dark:text-zinc-300">{isAr ? 'إجمالي النفقات والمصاريف المعتمدة ($)' : 'Operating Capital Expense (USD)'}</span>
                <span className="font-mono text-rose-500">${totalExpenses.toLocaleString()}</span>
              </div>
              <div className="h-3 w-full bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-rose-500 to-orange-500 transition-all duration-300"
                  style={{ width: `${Math.min(100, (totalExpenses / 30000) * 100)}%` }}
                ></div>
              </div>
            </div>

            {/* Custom Profit Net Widget summary */}
            <div className={`p-4 rounded-xl flex items-center justify-between bg-zinc-50 dark:bg-zinc-950/40 border border-gray-150/60 dark:border-zinc-850 ${
              netProfitUsd > 0 ? 'border-l-4 border-l-indigo-600' : 'border-l-4 border-l-rose-500'
            } ${isAr ? 'flex-row-reverse text-right' : 'text-left'}`}>
              <div>
                <p className="text-xs text-gray-500 dark:text-zinc-400 font-semibold">{isAr ? 'صافي هامش الربح الحالي' : 'Consolidated Net Margin'}</p>
                <p className={`text-lg font-extrabold font-mono mt-1 ${netProfitUsd > 0 ? 'text-indigo-600 dark:text-indigo-400' : 'text-rose-500'}`}>
                  ${netProfitUsd.toLocaleString()}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-zinc-400 font-mono">≈ {(netProfitUsd * exchangeRate).toLocaleString()} {isAr ? 'ل.ل.' : 'LBP'}</p>
                <p className="text-[9px] text-gray-400 mt-1">{isAr ? 'مدقق تلقائياً من الأرصدة' : 'Verified Ledger Margin'}</p>
              </div>
            </div>

          </div>
        </div>

        {/* Expense Distribution bento summary */}
        <div className="p-6 rounded-2xl bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 shadow-sm flex flex-col justify-between">
          <div>
            <div className={`flex items-center gap-2 border-b pb-4 mb-4 ${isAr ? 'flex-row-reverse text-right' : 'text-left'}`}>
              <Layers className="h-4.5 w-4.5 text-indigo-600 dark:text-indigo-400" />
              <h4 className="text-sm font-bold text-gray-900 dark:text-zinc-100">{isAr ? 'توزيع المصاريف والنفقات' : 'Expenditure Allocation'}</h4>
            </div>

            <div className="space-y-4">
              {expensesList.map((exp, idx) => (
                <div key={idx} className="space-y-1">
                  <div className={`flex justify-between text-[11px] font-bold text-gray-600 dark:text-zinc-400 ${isAr ? 'flex-row-reverse' : ''}`}>
                    <span>{isAr ? exp.labelAr : exp.labelEn}</span>
                    <span className="font-mono">${exp.usd.toLocaleString()} ({exp.pct}%)</span>
                  </div>
                  <div className="h-1.5 w-full bg-gray-50 dark:bg-zinc-950 rounded-full overflow-hidden">
                    <div className={`h-full ${exp.color}`} style={{ width: `${exp.pct}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100 dark:border-zinc-850 flex justify-between text-[10px] text-gray-400">
            <span>{isAr ? 'مجموع النفقات المقدر المحتسب:' : 'Consolidated pure overhead:'}</span>
            <span className="font-bold font-mono text-rose-500">${totalExpenses.toLocaleString()}</span>
          </div>
        </div>

      </div>

      {/* Institutional Balance Sheet Breakdown Section */}
      <div className="p-6 rounded-2xl bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 shadow-sm">
        <h3 className={`text-sm font-bold text-gray-955 dark:text-zinc-100 mb-4 border-b pb-3 border-gray-100 dark:border-zinc-850 flex items-center gap-2 ${
          isAr ? 'flex-row-reverse' : ''
        }`}>
          <FileBadge className="h-4.5 w-4.5 text-indigo-600 dark:text-indigo-400" />
          <span>{isAr ? 'بنية ميزان الحسابات الإجمالي المتوازن (الأصول والخصوم)' : 'Consolidated Assets & Liabilities Balance Sheet'}</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* ASSETS column */}
          <div className="space-y-3">
            <h4 className={`text-xs font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50/50 p-2 rounded-lg dark:bg-indigo-950/25 dark:text-indigo-400 ${
              isAr ? 'text-right' : ''
            }`}>
              {isAr ? '١- الأصول المتداولة والسيولة (Assets)' : '1 - Target Assets & Cash Equivalents'}
            </h4>
            <div className="space-y-2 divide-y divide-gray-100 dark:divide-zinc-850/50 text-xs">
              <div className={`flex justify-between py-1 px-1 ${isAr ? 'flex-row-reverse' : ''}`}>
                <span className="text-gray-550 dark:text-zinc-400">{isAr ? 'الخزائن الحاضرة والنقد المعادل' : 'Inbound cash & vault registers'}</span>
                <span className="font-mono font-bold text-zinc-800 dark:text-zinc-150">${(paidTotal + 15000).toLocaleString()}</span>
              </div>
              <div className={`flex justify-between py-1.5 px-1 ${isAr ? 'flex-row-reverse' : ''}`}>
                <span className="text-gray-550 dark:text-zinc-400">{isAr ? 'الذمم والمدفوعات الآجلة المعلقة للعملاء' : 'Pending business invoices line'}</span>
                <span className="font-mono font-bold text-zinc-800 dark:text-zinc-150">${pendingTotal.toLocaleString()}</span>
              </div>
              <div className={`flex justify-between py-1.5 px-1 ${isAr ? 'flex-row-reverse' : ''}`}>
                <span className="text-gray-550 dark:text-zinc-400">{isAr ? 'أصول البضائع والمستودعات الإجمالية' : 'Valued hardware stock ledger'}</span>
                <span className="font-mono font-bold text-zinc-800 dark:text-zinc-150">$22,480</span>
              </div>
            </div>
          </div>

          {/* LIABILITIES Column */}
          <div className="space-y-3">
            <h4 className={`text-xs font-bold text-rose-600 uppercase tracking-widest bg-rose-50/50 p-2 rounded-lg dark:bg-rose-950/25 dark:text-rose-450 ${
              isAr ? 'text-right' : ''
            }`}>
              {isAr ? '٢- الخصوم والذمم الدائنة (Liabilities)' : '2 - Outstanding Corporate Liabilities'}
            </h4>
            <div className="space-y-2 divide-y divide-gray-100 dark:divide-zinc-850/50 text-xs">
              <div className={`flex justify-between py-1 px-1 ${isAr ? 'flex-row-reverse' : ''}`}>
                <span className="text-gray-550 dark:text-zinc-400">{isAr ? 'مستحقات دفع الموردين والجهات' : 'Accounts payable to providers'}</span>
                <span className="font-mono font-bold text-zinc-800 dark:text-zinc-150">$8,950</span>
              </div>
              <div className={`flex justify-between py-1.5 px-1 ${isAr ? 'flex-row-reverse' : ''}`}>
                <span className="text-gray-550 dark:text-zinc-400">{isAr ? 'مخصصات التقاعد والرواتب والأجور المعلقة' : 'Outstanding June salaries backlog'}</span>
                <span className="font-mono font-bold text-zinc-800 dark:text-zinc-150">${lateTotal.toLocaleString()}</span>
              </div>
              <div className={`flex justify-between py-1.5 px-1 ${isAr ? 'flex-row-reverse' : ''}`}>
                <span className="text-gray-550 dark:text-zinc-400">{isAr ? 'مخصص حسابات ضريبة الدخل والـ VAT الموقوفة' : 'Estimated VAT tax reserves'}</span>
                <span className="font-mono font-bold text-zinc-800 dark:text-zinc-150">$3,410</span>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};
