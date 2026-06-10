import React, { useState } from 'react';
import { Language, CalendarEvent } from '../types';
import { 
  CalendarDays, 
  Calculator, 
  Coins, 
  Clock, 
  ChevronLeft, 
  ChevronRight, 
  X,
  FileBadge,
  Sparkles,
  CalendarDays as CalendarIcon
} from 'lucide-react';

interface ToolsCalendarViewProps {
  language: Language;
  events: CalendarEvent[];
  exchangeRate: number;
}

export const ToolsCalendarView: React.FC<ToolsCalendarViewProps> = ({
  language,
  events,
  exchangeRate,
}) => {
  const isAr = language === 'ar';

  // Calculator states
  const [calcDisplay, setCalcDisplay] = useState('0');
  const [prevVal, setPrevVal] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [clearOnNext, setClearOnNext] = useState(false);

  // Exchange rate local converter states
  const [usdIn, setUsdIn] = useState('');
  const [lbpIn, setLbpIn] = useState('');

  // Loan calculator states
  const [principal, setPrincipal] = useState('10000');
  const [interest, setInterest] = useState('5');
  const [months, setMonths] = useState('12');
  const [monthlyPayment, setMonthlyPayment] = useState<string | null>('856.07');

  // Calculator logic
  const handleNumClick = (num: string) => {
    if (calcDisplay === '0' || clearOnNext) {
      setCalcDisplay(num);
      setClearOnNext(false);
    } else {
      setCalcDisplay(calcDisplay + num);
    }
  };

  const handleOpClick = (op: string) => {
    setPrevVal(parseFloat(calcDisplay));
    setOperation(op);
    setClearOnNext(true);
  };

  const handleEqualClick = () => {
    if (prevVal === null || !operation) return;
    const currentVal = parseFloat(calcDisplay);
    let result = 0;

    switch (operation) {
      case '+': result = prevVal + currentVal; break;
      case '-': result = prevVal - currentVal; break;
      case '*': result = prevVal * currentVal; break;
      case '/': result = currentVal !== 0 ? prevVal / currentVal : 0; break;
    }

    setCalcDisplay(result.toString());
    setPrevVal(null);
    setOperation(null);
    setClearOnNext(true);
  };

  const handleClearClick = () => {
    setCalcDisplay('0');
    setPrevVal(null);
    setOperation(null);
  };

  // Convert USD <-> LBP Tool
  const handleUsdChange = (val: string) => {
    setUsdIn(val);
    if (!isNaN(Number(val)) && val !== '') {
      setLbpIn((Number(val) * exchangeRate).toLocaleString());
    } else {
      setLbpIn('');
    }
  };

  const handleLbpChange = (val: string) => {
    const rawVal = val.replace(/,/g, '');
    setLbpIn(val);
    if (!isNaN(Number(rawVal)) && rawVal !== '') {
      setUsdIn((Number(rawVal) / exchangeRate).toFixed(2));
    } else {
      setUsdIn('');
    }
  };

  // Loan computation
  const computeLoan = (e: React.FormEvent) => {
    e.preventDefault();
    const p = parseFloat(principal);
    const r = parseFloat(interest) / 100 / 12;
    const n = parseFloat(months);

    if (p > 0 && r > 0 && n > 0) {
      const payment = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      setMonthlyPayment(payment.toFixed(2));
    } else {
      setMonthlyPayment('0.00');
    }
  };

  // Generate simple 30 days grid of June 2026
  // June 2026 starts on Monday (1st)
  const daysArray = Array.from({ length: 30 }, (_, i) => i + 1);

  return (
    <div className="space-y-6 animate-fade-in" id="tools-view">
      
      {/* View Header */}
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-150 pb-5 dark:border-zinc-8050 ${isAr ? 'sm:flex-row-reverse text-right' : 'text-left'}`}>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-zinc-100 flex items-center gap-2">
            <CalendarDays className="h-5.5 w-5.5 text-indigo-600 dark:text-indigo-400" />
            <span>{isAr ? 'روزنامة العمليات والأدوات الحسابية' : 'Financial Toolkit & Operations Calendar'}</span>
          </h2>
          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-0.5">
            {isAr 
              ? 'متابعة روزنامة مواعيد ضريبة القيمة المضافة، اجتماع المدققين، حاسبة القروض المصرفية وحاسبة الليدجر الفورية.' 
              : 'Track deadlines for corporate VAT returns, execute quick interest formulas, and perform Ledger adjustments.'}
          </p>
        </div>
      </div>

      {/* Grid: Calendar vs Calculator */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* CALENDAR BLOCK */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 shadow-sm">
          <div className={`flex items-center justify-between border-b border-gray-100 pb-3 mb-4 dark:border-zinc-800 ${isAr ? 'flex-row-reverse' : ''}`}>
            <div className="flex items-center gap-2">
              <CalendarIcon className="h-4.5 w-4.5 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-sm font-bold text-gray-900 dark:text-zinc-100">
                {isAr ? 'مواعيد الاستحاضات الضريبية - حزيران ٢٠٢٦' : 'Fiscal Deadlines Calendar - June 2026'}
              </h3>
            </div>
          </div>

          {/* Day indicators */}
          <div className={`grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5 ${isAr ? 'flex-row-reverse' : ''}`}>
            <span>{isAr ? 'اثن' : 'Mo'}</span>
            <span>{isAr ? 'ثلا' : 'Tu'}</span>
            <span>{isAr ? 'ارب' : 'We'}</span>
            <span>{isAr ? 'خم' : 'Th'}</span>
            <span>{isAr ? 'جم' : 'Fr'}</span>
            <span>{isAr ? 'سب' : 'Sa'}</span>
            <span>{isAr ? 'أحد' : 'Su'}</span>
          </div>

          {/* 30 days grid */}
          <div className="grid grid-cols-7 gap-1.5">
            {daysArray.map((day) => {
              // Format date string
              const dateString = `2026-06-${day.toString().padStart(2, '0')}`;
              const dayEvents = events.filter(ev => ev.date === dateString);

              return (
                <div 
                  key={day} 
                  className="min-h-16 p-1.5 rounded-xl border border-gray-50 dark:border-zinc-850/60 bg-gray-50/20 dark:bg-zinc-950/20 flex flex-col justify-between hover:border-indigo-500 transition focus-within:ring-1 focus-within:ring-indigo-500"
                >
                  <span className="text-xs font-mono font-bold text-gray-400 dark:text-zinc-500">{day}</span>
                  
                  {/* Event indicators */}
                  <div className="space-y-1">
                    {dayEvents.map(ev => (
                      <div 
                        key={ev.id}
                        className={`text-[8px] font-bold p-0.5 rounded-sm overflow-hidden truncate ${
                          ev.type === 'tax' ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300' :
                          ev.type === 'payroll' ? 'bg-indigo-50 text-indigo-800 dark:bg-indigo-950/30 dark:text-indigo-300' :
                          ev.type === 'audit' ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300' :
                          'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300'
                        }`}
                        title={`${ev.time} - ${isAr ? ev.titleAr : ev.titleEn}`}
                      >
                        {isAr ? ev.titleAr : ev.titleEn}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* MATH FINANCIAL CALCULATOR */}
        <div className="p-6 rounded-2xl bg-gradient-to-tr from-zinc-850 to-zinc-900 border border-zinc-950 text-white shadow-lg flex flex-col justify-between">
          <div>
            <div className={`flex items-center gap-2 mb-4 ${isAr ? 'flex-row-reverse text-right' : 'text-left'}`}>
              <Calculator className="h-4.5 w-4.5 text-indigo-400" />
              <h3 className="text-sm font-bold text-white">
                {isAr ? 'المحتسب الرياضي والليدجر السريع' : 'Double-Entry Desk Calculator'}
              </h3>
            </div>

            {/* Display screen */}
            <div className="bg-zinc-950 rounded-xl p-3.5 text-right font-mono text-xl font-bold tracking-tight text-indigo-400 truncate mb-4 select-all shadow-inner">
              {calcDisplay}
            </div>

            {/* Buttons Grid */}
            <div className="grid grid-cols-4 gap-2">
              <button onClick={handleClearClick} className="p-3 bg-zinc-800 hover:bg-zinc-700 text-xs font-bold rounded-lg text-rose-450 transition">C</button>
              <button onClick={() => handleOpClick('/')} className="p-3 bg-zinc-800 hover:bg-zinc-700 text-xs font-bold rounded-lg text-indigo-400 transition">/</button>
              <button onClick={() => handleOpClick('*')} className="p-3 bg-zinc-800 hover:bg-zinc-700 text-xs font-bold rounded-lg text-indigo-400 transition">*</button>
              <button onClick={() => handleOpClick('-')} className="p-3 bg-zinc-800 hover:bg-zinc-700 text-xs font-bold rounded-lg text-indigo-400 transition">-</button>

              <button onClick={() => handleNumClick('7')} className="p-3 bg-zinc-900 hover:bg-zinc-800 text-xs font-bold rounded-lg transition">7</button>
              <button onClick={() => handleNumClick('8')} className="p-3 bg-zinc-900 hover:bg-zinc-800 text-xs font-bold rounded-lg transition">8</button>
              <button onClick={() => handleNumClick('9')} className="p-3 bg-zinc-900 hover:bg-zinc-800 text-xs font-bold rounded-lg transition">9</button>
              <button onClick={() => handleOpClick('+')} className="p-3 row-span-2 bg-zinc-800 hover:bg-zinc-700 text-xs font-bold rounded-lg text-indigo-400 flex items-center justify-center transition">+</button>

              <button onClick={() => handleNumClick('4')} className="p-3 bg-zinc-900 hover:bg-zinc-800 text-xs font-bold rounded-lg transition">4</button>
              <button onClick={() => handleNumClick('5')} className="p-3 bg-zinc-900 hover:bg-zinc-800 text-xs font-bold rounded-lg transition">5</button>
              <button onClick={() => handleNumClick('6')} className="p-3 bg-zinc-900 hover:bg-zinc-800 text-xs font-bold rounded-lg transition">6</button>

              <button onClick={() => handleNumClick('1')} className="p-3 bg-zinc-900 hover:bg-zinc-800 text-xs font-bold rounded-lg transition">1</button>
              <button onClick={() => handleNumClick('2')} className="p-3 bg-zinc-900 hover:bg-zinc-800 text-xs font-bold rounded-lg transition">2</button>
              <button onClick={() => handleNumClick('3')} className="p-3 bg-zinc-900 hover:bg-zinc-800 text-xs font-bold rounded-lg transition">3</button>
              <button onClick={handleEqualClick} className="p-3 row-span-2 bg-indigo-600 hover:bg-indigo-550 text-white font-extrabold text-sm rounded-lg flex items-center justify-center transition shadow-lg shadow-indigo-600/15">=</button>

              <button onClick={() => handleNumClick('0')} className="p-3 col-span-2 bg-zinc-900 hover:bg-zinc-800 text-xs font-bold rounded-lg transition">0</button>
              <button onClick={() => handleNumClick('.')} className="p-3 bg-zinc-900 hover:bg-zinc-800 text-xs font-bold rounded-lg transition">.</button>
            </div>
          </div>

          <p className={`text-[10px] text-zinc-500 font-sans mt-4 leading-tight border-t border-zinc-800/60 pt-3 ${isAr ? 'text-right' : ''}`}>
            {isAr ? 'تحديث فوري لدفتر الحسابات اليومي' : 'Performs pure ledger mathematical operations.'}
          </p>
        </div>

      </div>

      {/* Grid: Loan calculator & Exchange Converter */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Loan formulas calculator widget */}
        <div className="p-6 bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 rounded-xl shadow-xs">
          <div className={`flex items-center gap-2 border-b pb-3 mb-4 ${isAr ? 'flex-row-reverse text-right' : 'text-left'}`}>
            <FileBadge className="h-4.5 w-4.5 text-indigo-600 dark:text-indigo-400" />
            <h4 className="text-sm font-bold text-gray-900 dark:text-zinc-100">
              {isAr ? 'حاسبة التمويل والقروض المصرفية' : 'Corporate Loan & Interest Calculator'}
            </h4>
          </div>

          <form onSubmit={computeLoan} className="space-y-3">
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className={`block text-[10px] font-semibold text-gray-500 dark:text-zinc-450 mb-1 ${isAr ? 'text-right' : ''}`}>
                  {isAr ? 'مبلغ القرض ($)' : 'Principal ($)'}
                </label>
                <input
                  type="number"
                  value={principal}
                  onChange={(e) => setPrincipal(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white p-1.5 text-xs outline-none dark:border-zinc-850 dark:bg-zinc-950 dark:text-white font-mono"
                />
              </div>

              <div>
                <label className={`block text-[10px] font-semibold text-gray-500 dark:text-zinc-450 mb-1 ${isAr ? 'text-right' : ''}`}>
                  {isAr ? 'الفائدة التناقصية (%)' : 'Interest Rate (%)'}
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={interest}
                  onChange={(e) => setInterest(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white p-1.5 text-xs outline-none dark:border-zinc-850 dark:bg-zinc-950 dark:text-white font-mono"
                />
              </div>

              <div>
                <label className={`block text-[10px] font-semibold text-gray-500 dark:text-zinc-450 mb-1 ${isAr ? 'text-right' : ''}`}>
                  {isAr ? 'المدة (شهران)' : 'Term (Months)'}
                </label>
                <input
                  type="number"
                  value={months}
                  onChange={(e) => setMonths(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white p-1.5 text-xs outline-none dark:border-zinc-850 dark:bg-zinc-950 dark:text-white font-mono"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full text-center py-2 rounded-xl bg-zinc-900 text-white text-xs font-bold hover:bg-zinc-800 transition dark:bg-indigo-600 dark:text-white dark:hover:bg-indigo-550"
            >
              {isAr ? 'احسب القسط الشهري والفوائد' : 'Compute Monthly Installment'}
            </button>
          </form>

          {monthlyPayment !== null && (
            <div className={`mt-4 p-3 rounded-lg bg-indigo-50/50 border border-indigo-100 flex items-center justify-between dark:bg-indigo-950/20 dark:border-indigo-900/30 ${
              isAr ? 'flex-row-reverse text-right' : 'text-left'
            }`}>
              <div>
                <p className="text-[10px] text-gray-450 font-bold">{isAr ? 'القسط الشهري المقدر (USD)' : 'Estimated Monthly Payment:'}</p>
                <p className="text-sm font-extrabold font-mono text-indigo-700 mt-1 dark:text-indigo-400">
                  ${monthlyPayment} / {isAr ? 'الشهر' : 'Month'}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-gray-400 font-mono">≈ {(Number(monthlyPayment) * exchangeRate).toLocaleString()} ل.ل.</p>
                <p className="text-[8px] text-gray-400 font-semibold uppercase tracking-wider mt-0.5">{isAr ? 'مصادقة تمويل تجاري' : 'Amortized math validated'}</p>
              </div>
            </div>
          )}
        </div>

        {/* Local converter card widget in separate sector */}
        <div className="p-6 bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 rounded-xl shadow-xs">
          <div className={`flex items-center gap-2 border-b pb-3 mb-4 ${isAr ? 'flex-row-reverse text-right' : 'text-left'}`}>
            <Coins className="h-4.5 w-4.5 text-indigo-600 dark:text-indigo-400" />
            <h4 className="text-sm font-bold text-gray-900 dark:text-zinc-100">
              {isAr ? 'كراسة محول سعر السوق الحرة' : 'Desk Exchange Rate Key Converter'}
            </h4>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={`block text-[10px] font-semibold text-gray-500 dark:text-zinc-455 mb-1 ${isAr ? 'text-right' : ''}`}>
                {isAr ? 'القيمة بالدولار الأمريكي $' : 'Amount in USD ($)'}
              </label>
              <input
                type="number"
                placeholder="e.g. 10"
                value={usdIn}
                onChange={(e) => handleUsdChange(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white p-2 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-850 dark:bg-zinc-950 dark:text-white font-mono"
              />
            </div>

            <div>
              <label className={`block text-[10px] font-semibold text-gray-500 dark:text-zinc-455 mb-1 ${isAr ? 'text-right' : ''}`}>
                {isAr ? 'القيمة بالليرة اللبنانية ل.ل.' : 'Equivalent in Lira (LBP)'}
              </label>
              <input
                type="text"
                placeholder="e.g. 895,000"
                value={lbpIn}
                onChange={(e) => handleLbpChange(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white p-2 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-850 dark:bg-zinc-950 dark:text-white font-mono"
              />
            </div>
          </div>
          
          <p className={`text-[10px] text-zinc-400 mt-4 font-semibold ${isAr ? 'text-right' : ''}`}>
            {isAr ? `صيغة الحساب: القيمة * ${exchangeRate.toLocaleString()} ل.ل. (سعر الصرف)` : `Math used: Base value * ${exchangeRate.toLocaleString()} LBP exchange key`}
          </p>
        </div>

      </div>

    </div>
  );
};
