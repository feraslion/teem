import React, { useState } from 'react';
import { Language, Partner } from '../types';
import { 
  Users, 
  Search, 
  Plus, 
  Phone, 
  Mail, 
  X, 
  UserPlus, 
  ArrowUpRight, 
  ArrowDownLeft, 
  CheckCircle,
  AlertCircle,
  Trash2
} from 'lucide-react';

interface PartnersViewProps {
  language: Language;
  partners: Partner[];
  onAddPartner: (partner: Omit<Partner, 'id'>) => void;
  onDeletePartner: (id: string) => void;
  exchangeRate: number;
}

export const PartnersView: React.FC<PartnersViewProps> = ({
  language,
  partners,
  onAddPartner,
  onDeletePartner,
  exchangeRate,
}) => {
  const isAr = language === 'ar';

  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  // Form states
  const [nameAr, setNameAr] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [type, setType] = useState<'client' | 'supplier'>('client');
  const [balanceUsd, setBalanceUsd] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  // Filter partners
  const filteredPartners = partners.filter(p => {
    return p.nameAr.toLowerCase().includes(search.toLowerCase()) || 
           p.nameEn.toLowerCase().includes(search.toLowerCase()) || 
           p.email.toLowerCase().includes(search.toLowerCase()) || 
           p.phone.includes(search);
  });

  // KPI Calculations
  const receivables = partners
    .filter(p => p.type === 'client' && p.balanceUsd > 0)
    .reduce((sum, p) => sum + p.balanceUsd, 0);

  const payables = partners
    .filter(p => p.type === 'supplier' && p.balanceUsd < 0)
    .reduce((sum, p) => sum + Math.abs(p.balanceUsd), 0);

  const handleAddPartnerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameAr || !nameEn || !phone) return;

    // A positive balance for clients, negative for suppliers (since we owe them)
    let computedBalance = Number(balanceUsd) || 0;
    if (type === 'supplier') {
      computedBalance = -Math.abs(computedBalance);
    }

    onAddPartner({
      nameAr,
      nameEn,
      type,
      balanceUsd: computedBalance,
      phone,
      email: email || 'not-provided@ledger.com',
      status: 'active',
    });

    // Reset Form
    setNameAr('');
    setNameEn('');
    setBalanceUsd('');
    setPhone('');
    setEmail('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 animate-fade-in" id="partners-view">
      
      {/* Page Header */}
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-150 pb-5 dark:border-zinc-800 ${isAr ? 'sm:flex-row-reverse text-right' : 'text-left'}`}>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-zinc-100 flex items-center gap-2">
            <Users className="h-5.5 w-5.5 text-indigo-600 dark:text-indigo-400" />
            <span>{isAr ? 'إدارة وحسابات الشركاء والجهات' : 'Clients & Suppliers Registry'}</span>
          </h2>
          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-0.5">
            {isAr 
              ? 'متابعة سجلات ومستحقات العملاء والموردين المقيدين، مع حصر إجمالي الذمم الدائنة والمدينة.' 
              : 'Audit active client lists, outstanding supplier invoice backlogs, and phone directories.'}
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className={`px-4.5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-550 text-white text-xs font-bold transition flex items-center gap-2 shadow-lg shadow-indigo-600/15 ${isAr ? 'flex-row-reverse' : ''}`}
        >
          <UserPlus className="h-4.5 w-4.5" />
          <span>{isAr ? 'إدراج جهة جديدة' : 'Add New Partner'}</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        {/* Receivables Clients */}
        <div className="p-4 bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 rounded-xl">
          <p className={`text-[11px] font-semibold text-gray-400 dark:text-zinc-500 ${isAr ? 'text-right' : ''}`}>
            {isAr ? 'إجمالي مستحقاتنا على العملاء (مدينة)' : 'Receivables Outstanding (Clients)'}
          </p>
          <h3 className={`text-xl font-bold font-mono tracking-tight text-amber-600 mt-2 ${isAr ? 'text-right' : ''}`}>
            ${receivables.toLocaleString()}
          </h3>
          <p className={`text-[10px] text-gray-400 mt-1 ${isAr ? 'text-right' : ''}`}>
            {isAr ? 'ذمم للتحصيل البنكي المباشر' : 'Awaiting business bank wires'}
          </p>
        </div>

        {/* Payables Suppliers */}
        <div className="p-4 bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 rounded-xl">
          <p className={`text-[11px] font-semibold text-gray-400 dark:text-zinc-500 ${isAr ? 'text-right' : ''}`}>
            {isAr ? 'إجمالي مستحقات الموردين علينا (دائنة)' : 'Payables Outstanding (Suppliers)'}
          </p>
          <h3 className={`text-xl font-bold font-mono tracking-tight text-rose-500 mt-2 ${isAr ? 'text-right' : ''}`}>
            ${payables.toLocaleString()}
          </h3>
          <p className={`text-[10px] text-gray-400 mt-1 ${isAr ? 'text-right' : ''}`}>
            {isAr ? 'نفقات شحن وصيانة معلقة للمصادقة' : 'Wholesale imports accounts backlog'}
          </p>
        </div>

        {/* Pure Difference */}
        <div className="p-4 bg-zinc-50 border border-gray-200 dark:bg-zinc-950/40 dark:border-zinc-850 rounded-xl">
          <p className={`text-[11px] font-semibold text-gray-400 dark:text-zinc-500 ${isAr ? 'text-right' : ''}`}>
            {isAr ? 'مجموع الكيانات والشركاء' : 'Total Client & Supplier Base'}
          </p>
          <h3 className={`text-xl font-bold font-mono tracking-tight text-zinc-855 dark:text-zinc-100 mt-2 ${isAr ? 'text-right' : ''}`}>
            {partners.length} {isAr ? 'جهات مسجلة' : 'Sync Entities'}
          </h3>
          <p className={`text-[10px] mt-1 text-indigo-600 dark:text-indigo-400 font-semibold ${isAr ? 'text-right' : ''}`}>
            {isAr ? 'كافة العلاقات نشطة ومطابقة ورسمية' : 'Bilateral registry clean'}
          </p>
        </div>

      </div>

      {/* Directory Search */}
      <div className="p-4 bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 rounded-xl flex items-center shadow-2xs">
        <div className="relative w-full">
          <span className="absolute left-3 top-2.5 text-gray-400">
            <Search className="h-4 w-4" />
          </span>
          <input
            type="text"
            placeholder={isAr ? 'البحث بالاسم العربي، الإنجليزي، رقم الهاتف، البريد الإلكتروني...' : 'Search by partner name, phone, or email...'}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-white py-2 pl-9 pr-4 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-8050 dark:bg-zinc-950 dark:text-white"
            dir={isAr ? 'rtl' : 'ltr'}
          />
        </div>
      </div>

      {/* Partners List Table */}
      <div className="bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] border-collapse">
            <thead>
              <tr className={`border-b border-gray-100 dark:border-zinc-800 text-[11px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest bg-gray-50/55 dark:bg-zinc-950/20 ${isAr ? 'text-right' : 'text-left'}`}>
                <th className="py-4 px-6">{isAr ? 'طبيعة للجهة' : 'Partner Sector'}</th>
                <th className="py-4 px-4">{isAr ? 'اسم الجهة / الشركة المحاسبي' : 'Corporate Partner'}</th>
                <th className="py-4 px-4">{isAr ? 'قنوات اتصال الجهة' : 'Contact Channels'}</th>
                <th className="py-4 px-4 font-mono">{isAr ? 'الرصيد المفتوح (USD)' : 'Balance (USD / LBP)'}</th>
                <th className="py-4 px-4 text-center">{isAr ? 'المستوى اليومي' : 'Auditable Level'}</th>
                <th className="py-4 px-6 text-center">{isAr ? 'حذف الجهة' : 'Delete partner'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-zinc-850/65 text-xs">
              {filteredPartners.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-gray-400">
                    {isAr ? 'لا يوجد عملاء أو موردين مسجلين يطابقون مفرزات التصفية.' : 'No entities found matching search filters.'}
                  </td>
                </tr>
              ) : (
                filteredPartners.map((partner) => {
                  const isClient = partner.type === 'client';
                  return (
                    <tr key={partner.id} className="hover:bg-gray-50/50 dark:hover:bg-zinc-850/10 transition">
                      
                      {/* TYPE */}
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                          isClient
                            ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/65 dark:text-indigo-400'
                            : 'bg-zinc-100 text-zinc-800 border border-zinc-200 dark:bg-zinc-950 dark:text-zinc-300 dark:border-zinc-800'
                        }`}>
                          {isClient ? (
                            <>
                              <ArrowUpRight className="h-3 w-3" />
                              <span>{isAr ? 'زبون معتمد' : 'Client Account'}</span>
                            </>
                          ) : (
                            <>
                              <ArrowDownLeft className="h-3 w-3" />
                              <span>{isAr ? 'مورد مستودعات' : 'Supplier'}</span>
                            </>
                          )}
                        </span>
                      </td>

                      {/* Name */}
                      <td className="py-4 px-4 font-extrabold text-gray-955 dark:text-zinc-150">
                        {isAr ? partner.nameAr : partner.nameEn}
                        <p className="text-[10px] text-gray-400 mt-1 font-medium font-sans">
                          {isAr ? partner.nameEn : partner.nameAr}
                        </p>
                      </td>

                      {/* Contact */}
                      <td className="py-4 px-4 space-y-1">
                        <p className="flex items-center gap-1.5 text-gray-500 dark:text-zinc-450 leading-none">
                          <Phone className="h-3 w-3 text-indigo-600 dark:text-indigo-400" />
                          <span>{partner.phone}</span>
                        </p>
                        <p className="flex items-center gap-1.5 text-gray-400 dark:text-zinc-450">
                          <Mail className="h-3 w-3 text-indigo-600 dark:text-indigo-400" />
                          <span>{partner.email}</span>
                        </p>
                      </td>

                      {/* Balance */}
                      <td className="py-4 px-4">
                        <p className={`font-bold font-mono text-sm ${partner.balanceUsd > 0 ? 'text-amber-500' : partner.balanceUsd < 0 ? 'text-rose-500' : 'text-gray-400'}`}>
                          {partner.balanceUsd > 0 ? '+' : ''}
                          ${partner.balanceUsd.toLocaleString()}
                        </p>
                        <p className="text-[10px] font-mono text-gray-400 mt-0.5">
                          ≈ {((partner.balanceUsd) * exchangeRate).toLocaleString()} ل.ل.
                        </p>
                      </td>

                      {/* Level */}
                      <td className="py-4 px-4 text-center">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-gray-100 text-gray-700 dark:bg-zinc-800 dark:text-zinc-300">
                          <CheckCircle className="h-2.5 w-2.5 text-indigo-600 dark:text-indigo-400" />
                          <span>{isAr ? 'مكتمل المصادقة' : 'Verified'}</span>
                        </span>
                      </td>

                      {/* Control Delete */}
                      <td className="py-4 px-6 text-center">
                        <button
                          onClick={() => onDeletePartner(partner.id)}
                          className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 hover:text-rose-700 dark:hover:bg-rose-950/20 dark:text-rose-450 transition"
                          title={isAr ? 'حذف سجل الشريك تماماً' : 'Delete partner log'}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>

                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* NEW PARTNER MODAL FORM */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 animate-fade-in backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl border border-gray-150 dark:bg-zinc-900 dark:border-zinc-800">
            <div className={`flex items-center justify-between border-b border-gray-100 pb-3 mb-4 dark:border-zinc-8050 ${isAr ? 'flex-row-reverse' : ''}`}>
              <h3 className="text-sm font-bold text-gray-900 dark:text-zinc-100">
                {isAr ? 'إدراج جهة/شريك مالي جديد' : 'Register New Partner Account'}
              </h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 dark:hover:bg-zinc-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleAddPartnerSubmit} className="space-y-4">
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`block text-xs font-semibold text-gray-500 dark:text-zinc-400 mb-1 ${isAr ? 'text-right' : 'text-left'}`}>
                    {isAr ? 'نوع الجهة والتعاقد' : 'Sector Segment'}
                  </label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as 'client' | 'supplier')}
                    className="w-full rounded-xl border border-gray-200 bg-white py-2 px-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-850 dark:bg-zinc-950 dark:text-white"
                  >
                    <option value="client">{isAr ? 'زبون عميل مباع له' : 'Client'}</option>
                    <option value="supplier">{isAr ? 'مورد خارجي مستورد منه' : 'Supplier'}</option>
                  </select>
                </div>

                <div>
                  <label className={`block text-xs font-semibold text-gray-500 dark:text-zinc-400 mb-1 ${isAr ? 'text-right' : 'text-left'}`}>
                    {isAr ? 'الرصيد الافتتاحي المقيد ($)' : 'Opening Balance ($)'}
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 500"
                    value={balanceUsd}
                    onChange={(e) => setBalanceUsd(e.target.value)}
                    className="w-full rounded-xl border border-gray-2020 bg-white py-2 px-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-850 dark:bg-zinc-950 dark:text-white font-mono"
                  />
                </div>
              </div>

              <div>
                <label className={`block text-xs font-semibold text-gray-500 dark:text-zinc-400 mb-1 ${isAr ? 'text-right' : 'text-left'}`}>
                  {isAr ? 'الاسم المحاسبي (بالعربية)' : 'Corporate Name (Arabic)'}
                </label>
                <input
                  type="text"
                  required
                  placeholder="مثال: شركة بيروت للتجارة والاستيراد"
                  value={nameAr}
                  onChange={(e) => setNameAr(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-white py-2 px-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-850 dark:bg-zinc-950 dark:text-white"
                  dir={isAr ? 'rtl' : 'ltr'}
                />
              </div>

              <div>
                <label className={`block text-xs font-semibold text-gray-500 dark:text-zinc-400 mb-1 ${isAr ? 'text-right' : 'text-left'}`}>
                  {isAr ? 'الاسم المحاسبي (بالإنجليزي)' : 'Corporate Name (English)'}
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Beirut Imports S.A.L."
                  value={nameEn}
                  onChange={(e) => setNameEn(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-white py-2 px-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-850 dark:bg-zinc-950 dark:text-white"
                  dir="ltr"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`block text-xs font-semibold text-gray-500 dark:text-zinc-400 mb-1 ${isAr ? 'text-right' : 'text-left'}`}>
                    {isAr ? 'رقم الهاتف وقنوات التوصيل' : 'Phone Connection'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. +961 1 556 211"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl border border-gray-2020 bg-white py-2 px-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-850 dark:bg-zinc-950 dark:text-white font-mono"
                  />
                </div>

                <div>
                  <label className={`block text-xs font-semibold text-gray-500 dark:text-zinc-400 mb-1 ${isAr ? 'text-right' : 'text-left'}`}>
                    {isAr ? 'البريد الإلكتروني للفواتير' : 'Billing Email Address'}
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. billing@partner.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-gray-2020 bg-white py-2 px-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-850 dark:bg-zinc-950 dark:text-white font-mono"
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
                  {isAr ? 'إدراج وحفظ الجهة' : 'Authorize & Synchronize'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
