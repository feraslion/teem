import React, { useState } from 'react';
import { Language, EmployeeSalary } from '../types';
import { 
  Coins, 
  UserPlus, 
  CheckCircle, 
  Hourglass, 
  FileSpreadsheet, 
  CircleDollarSign, 
  Calculator, 
  ArrowRight,
  Trash2,
  X,
  CreditCard
} from 'lucide-react';

interface PayrollViewProps {
  language: Language;
  salaries: EmployeeSalary[];
  onAddEmployee: (employee: Omit<EmployeeSalary, 'id' | 'netSalaryUsd'>) => void;
  onDisburseAllPending: () => void;
  onDisburseSingle: (id: string) => void;
  onDeleteEmployee: (id: string) => void;
  exchangeRate: number;
}

export const PayrollView: React.FC<PayrollViewProps> = ({
  language,
  salaries,
  onAddEmployee,
  onDisburseAllPending,
  onDisburseSingle,
  onDeleteEmployee,
  exchangeRate,
}) => {
  const isAr = language === 'ar';

  const [showAddModal, setShowAddModal] = useState(false);
  const [showExportFeedback, setShowExportFeedback] = useState(false);

  // Form states
  const [nameAr, setNameAr] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [roleAr, setRoleAr] = useState('');
  const [roleEn, setRoleEn] = useState('');
  const [baseSalaryUsd, setBaseSalaryUsd] = useState('');
  const [allowancesUsd, setAllowancesUsd] = useState('');
  const [deductionsUsd, setDeductionsUsd] = useState('');

  // Computations
  const totalPayrollUsd = salaries.reduce((sum, s) => sum + s.baseSalaryUsd + (s.allowancesUsd || 0) - (s.deductionsUsd || 0), 0);
  const pendingCount = salaries.filter(s => s.status === 'pending').length;
  const pendingTotalUsd = salaries.filter(s => s.status === 'pending').reduce((sum, s) => sum + s.baseSalaryUsd + (s.allowancesUsd || 0) - (s.deductionsUsd || 0), 0);
  const employeeCount = salaries.length;

  const handleAddEmployeeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameAr || !nameEn || !roleAr || !roleEn || !baseSalaryUsd) return;

    onAddEmployee({
      nameAr,
      nameEn,
      roleAr,
      roleEn,
      baseSalaryUsd: Number(baseSalaryUsd),
      allowancesUsd: Number(allowancesUsd) || 0,
      deductionsUsd: Number(deductionsUsd) || 0,
      status: 'pending',
    });

    // Reset Form
    setNameAr('');
    setNameEn('');
    setRoleAr('');
    setRoleEn('');
    setBaseSalaryUsd('');
    setAllowancesUsd('');
    setDeductionsUsd('');
    setShowAddModal(false);
  };

  const handleExcelSimulatorClick = () => {
    setShowExportFeedback(true);
    setTimeout(() => {
      setShowExportFeedback(false);
    }, 4000);
  };

  return (
    <div className="space-y-6 animate-fade-in" id="payroll-view">
      
      {/* View Header */}
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-150 pb-5 dark:border-zinc-800 ${isAr ? 'sm:flex-row-reverse text-right' : 'text-left'}`}>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-zinc-100 flex items-center gap-2">
            <Coins className="h-5.5 w-5.5 text-indigo-600 dark:text-indigo-400" />
            <span>{isAr ? 'جدول الرواتب والعمليات التشغيلية' : 'Bilingual Payroll Administration'}</span>
          </h2>
          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-0.5">
            {isAr 
              ? 'إقرار رواتب الكادر الوظيفي, احتساب العلاوات والاستقطاعات المطبقة وتصدير كشوف بنك عودة المعتمدة.' 
              : 'Approve employee salaries, apply deductibles and VAT logs, and transfer bank payroll sheets.'}
          </p>
        </div>

        <div className={`flex gap-3.5 shrink-0 ${isAr ? 'flex-row-reverse' : ''}`}>
          
          <button
            onClick={handleExcelSimulatorClick}
            className={`px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-750 hover:bg-gray-50 text-xs font-semibold transition flex items-center gap-2 dark:border-zinc-8050 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 ${isAr ? 'flex-row-reverse' : ''}`}
          >
            <FileSpreadsheet className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            <span>{isAr ? 'تصدير كمطابقة Excel' : 'Export to Excel'}</span>
          </button>

          <button
            onClick={() => setShowAddModal(true)}
            className={`px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-550 text-white text-xs font-bold transition flex items-center gap-2 shadow-lg shadow-indigo-600/15 ${isAr ? 'flex-row-reverse' : ''}`}
          >
            <UserPlus className="h-4 w-4" />
            <span>{isAr ? 'إدراج موظف وملاك' : 'Enroll Employee'}</span>
          </button>

        </div>
      </div>

      {/* Simulated export successful notification overlay banner */}
      {showExportFeedback && (
        <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-900 flex items-center justify-between animate-fade-in dark:bg-indigo-950/30 dark:border-indigo-900/40 dark:text-indigo-350">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            <p className="text-xs font-semibold">
              {isAr 
                ? 'تم إنشاء وتنزيل الملف (Capital_Ledger_Payroll_Q2_25.xlsx) بنجاح ميزان المراجعة مطابق للبنك.' 
                : 'Downloaded file (Capital_Ledger_Payroll_Q2_25.xlsx) successfully. Bank sheets validated.'}
            </p>
          </div>
        </div>
      )}

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-4 bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 rounded-xl">
          <p className={`text-[11px] font-semibold text-gray-400 dark:text-zinc-500 ${isAr ? 'text-right' : ''}`}>
            {isAr ? 'إجمالي كتلة الرواتب الثابتة' : 'Cumulative Monthly Payroll'}
          </p>
          <h3 className={`text-xl font-bold font-mono tracking-tight text-gray-900 dark:text-zinc-100 mt-2 ${isAr ? 'text-right' : ''}`}>
            ${totalPayrollUsd.toLocaleString()}
          </h3>
          <p className={`text-[10px] text-gray-400 mt-1 ${isAr ? 'text-right' : ''}`}>
            {isAr ? 'مستحق الدفعة الشهرية الأساسية' : 'Standard institutional overhead'}
          </p>
        </div>

        <div className="p-4 bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 rounded-xl">
          <p className={`text-[11px] font-semibold text-gray-400 dark:text-zinc-500 ${isAr ? 'text-right' : ''}`}>
            {isAr ? 'الموظفين المعينين النشطين' : 'Authorized Employee Base'}
          </p>
          <h3 className={`text-xl font-bold font-mono tracking-tight text-gray-900 dark:text-zinc-100 mt-2 ${isAr ? 'text-right' : ''}`}>
            {employeeCount} {isAr ? 'ملاكات نشطة' : 'Staff profiles'}
          </h3>
          <p className={`text-[10px] text-indigo-600 dark:text-indigo-400 font-bold mt-1 ${isAr ? 'text-right' : ''}`}>
            {isAr ? 'مؤمن وخاضع للضمان الكامل' : 'Validated under Lebanese SSF'}
          </p>
        </div>

        <div className="p-4 bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 rounded-xl">
          <p className={`text-[11px] font-semibold text-gray-400 dark:text-zinc-500 ${isAr ? 'text-right' : ''}`}>
            {isAr ? 'الكتلة المعلقة لرواتب الشهر' : 'Pending June Disbursement'}
          </p>
          <h3 className={`text-xl font-bold font-mono tracking-tight text-amber-600 mt-2 ${isAr ? 'text-right' : ''}`}>
            ${pendingTotalUsd.toLocaleString()}
          </h3>
          <p className={`text-[10px] text-gray-450 mt-1 ${isAr ? 'text-right' : ''}`}>
            {isAr ? `تنبيه: ${pendingCount} من الملاكات لم تقبض` : `Warning: ${pendingCount} salaries pending approval`}
          </p>
        </div>

        <div className="p-4 bg-gradient-to-tr from-rose-50 to-rose-100 dark:from-rose-950/20 dark:to-rose-950/40 border border-rose-250/30 rounded-xl flex flex-col justify-between">
          <p className={`text-[11px] font-semibold text-rose-800 dark:text-rose-400 ${isAr ? 'text-right' : ''}`}>
            {isAr ? 'الاستقطاعات والضرائب المطبقة' : 'Cumulative Tax Deductions'}
          </p>
          <h3 className={`text-lg font-extrabold font-mono tracking-tight text-rose-900 dark:text-zinc-100 mt-2 ${isAr ? 'text-right' : ''}`}>
            ${salaries.reduce((sum, s) => sum + s.deductionsUsd, 0).toLocaleString()}
          </h3>
          <p className={`text-[10px] text-rose-700 font-bold dark:text-rose-300 ${isAr ? 'text-right' : ''}`}>
            {isAr ? 'محجوز الخزانة لضريبة الدخل' : 'Deducted local withholding Tax'}
          </p>
        </div>

      </div>

      {/* Disburse quick button warning card if pending salaries exist */}
      {pendingCount > 0 && (
        <div className={`p-4 bg-amber-50 border border-amber-200/60 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4 dark:bg-amber-950/20 dark:border-amber-900/30 ${isAr ? 'sm:flex-row-reverse' : ''}`}>
          <div className={`space-y-1 ${isAr ? 'text-right' : ''}`}>
            <p className="text-xs font-bold text-amber-9050 dark:text-amber-300">
              {isAr ? 'إفراج الرواتب المستحقة للعمليات' : 'Authorize Payroll Ledger Release'}
            </p>
            <p className="text-[11px] text-slate-500">
              {isAr 
                ? 'يوجد حالياً موظفين معلقين بانتظار إفراج الحساب المصرفي. تبلغ القيمة الكلية للرواتب المعلقة:' 
                : 'Review pending employee sheets in this session. Authorize direct bank wire for accounts:'}{' '}
              <span className="font-mono font-bold text-amber-600">${pendingTotalUsd.toLocaleString()}</span>
            </p>
          </div>
          <button
            onClick={onDisburseAllPending}
            className="px-4.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-bold shadow-xs transition"
          >
            {isAr ? 'صرف المستحقات معاً الآن' : 'Authorize Bulk Wire'}
          </button>
        </div>
      )}

      {/* Employee List Table */}
      <div className="bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] border-collapse">
            <thead>
              <tr className={`border-b border-gray-100 dark:border-zinc-850 text-[11px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest bg-gray-50/55 dark:bg-zinc-950/20 ${isAr ? 'text-right' : 'text-left'}`}>
                <th className="py-4 px-6">{isAr ? 'اسم الموظف' : 'Authorized Employee'}</th>
                <th className="py-4 px-4">{isAr ? 'الدور الوظيفي والملاك' : 'Corporate Rank'}</th>
                <th className="py-4 px-4 font-mono">{isAr ? 'الراتب الأساسي' : 'Base Salary (USD)'}</th>
                <th className="py-4 px-4 font-mono">{isAr ? 'العلاوات طارئة' : 'Allowances'}</th>
                <th className="py-4 px-4 font-mono text-center">{isAr ? 'الخصومات / الضمان' : 'Tax Deductions'}</th>
                <th className="py-4 px-4 font-mono">{isAr ? 'الراتب الصافي الكلي' : 'Net Salary USD'}</th>
                <th className="py-4 px-4 text-center">{isAr ? 'الحالة المباشرة' : 'Disbursement'}</th>
                <th className="py-4 px-6 text-center">{isAr ? 'حذف من الملاك' : 'Actions'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-zinc-850/60 text-xs">
              {salaries.map((emp) => {
                const isPaid = emp.status === 'paid';
                const netAmount = emp.baseSalaryUsd + (emp.allowancesUsd || 0) - (emp.deductionsUsd || 0);
                return (
                  <tr key={emp.id} className="hover:bg-gray-55/60 dark:hover:bg-zinc-850/10 transition">
                    
                    {/* Name */}
                    <td className="py-4 px-6 font-extrabold text-gray-955 dark:text-zinc-150">
                      {isAr ? emp.nameAr : emp.nameEn}
                      <p className="text-[10px] text-gray-400 font-sans mt-0.5 leading-none">
                        {isAr ? emp.nameEn : emp.nameAr}
                      </p>
                    </td>

                    {/* Role */}
                    <td className="py-4 px-4 font-semibold text-gray-650 dark:text-zinc-400 font-sans leading-tight">
                      {isAr ? emp.roleAr : emp.roleEn}
                    </td>

                    {/* Base */}
                    <td className="py-4 px-4 font-bold font-mono text-zinc-800 dark:text-white">
                      ${emp.baseSalaryUsd.toLocaleString()}
                    </td>

                    {/* Allowance */}
                    <td className="py-4 px-4 font-mono text-indigo-600 dark:text-indigo-400 font-bold">
                      +${emp.allowancesUsd ? emp.allowancesUsd.toLocaleString() : '0'}
                    </td>

                    {/* Deductions */}
                    <td className="py-4 px-4 font-mono text-rose-500 font-bold text-center">
                      -${emp.deductionsUsd ? emp.deductionsUsd.toLocaleString() : '0'}
                    </td>

                    {/* Net */}
                    <td className="py-4 px-4 font-extrabold font-mono text-indigo-600 dark:text-indigo-400 text-sm">
                      ${netAmount.toLocaleString()}
                      <p className="text-[10px] text-gray-400 font-normal mt-0.5">
                        ≈ {(netAmount * exchangeRate).toLocaleString()} ل.ل.
                      </p>
                    </td>

                    {/* Status Button Quick Click Action */}
                    <td className="py-4 px-4 text-center">
                      {isPaid ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-indigo-100 text-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-400 border border-indigo-200/30">
                          <CheckCircle className="h-3 w-3" />
                          <span>{isAr ? 'تم الصرف المالي' : 'Fully Paid'}</span>
                        </span>
                      ) : (
                        <button
                          onClick={() => onDisburseSingle(emp.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-amber-50 text-amber-900 border border-amber-250 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 transition cursor-pointer"
                          title={isAr ? 'انقر لتأكيد صرف الراتب الفردي' : 'Disburse salary wire'}
                        >
                          <Hourglass className="h-3 w-3 animate-pulse" />
                          <span>{isAr ? 'صرف معلق' : 'Release Wire'}</span>
                        </button>
                      )}
                      
                      {emp.lastPaymentDate && (
                        <p className="text-[9px] text-gray-400 font-mono mt-1">
                          {isAr ? `تاريخ الصرف: ${emp.lastPaymentDate}` : `Paid: ${emp.lastPaymentDate}`}
                        </p>
                      )}
                    </td>

                    {/* Actions control delete */}
                    <td className="py-4 px-6 text-center">
                      <button
                        onClick={() => onDeleteEmployee(emp.id)}
                        className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 hover:text-rose-700 dark:hover:bg-rose-950/20 dark:text-rose-450 transition"
                        title={isAr ? 'سحب الموظف من الكادر' : 'Remove employee'}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>

                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* NEW EMPLOYEE MODAL FORM */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 animate-fade-in backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl border border-gray-150 dark:bg-zinc-900 dark:border-zinc-800">
            <div className={`flex items-center justify-between border-b border-gray-100 pb-3 mb-4 dark:border-zinc-8050 ${isAr ? 'flex-row-reverse' : ''}`}>
              <h3 className="text-sm font-bold text-gray-900 dark:text-zinc-100">
                {isAr ? 'إدراج موظف وملاك محاسبي جديد' : 'Enroll Corporate Staff Employee'}
              </h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 dark:hover:bg-zinc-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleAddEmployeeSubmit} className="space-y-4">
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`block text-xs font-semibold text-gray-500 dark:text-zinc-400 mb-1 ${isAr ? 'text-right' : 'text-left'}`}>
                    {isAr ? 'اسم الكادر (بالعربية)' : 'Full Name (Arabic)'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="مثال: جهاد محمود"
                    value={nameAr}
                    onChange={(e) => setNameAr(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white py-2 px-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-850 dark:bg-zinc-950 dark:text-white"
                    dir={isAr ? 'rtl' : 'ltr'}
                  />
                </div>

                <div>
                  <label className={`block text-xs font-semibold text-gray-500 dark:text-zinc-400 mb-1 ${isAr ? 'text-right' : 'text-left'}`}>
                    {isAr ? 'اسم الكادر (بالإنجليزي)' : 'Full Name (English)'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Jihad Mahmoud"
                    value={nameEn}
                    onChange={(e) => setNameEn(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white py-2 px-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-850 dark:bg-zinc-950 dark:text-white"
                    dir="ltr"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`block text-xs font-semibold text-gray-500 dark:text-zinc-400 mb-1 ${isAr ? 'text-right' : 'text-left'}`}>
                    {isAr ? 'المسمى الوظيفي (بالعربية)' : 'Role / Rank (Arabic)'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="مثال: محاسب مساعد أول"
                    value={roleAr}
                    onChange={(e) => setRoleAr(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white py-2 px-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-850 dark:bg-zinc-950 dark:text-white"
                    dir={isAr ? 'rtl' : 'ltr'}
                  />
                </div>

                <div>
                  <label className={`block text-xs font-semibold text-gray-500 dark:text-zinc-400 mb-1 ${isAr ? 'text-right' : 'text-left'}`}>
                    {isAr ? 'المسمى الوظيفي (بالإنجليزي)' : 'Role / Rank (English)'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Junior Ledger Accountant"
                    value={roleEn}
                    onChange={(e) => setRoleEn(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white py-2 px-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-850 dark:bg-zinc-950 dark:text-white"
                    dir="ltr"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className={`block text-xs font-semibold text-gray-500 dark:text-zinc-400 mb-1 ${isAr ? 'text-right' : 'text-left'}`}>
                    {isAr ? 'الراتب الأساسي ($)' : 'Base Salary (USD)'}
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    placeholder="e.g. 1500"
                    value={baseSalaryUsd}
                    onChange={(e) => setBaseSalaryUsd(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white py-2 px-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-850 dark:bg-zinc-950 dark:text-white font-mono"
                  />
                </div>

                <div>
                  <label className={`block text-xs font-semibold text-gray-500 dark:text-zinc-400 mb-1 ${isAr ? 'text-right' : 'text-left'}`}>
                    {isAr ? 'العلاوات الشهرية' : 'Allowances'}
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 200"
                    value={allowancesUsd}
                    onChange={(e) => setAllowancesUsd(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white py-2 px-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-850 dark:bg-zinc-950 dark:text-white font-mono"
                  />
                </div>

                <div>
                  <label className={`block text-xs font-semibold text-gray-500 dark:text-zinc-400 mb-1 ${isAr ? 'text-right' : 'text-left'}`}>
                    {isAr ? 'الاستقطاع / الضمان' : 'Tax Deductions'}
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 80"
                    value={deductionsUsd}
                    onChange={(e) => setDeductionsUsd(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white py-2 px-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-850 dark:bg-zinc-950 dark:text-white font-mono"
                  />
                </div>
              </div>

              <div className={`pt-4 border-t border-gray-1s0 dark:border-zinc-8050 flex justify-end gap-2`}>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-lg border border-gray-200 text-xs font-medium hover:bg-gray-50 text-gray-700 dark:border-zinc-800 dark:hover:bg-zinc-800 dark:text-zinc-350"
                >
                  {isAr ? 'تراجع' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-550 text-white text-xs font-bold"
                >
                  {isAr ? 'تأكيد وحفظ الموظف' : 'Authorize & Enroll'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
