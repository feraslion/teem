import React, { useState } from 'react';
import { Language, Invoice } from '../types';
import { 
  FileSpreadsheet, 
  Search, 
  Plus, 
  CircleDot, 
  Printer, 
  CheckCircle, 
  AlertCircle, 
  Clock, 
  Trash2, 
  X,
  CreditCard,
  Building
} from 'lucide-react';

interface InvoicesViewProps {
  language: Language;
  invoices: Invoice[];
  onAddInvoice: (inv: Omit<Invoice, 'id' | 'invoiceNo'>) => void;
  onUpdateInvoiceStatus: (id: string, status: 'paid' | 'pending' | 'late') => void;
  onDeleteInvoice: (id: string) => void;
  exchangeRate: number;
}

export const InvoicesView: React.FC<InvoicesViewProps> = ({
  language,
  invoices,
  onAddInvoice,
  onUpdateInvoiceStatus,
  onDeleteInvoice,
  exchangeRate,
}) => {
  const isAr = language === 'ar';

  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'paid' | 'pending' | 'late'>('all');
  
  // Create Invoice Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [clientName, setClientName] = useState('');
  const [dueDate, setDueDate] = useState('2026-06-30');
  const [amountUsd, setAmountUsd] = useState('');
  const [notes, setNotes] = useState('');

  // Print Invoice Modal State
  const [selectedInvoiceForPrint, setSelectedInvoiceForPrint] = useState<Invoice | null>(null);

  // Filter logic
  const filteredInvoices = invoices.filter(inv => {
    const matchesSearch = inv.clientName.toLowerCase().includes(search.toLowerCase()) || 
                          inv.invoiceNo.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = filterStatus === 'all' || inv.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  // KPI Calculations
  const totalSales = invoices.reduce((sum, inv) => sum + inv.amountUsd, 0);
  const pendingSales = invoices.filter(inv => inv.status === 'pending').reduce((sum, inv) => sum + inv.amountUsd, 0);
  const lateSales = invoices.filter(inv => inv.status === 'late').reduce((sum, inv) => sum + inv.amountUsd, 0);
  const lbpBalanceApprox = pendingSales * exchangeRate;

  const handleCreateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !amountUsd || Number(amountUsd) <= 0) return;

    onAddInvoice({
      clientName,
      date: new Date().toISOString().split('T')[0],
      dueDate,
      amountUsd: Number(amountUsd),
      status: 'pending',
      itemsCount: Math.floor(Math.random() * 4) + 1,
      notes: notes || undefined
    });

    // Reset Form
    setClientName('');
    setAmountUsd('');
    setNotes('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 animate-fade-in" id="invoices-view">
      
      {/* View Header */}
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 dark:border-zinc-800 pb-5 ${isAr ? 'sm:flex-row-reverse text-right' : 'text-left'}`}>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-zinc-100 flex items-center gap-2">
            <FileSpreadsheet className="h-5.5 w-5.5 text-indigo-600 dark:text-indigo-400" />
            <span>{isAr ? 'إدارة واعتماد الفواتير الضريبية' : 'Bilingual Invoices Portfolio'}</span>
          </h2>
          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-0.5">
            {isAr 
              ? 'إنشاء وطباعة فواتير العملاء مع احتساب تلقائي لضريبة القيمة المضافة ومعدل سعر صرف الليرة اللبنانية المقدر.' 
              : 'Generate, issue, and convert legal business invoices under standard VAT rates and dual currency listings.'}
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className={`px-4.5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-550 text-white text-xs font-bold transition flex items-center gap-2 shadow-lg shadow-indigo-600/10 ${isAr ? 'flex-row-reverse' : ''}`}
        >
          <Plus className="h-4.5 w-4.5" />
          <span>{isAr ? 'إنشاء فاتورة جديدة' : 'Create Invoice'}</span>
        </button>
      </div>

      {/* Invoice Widgets Bento Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-4 bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 rounded-xl">
          <p className={`text-[11px] font-semibold text-gray-400 dark:text-zinc-500 ${isAr ? 'text-right' : ''}`}>
            {isAr ? 'إجمالي المبيعات المصدرة' : 'Cumulative Sales Issued'}
          </p>
          <h3 className={`text-xl font-bold font-mono tracking-tight text-gray-900 dark:text-zinc-100 mt-2 ${isAr ? 'text-right' : ''}`}>
            ${totalSales.toLocaleString()}
          </h3>
          <p className={`text-[10px] text-gray-400 mt-1 ${isAr ? 'text-right' : ''}`}>
            {isAr ? `إجمالي الفواتير النشطة: ${invoices.length}` : `Ledger invoice count: ${invoices.length}`}
          </p>
        </div>

        <div className="p-4 bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 rounded-xl">
          <p className={`text-[11px] font-semibold text-gray-400 dark:text-zinc-500 ${isAr ? 'text-right' : ''}`}>
            {isAr ? 'الذمم المعلقة قيد التحصيل' : 'Pending Collections'}
          </p>
          <h3 className={`text-xl font-bold font-mono tracking-tight text-gray-900 dark:text-zinc-100 mt-2 ${isAr ? 'text-right' : ''}`}>
            ${pendingSales.toLocaleString()}
          </h3>
          <p className={`text-[10px] text-amber-600 font-semibold mt-1 ${isAr ? 'text-right' : ''}`}>
            {isAr ? 'بانتظار مصادقة البنك' : 'Awaiting wire details'}
          </p>
        </div>

        <div className="p-4 bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 rounded-xl">
          <p className={`text-[11px] font-semibold text-gray-400 dark:text-zinc-500 ${isAr ? 'text-right' : ''}`}>
            {isAr ? 'متأخرات تجاوزت الاستحقاق' : 'Late Outstanding'}
          </p>
          <h3 className={`text-xl font-bold font-mono tracking-tight text-gray-900 dark:text-zinc-100 mt-2 ${isAr ? 'text-right' : ''}`}>
            ${lateSales.toLocaleString()}
          </h3>
          <p className={`text-[10px] text-rose-500 font-bold mt-1 ${isAr ? 'text-right' : ''}`}>
            {isAr ? 'تحتاج لمتابعات قضائية وملحقات' : 'Overdue risk flagged'}
          </p>
        </div>

        <div className="p-4 bg-gradient-to-tr from-amber-50 to-amber-100 dark:from-amber-950/20 dark:to-amber-950/40 border border-amber-200/45 rounded-xl">
          <p className={`text-[11px] font-semibold text-amber-800 dark:text-amber-400 ${isAr ? 'text-right' : ''}`}>
            {isAr ? 'المقدار بالليرة اللبنانية التقريبي' : 'Approx LBP Balance'}
          </p>
          <h3 className={`text-lg font-extrabold font-mono tracking-tight text-amber-900 dark:text-amber-100 mt-2 ${isAr ? 'text-right' : ''}`}>
            {lbpBalanceApprox.toLocaleString()} ل.ل.
          </h3>
          <p className={`text-[10px] text-amber-700/80 dark:text-amber-300/70 mt-1 ${isAr ? 'text-right' : ''}`}>
            {isAr ? 'بسعر صرف السوق المحدد حالياً' : 'Calculated at local exchange key'}
          </p>
        </div>

      </div>

      {/* Filter bar and search bar */}
      <div className={`p-4 bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 rounded-xl flex flex-col md:flex-row items-center justify-between gap-4 shadow-2xs ${isAr ? 'md:flex-row-reverse' : ''}`}>
        
        {/* Toggle tabs */}
        <div className="flex gap-1.5 bg-gray-50 dark:bg-zinc-950 p-1 rounded-xl w-full md:w-auto overflow-x-auto">
          {(['all', 'paid', 'pending', 'late'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                filterStatus === status
                  ? 'bg-indigo-600 text-white font-bold shadow-xs'
                  : 'text-gray-500 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-zinc-200'
              }`}
            >
              {isAr ? (
                status === 'all' ? 'الكل' :
                status === 'paid' ? 'المحصلة' :
                status === 'pending' ? 'قيد الانتظار' : 'متأخرة السداد'
              ) : status}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-80">
          <span className="absolute left-3 top-2.5 text-gray-400">
            <Search className="h-4 w-4" />
          </span>
          <input
            type="text"
            placeholder={isAr ? 'البحث بالزبون أو رقم الفاتورة...' : 'Search customer name or INV SKU...'}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-4 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-8050 dark:bg-zinc-950 dark:text-white"
            dir={isAr ? 'rtl' : 'ltr'}
          />
        </div>

      </div>

      {/* Corporate Invoices Table list */}
      <div className="bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] border-collapse">
            <thead>
              <tr className={`border-b border-gray-100 dark:border-zinc-800 text-[11px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest bg-gray-50/50 dark:bg-zinc-950/20 ${isAr ? 'text-right' : 'text-left'}`}>
                <th className="py-4.5 px-6">{isAr ? 'رقم الفاتورة' : 'Invoice ID'}</th>
                <th className="py-4.5 px-4">{isAr ? 'اسم الجهة / الزبون' : 'Corporate Client'}</th>
                <th className="py-4.5 px-4">{isAr ? 'التاريخ' : 'Issue Date'}</th>
                <th className="py-4.5 px-4">{isAr ? 'الاستحقاق' : 'Due Date'}</th>
                <th className="py-4.5 px-4">{isAr ? 'الحالة' : 'Collection Status'}</th>
                <th className="py-4.5 px-4">{isAr ? 'القيمة الإجمالية' : 'Invoice Value (USD / LBP)'}</th>
                <th className="py-4.5 px-6 text-center">{isAr ? 'الإجراءات' : 'Control Actions'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-zinc-800/50 text-xs">
              {filteredInvoices.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-gray-400">
                    {isAr ? 'لا يوجد فواتير تطابق معايير البحث والفلترة حالياً.' : 'No invoices matching query filters.'}
                  </td>
                </tr>
              ) : (
                filteredInvoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-gray-50/40 dark:hover:bg-zinc-850/10 transition">
                    
                    {/* Invoice ID */}
                    <td className="py-4 px-6 font-mono font-bold text-indigo-600 dark:text-indigo-400">
                      {inv.invoiceNo}
                    </td>

                    {/* Customer */}
                    <td className="py-4 px-4 font-semibold text-gray-900 dark:text-zinc-100 max-w-[200px] truncate">
                      {inv.clientName}
                    </td>

                    {/* Dates */}
                    <td className="py-4 px-4 font-mono text-gray-400">
                      {inv.date}
                    </td>
                    <td className="py-4 px-4 font-mono text-gray-400">
                      {inv.dueDate}
                    </td>

                    {/* Status Badge */}
                    <td className="py-4 px-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                        inv.status === 'paid'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/65 dark:text-emerald-300'
                          : inv.status === 'pending'
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/65 dark:text-amber-300'
                          : 'bg-rose-100 text-rose-800 dark:bg-rose-950/65 dark:text-rose-300'
                      }`}>
                        {inv.status === 'paid' && <CheckCircle className="h-3 w-3" />}
                        {inv.status === 'pending' && <Clock className="h-3 w-3" />}
                        {inv.status === 'late' && <AlertCircle className="h-3 w-3" />}
                        <span>
                          {isAr ? (
                            inv.status === 'paid' ? 'تم تحصيلها' :
                            inv.status === 'pending' ? 'بانتظار التحصيل' : 'متأخرة'
                          ) : inv.status}
                        </span>
                      </span>
                    </td>

                    {/* Amount usd / lbp */}
                    <td className="py-4 px-4">
                      <p className="font-bold font-mono text-gray-955 dark:text-zinc-100">
                        ${inv.amountUsd.toLocaleString()}
                      </p>
                      <p className="text-[10px] font-mono text-gray-400 mt-0.5">
                        ≈ {(inv.amountUsd * exchangeRate).toLocaleString()} {isAr ? 'ل.ل.' : 'LBP'}
                      </p>
                    </td>

                    {/* Action controls */}
                    <td className="py-4 px-6">
                      <div className="flex items-center justify-center gap-2">
                        
                        {/* Status update toggler quick action */}
                        {inv.status !== 'paid' && (
                          <button
                            onClick={() => onUpdateInvoiceStatus(inv.id, 'paid')}
                            className="p-1 px-2 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-600 dark:bg-indigo-950/30 dark:hover:bg-indigo-950/60 dark:text-indigo-400 text-[10px] font-bold transition"
                            title={isAr ? 'اعتماد الدفع واستلام القيمة' : 'Mark as fully Paid'}
                          >
                            {isAr ? 'سداد' : 'Pay'}
                          </button>
                        )}

                        {/* Print design preview modal opener */}
                        <button
                          onClick={() => setSelectedInvoiceForPrint(inv)}
                          className="p-1.5 rounded-lg border border-gray-100 bg-gray-50 text-gray-500 hover:text-gray-900 hover:bg-gray-100 dark:border-zinc-800 dark:bg-zinc-800/40 dark:text-zinc-400 dark:hover:text-zinc-200 transition"
                          title={isAr ? 'معاينة وطباعة الفاتورة' : 'Print / Export Receipt'}
                        >
                          <Printer className="h-3.5 w-3.5" />
                        </button>

                        {/* Delete */}
                        <button
                          onClick={() => onDeleteInvoice(inv.id)}
                          className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 hover:text-rose-700 dark:hover:bg-rose-950/20 dark:text-rose-400 transition"
                          title={isAr ? 'حذف السجل نهائياً' : 'Delete Invoice'}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>

                      </div>
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* CREATE NEW INVOICE MODAL FORM */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/45 p-4 animate-fade-in backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl border border-gray-150 dark:bg-zinc-900 dark:border-zinc-800">
            <div className={`flex items-center justify-between border-b border-gray-100 pb-3 mb-4 dark:border-zinc-8050 ${isAr ? 'flex-row-reverse' : ''}`}>
              <h3 className="text-sm font-bold text-gray-900 dark:text-zinc-100">
                {isAr ? 'إصدار واعتماد فاتورة مؤسسات جديدة' : 'Add New Corporate Invoice'}
              </h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 dark:hover:bg-zinc-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateInvoice} className="space-y-4">
              <div>
                <label className={`block text-xs font-semibold text-gray-500 dark:text-zinc-400 mb-1 ${isAr ? 'text-right' : 'text-left'}`}>
                  {isAr ? 'اسم العميل / الشركة المستهدفة' : 'Client Corporate Name'}
                </label>
                <input
                  type="text"
                  required
                  placeholder={isAr ? 'مثال: شركة المدى للحلول البرمجية' : 'e.g. Delta Trading S.A.L.'}
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white py-2 px-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-850 dark:bg-zinc-950 dark:text-white"
                  dir={isAr ? 'rtl' : 'ltr'}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`block text-xs font-semibold text-gray-500 dark:text-zinc-405 mb-1 ${isAr ? 'text-right' : 'text-left'}`}>
                    {isAr ? 'تاريخ الاستحقاق الأقصى' : 'Due Date'}
                  </label>
                  <input
                    type="date"
                    required
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white py-2 px-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-850 dark:bg-zinc-950 dark:text-white font-mono"
                  />
                </div>

                <div>
                  <label className={`block text-xs font-semibold text-gray-500 dark:text-zinc-405 mb-1 ${isAr ? 'text-right' : 'text-left'}`}>
                    {isAr ? 'إجمالي قيمة الفاتورة ($ USD)' : 'Grand Total ($ USD)'}
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    placeholder="e.g. 2500"
                    value={amountUsd}
                    onChange={(e) => setAmountUsd(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white py-2 px-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-850 dark:bg-zinc-950 dark:text-white font-mono"
                  />
                </div>
              </div>

              <div>
                <label className={`block text-xs font-semibold text-gray-500 dark:text-zinc-405 mb-1 ${isAr ? 'text-right' : 'text-left'}`}>
                  {isAr ? 'ملاحظات المحاسب وتوقيع الدفتر' : 'Narration & Accountant Notes'}
                </label>
                <textarea
                  rows={2}
                  placeholder={isAr ? 'بند مبيعات مرخصة، شحن لفرع بيروت الرئيسي...' : 'e.g. Deliverable products for hardware project'}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white py-2 px-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-850 dark:bg-zinc-950 dark:text-white"
                  dir={isAr ? 'rtl' : 'ltr'}
                />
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
                  {isAr ? 'إصدار الفاتورة المعتمدة' : 'Authorize & Issue'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PRINT RECEIPT OVERLAY PREVIEW MODAL */}
      {selectedInvoiceForPrint && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/65 p-4 animate-fade-in backdrop-blur-xs">
          <div className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl overflow-hidden border border-gray-200 dark:bg-zinc-950 dark:border-zinc-800">
            
            {/* Modal actions top controls */}
            <div className={`p-4 bg-gray-50 border-b border-gray-100 flex items-center justify-between dark:bg-zinc-900 dark:border-zinc-800/80 ${isAr ? 'flex-row-reverse' : ''}`}>
              <div className="flex items-center gap-2">
                <Printer className="h-4.5 w-4.5 text-indigo-600 dark:text-indigo-400" />
                <span className="text-xs font-bold text-gray-900 dark:text-zinc-100">{isAr ? 'فاتورة معتمدة صالحة للطباعة' : 'Corporate Validated Invoice Receipt'}</span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-550 text-white text-[11px] font-bold transition flex items-center gap-1.5"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>{isAr ? 'جرب طباعة ورقية' : 'Print PDF'}</span>
                </button>
                <button
                  onClick={() => setSelectedInvoiceForPrint(null)}
                  className="rounded-lg p-1.5 bg-gray-200/50 hover:bg-gray-200 text-gray-600 dark:bg-zinc-800 dark:hover:bg-zinc-700 dark:text-zinc-400"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Printable Area content representation */}
            <div className="p-8 bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100" id="print-area">
              
              {/* Receipt Header Grid */}
              <div className="flex justify-between border-b pb-6 border-slate-200 dark:border-zinc-850">
                <div className="text-left space-y-1">
                  <h2 className="text-lg font-bold text-zinc-900 dark:text-white uppercase font-sans flex items-center gap-2">
                    <Building className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                    Capital Ledger
                  </h2>
                  <p className="text-[10px] text-zinc-400 font-mono">24th Corporate Plaza, Hamra, Beirut</p>
                  <p className="text-[10px] text-zinc-400 font-mono">MOF Registration #: 2026-98711</p>
                  <p className="text-[10px] text-zinc-400 font-mono">Tel: +961 1 732 104</p>
                </div>
                <div className="text-right space-y-1">
                  <h1 className="text-2xl font-extrabold text-zinc-900 dark:text-white">{isAr ? 'فاتورة رسمية' : 'FACTURE'}</h1>
                  <p className="text-sm font-bold font-mono text-indigo-600 dark:text-indigo-400">{selectedInvoiceForPrint.invoiceNo}</p>
                  <p className="text-[10px] text-zinc-400 font-mono">Date: {selectedInvoiceForPrint.date}</p>
                  <p className="text-[10px] text-zinc-400 font-mono">VAT: 11% (Included)</p>
                </div>
              </div>

              {/* Bill To Info */}
              <div className="grid grid-cols-2 gap-4 py-6 text-xs border-b border-gray-200 dark:border-zinc-850">
                <div className="space-y-1">
                  <p className="font-bold text-zinc-400 uppercase tracking-wider text-[10px]">{isAr ? 'مرسل إلى جهة الزبون:' : 'BILL TO CLIENT:'}</p>
                  <p className="font-extrabold text-zinc-950 dark:text-white text-sm">{selectedInvoiceForPrint.clientName}</p>
                  <p className="text-zinc-500 mt-1">{isAr ? 'الجمهورية اللبنانية' : 'Beirut, Lebanon'}</p>
                </div>
                <div className="space-y-1 text-right">
                  <p className="font-bold text-zinc-400 uppercase tracking-wider text-[10px]">{isAr ? 'سعر صرف السوق المالي المحتسب:' : 'CONVERSION EXCHANGE KEY:'}</p>
                  <p className="font-bold font-mono text-zinc-900 dark:text-zinc-100">1 USD = {exchangeRate.toLocaleString()} LBP</p>
                  <p className="text-[10px] text-zinc-400 font-semibold">{isAr ? 'فاتورة مزدوجة القيمة والعملة' : 'Dual Currency Denomination Validated'}</p>
                </div>
              </div>

              {/* items simulation table */}
              <div className="py-6">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b-2 border-zinc-900 text-[10px] text-zinc-400 uppercase tracking-widest text-left font-bold pb-2">
                      <th className="pb-2">{isAr ? 'حساب الصنف والبيان' : 'Item Description & Category'}</th>
                      <th className="pb-2 text-center">{isAr ? 'الكمية' : 'Qty'}</th>
                      <th className="pb-2 text-right">{isAr ? 'سعر الوحدة ($)' : 'Unit Price ($)'}</th>
                      <th className="pb-2 text-right">{isAr ? 'المقدار الإجمالي ($)' : 'Line Item Total ($)'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-850/80">
                    <tr>
                      <td className="py-3">
                        <p className="font-extrabold">{isAr ? 'شاشات ستوديو ومستلزمات الحوسبة المكتملة' : 'Capital hardware supply & configuration setup'}</p>
                        <p className="text-[10px] text-zinc-400 mt-0.5">{selectedInvoiceForPrint.notes || 'Hardware support services (Enterprise Pack)'}</p>
                      </td>
                      <td className="py-3 text-center font-mono">{selectedInvoiceForPrint.itemsCount}</td>
                      <td className="py-3 text-right font-mono">
                        ${(selectedInvoiceForPrint.amountUsd / selectedInvoiceForPrint.itemsCount).toFixed(2)}
                      </td>
                      <td className="py-3 text-right font-mono font-bold">${selectedInvoiceForPrint.amountUsd.toLocaleString()}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Subtotal / totals calculation */}
              <div className="border-t border-zinc-900 pt-5 text-xs flex justify-end">
                <div className="w-64 space-y-2">
                  <div className="flex justify-between font-medium">
                    <span className="text-zinc-400">{isAr ? 'قيمة الخامات الكلية (صافي)' : 'Subtotal Pure (USD):'}</span>
                    <span className="font-mono">${(selectedInvoiceForPrint.amountUsd * 0.89).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-medium">
                    <span className="text-zinc-400">{isAr ? 'ضريبة القيمة المضافة VAT (11%):' : 'VAT (11%):'}</span>
                    <span className="font-mono">${(selectedInvoiceForPrint.amountUsd * 0.11).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between border-t-2 border-zinc-900 pt-2 font-bold text-sm">
                    <span>{isAr ? 'المبلغ الإجمالي الكلي ($):' : 'Grand Total (USD):'}</span>
                    <span className="font-mono text-indigo-600 dark:text-indigo-400">${selectedInvoiceForPrint.amountUsd.toLocaleString()}</span>
                  </div>
                  
                  {/* LBP counterpart conversion value */}
                  <div className="flex justify-between pt-1 font-bold text-xs bg-amber-50 rounded p-1 text-amber-900 dark:bg-amber-950/20 dark:text-amber-300">
                    <span>{isAr ? 'المكافئ بالليرة اللبنانية (ل.ل.):' : 'Equivalent In LBP:'}</span>
                    <span className="font-mono">{(selectedInvoiceForPrint.amountUsd * exchangeRate).toLocaleString()} {isAr ? 'ل.ل.' : 'LBP'}</span>
                  </div>
                </div>
              </div>

              {/* Printable footer disclaimer and stamp */}
              <div className="mt-8 pt-8 border-t border-dashed border-zinc-200 dark:border-zinc-850/60 flex items-center justify-between text-[10px] text-zinc-400">
                <div className="space-y-1">
                  <p className="font-bold uppercase tracking-wider">{isAr ? 'شروط السداد والاستلام:' : 'PAYMENT TERMS:'}</p>
                  <p>{isAr ? 'سداد خلال ١٥ يوماً من تاريخ تحرير هذه الفاتورة.' : 'Payment due net within 15 working days from invoice date.'}</p>
                  <p className="font-mono">Authorized signature: ______________________</p>
                </div>
                <div className="h-16 w-16 border rounded bg-slate-50 border-slate-200 flex items-center justify-center p-2 text-center text-[8px] font-bold text-slate-400/80 uppercase tracking-widest dark:bg-zinc-900 dark:border-zinc-800">
                  {isAr ? 'ختم الدفتر' : 'LEGAL STAMP'}
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};
