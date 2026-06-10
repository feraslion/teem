import React, { useState } from 'react';
import { Language, Product } from '../types';
import { 
  Package, 
  Search, 
  Plus, 
  ChevronRight, 
  AlertTriangle, 
  ArrowUpDown, 
  PlusCircle, 
  MinusCircle, 
  Trash2, 
  X,
  FileCheck
} from 'lucide-react';

interface InventoryViewProps {
  language: Language;
  products: Product[];
  onAddProduct: (prod: Omit<Product, 'id' | 'lastUpdated'>) => void;
  onUpdateStock: (id: string, delta: number) => void;
  onDeleteProduct: (id: string) => void;
  exchangeRate: number;
}

export const InventoryView: React.FC<InventoryViewProps> = ({
  language,
  products,
  onAddProduct,
  onUpdateStock,
  onDeleteProduct,
  exchangeRate,
}) => {
  const isAr = language === 'ar';

  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  // Form states
  const [sku, setSku] = useState('');
  const [nameAr, setNameAr] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [category, setCategory] = useState('Hardware / أجهزة');
  const [priceUsd, setPriceUsd] = useState('');
  const [stock, setStock] = useState('');
  const [minStock, setMinStock] = useState('');
  const [unit, setUnit] = useState('Unit / حبة');

  // Filter products
  const filteredProducts = products.filter(p => {
    return p.nameAr.toLowerCase().includes(search.toLowerCase()) || 
           p.nameEn.toLowerCase().includes(search.toLowerCase()) || 
           p.sku.toLowerCase().includes(search.toLowerCase()) ||
           p.category.toLowerCase().includes(search.toLowerCase());
  });

  // KPI calculations
  const totalProductsCount = products.length;
  const lowStockCount = products.filter(p => p.stock <= p.minStock).length;
  const totalValUsd = products.reduce((sum, p) => sum + (p.priceUsd * p.stock), 0);
  const totalValLbp = totalValUsd * exchangeRate;

  const handleAddProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sku || !nameAr || !nameEn || !priceUsd || !stock) return;

    onAddProduct({
      sku,
      nameAr,
      nameEn,
      category,
      priceUsd: Number(priceUsd),
      stock: Number(stock),
      minStock: minStock ? Number(minStock) : 5,
      unit
    });

    // Reset Form
    setSku('');
    setNameAr('');
    setNameEn('');
    setPriceUsd('');
    setStock('');
    setMinStock('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 animate-fade-in" id="inventory-view">
      
      {/* Page Header */}
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-150 pb-5 dark:border-zinc-800 ${isAr ? 'sm:flex-row-reverse text-right' : 'text-left'}`}>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-zinc-100 flex items-center gap-2">
            <Package className="h-5.5 w-5.5 text-indigo-600 dark:text-indigo-400" />
            <span>{isAr ? 'إدارة المستودع وسجلات السلع' : 'Warehouse Inventory Ledger'}</span>
          </h2>
          <p className="text-xs text-gray-500 dark:text-zinc-400 mt-0.5">
            {isAr 
              ? 'متابعة كمية السلع المتوفرة، تحديد سقف تنبيهات نقص المخزون، وحساب إجمالي قيمة الأصول المتوفرة.' 
              : 'Add stock types, configure safety bounds, and track general warehouse asset valuations.'}
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className={`px-4.5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-550 text-white text-xs font-bold transition flex items-center gap-2 shadow-lg shadow-indigo-600/15 ${isAr ? 'flex-row-reverse' : ''}`}
        >
          <Plus className="h-4.5 w-4.5" />
          <span>{isAr ? 'إضافة سلعة جديدة' : 'Add New Product'}</span>
        </button>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-4 bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 rounded-xl">
          <p className={`text-[11px] font-semibold text-gray-400 dark:text-zinc-500 ${isAr ? 'text-right' : ''}`}>
            {isAr ? 'إجمالي الأصناف بالمستودع' : 'Registered Stock Items'}
          </p>
          <h3 className={`text-xl font-bold font-mono tracking-tight text-gray-900 dark:text-zinc-100 mt-2 ${isAr ? 'text-right' : ''}`}>
            {totalProductsCount} {isAr ? 'صنفاً' : 'SKUs'}
          </h3>
          <p className={`text-[10px] text-gray-400 mt-1 ${isAr ? 'text-right' : ''}`}>
            {isAr ? 'أصول إلكترونية ومكتبية مدمجة' : 'Hardware & furniture tags linked'}
          </p>
        </div>

        <div className="p-4 bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 rounded-xl">
          <div className="flex items-center justify-between">
            {lowStockCount > 0 && <span className="h-2 w-2 rounded-full bg-rose-500 animate-pulse"></span>}
            <p className={`text-[11px] font-semibold text-gray-400 dark:text-zinc-500 ${isAr ? 'text-right' : ''}`}>
              {isAr ? 'تنبيهات نقص المخزون' : 'Safety Minimum Alarms'}
            </p>
          </div>
          <h3 className={`text-xl font-bold font-mono tracking-tight text-rose-600 dark:text-rose-450 mt-2 ${isAr ? 'text-right' : ''}`}>
            {lowStockCount} {isAr ? 'إنذارات شحيحة' : 'Alarms Active'}
          </h3>
          <p className={`text-[10px] text-gray-400 mt-1 ${isAr ? 'text-right' : ''}`}>
            {isAr ? 'تجاوزت الحد الأدنى المسموح به' : 'Require quick purchasing'}
          </p>
        </div>

        <div className="p-4 bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 rounded-xl">
          <p className={`text-[11px] font-semibold text-gray-400 dark:text-zinc-500 ${isAr ? 'text-right' : ''}`}>
            {isAr ? 'القيمة التقديرية للأصول' : 'Pure Valuation (USD)'}
          </p>
          <h3 className={`text-xl font-bold font-mono tracking-tight text-gray-900 dark:text-zinc-100 mt-2 ${isAr ? 'text-right' : ''}`}>
            ${totalValUsd.toLocaleString()}
          </h3>
          <p className={`text-[10px] text-indigo-600 dark:text-indigo-400 font-bold mt-1 ${isAr ? 'text-right' : ''}`}>
            {isAr ? 'مخزون نشط ومأمن بالكامل' : 'Assets fully insured'}
          </p>
        </div>

        <div className="p-4 bg-gradient-to-tr from-indigo-50 to-indigo-100 dark:from-indigo-950/20 dark:to-indigo-950/40 border border-indigo-200/40 rounded-xl">
          <p className={`text-[11px] font-semibold text-indigo-800 dark:text-indigo-400 ${isAr ? 'text-right' : ''}`}>
            {isAr ? 'القيمة التقديرية بالليرة اللبنانية' : 'Liras Valuation (LBP)'}
          </p>
          <h3 className={`text-lg font-extrabold font-mono tracking-tight text-indigo-900 dark:text-zinc-100 mt-2 ${isAr ? 'text-right' : ''}`}>
            {totalValLbp.toLocaleString()} ل.ل.
          </h3>
          <p className={`text-[10px] text-indigo-700 mt-1 dark:text-indigo-300 ${isAr ? 'text-right' : ''}`}>
            {isAr ? 'على سعر صرف السوق المحدد' : 'Valued under exchange index'}
          </p>
        </div>

      </div>

      {/* Product search & Filter header */}
      <div className={`p-4 bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 rounded-xl flex items-center shadow-2xs`}>
        <div className="relative w-full">
          <span className="absolute left-3 top-2.5 text-gray-400">
            <Search className="h-4 w-4" />
          </span>
          <input
            type="text"
            placeholder={isAr ? 'البحث بالصنف، الاسم العربي، كود SKU، الفئة...' : 'Search by name, SKU barcode, or category...'}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-white py-2 pl-9 pr-4 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-80s0 dark:bg-zinc-950 dark:text-white"
            dir={isAr ? 'rtl' : 'ltr'}
          />
        </div>
      </div>

      {/* Stock Table List */}
      <div className="bg-white border border-gray-100 dark:bg-zinc-900 dark:border-zinc-850 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] border-collapse">
            <thead>
              <tr className={`border-b border-gray-100 dark:border-zinc-850 text-[11px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest bg-gray-50/55 dark:bg-zinc-950/20 ${isAr ? 'text-right' : 'text-left'}`}>
                <th className="py-4 px-6">{isAr ? 'الباركود SKU' : 'SKU / Barcode'}</th>
                <th className="py-4 px-4">{isAr ? 'اسم الصنف' : 'Item Label'}</th>
                <th className="py-4 px-4">{isAr ? 'الفئة المحددة' : 'Classification'}</th>
                <th className="py-4 px-4">{isAr ? 'سعر الوحدة ($)' : 'Unit Price ($)'}</th>
                <th className="py-4 px-4 text-center">{isAr ? 'الكمية الحالية' : 'Current Quantity'}</th>
                <th className="py-4 px-4">{isAr ? 'الحالة والحد الأدنى' : 'Status Alert'}</th>
                <th className="py-4 px-6 text-center">{isAr ? 'إجراءات وتحكم سريع' : 'Admin Controls'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-zinc-850/60 text-xs">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-gray-450 dark:text-zinc-500 font-medium">
                    {isAr ? 'لا يوجد عناصر متوفرة مستودعياً تطابق معيار البحث.' : 'No catalog items found matching filters.'}
                  </td>
                </tr>
              ) : (
                filteredProducts.map((p) => {
                  const isLow = p.stock <= p.minStock;
                  return (
                    <tr key={p.id} className="hover:bg-gray-50/50 dark:hover:bg-zinc-850/10 transition">
                      
                      {/* SKU */}
                      <td className="py-4 px-6 font-mono font-bold text-gray-500 dark:text-zinc-400">
                        {p.sku}
                      </td>

                      {/* Name */}
                      <td className="py-4 px-4 font-bold text-gray-900 dark:text-zinc-100">
                        {isAr ? p.nameAr : p.nameEn}
                        <p className="text-[10px] text-gray-400 font-medium font-sans mt-0.5">
                          {isAr ? p.nameEn : p.nameAr}
                        </p>
                      </td>

                      {/* Category */}
                      <td className="py-4 px-4 text-gray-500 dark:text-zinc-400 font-semibold font-sans">
                        {p.category}
                      </td>

                      {/* Unit Price */}
                      <td className="py-4 px-4 font-mono font-bold text-zinc-800 dark:text-zinc-200">
                        ${p.priceUsd.toLocaleString()}
                      </td>

                      {/* Stock with Interactive adjustments! */}
                      <td className="py-4 px-4">
                        <div className="flex items-center justify-center gap-2.5">
                          <button
                            onClick={() => onUpdateStock(p.id, -1)}
                            className="text-gray-400 hover:text-rose-500 active:scale-90 transition p-0.5"
                            title={isAr ? 'خصم ١ من المخزون' : 'Decrement stock by 1'}
                          >
                            <MinusCircle className="h-4.5 w-4.5" />
                          </button>
                          
                          <span className={`w-8 text-center font-bold font-mono text-sm ${isLow ? 'text-rose-500' : 'text-zinc-900 dark:text-white'}`}>
                            {p.stock}
                          </span>

                          <button
                            onClick={() => onUpdateStock(p.id, 1)}
                            className="text-gray-400 hover:text-indigo-600 active:scale-90 transition p-0.5"
                            title={isAr ? 'إضافة ١ للمخزون' : 'Increment stock by 1'}
                          >
                            <PlusCircle className="h-4.5 w-4.5" />
                          </button>
                        </div>
                        <p className="text-[9px] text-gray-400 text-center mt-1 font-mono uppercase tracking-wider">{p.unit}</p>
                      </td>

                      {/* Safety status alarm indicator */}
                      <td className="py-4 px-4">
                        {isLow ? (
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-950/40 dark:text-rose-450 dark:border-rose-900/30 animate-pulse">
                            <AlertTriangle className="h-3 w-3" />
                            <span>{isAr ? 'مخزون حرج!' : 'Low Stock!'}</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 dark:bg-indigo-950/20 dark:text-indigo-400 dark:border-indigo-900/30">
                            <FileCheck className="h-3 w-3" />
                            <span>{isAr ? 'كافي ومؤمن' : 'Secured'}</span>
                          </span>
                        )}
                        <p className="text-[10px] text-gray-400 mt-1 font-mono">
                          {isAr ? `حد الأمان: ${p.minStock}` : `Safety limit: ${p.minStock}`}
                        </p>
                      </td>

                      {/* Delete */}
                      <td className="py-4 px-6 text-center">
                        <button
                          onClick={() => onDeleteProduct(p.id)}
                          className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 hover:text-rose-700 dark:hover:bg-rose-950/20 dark:text-rose-400 transition"
                          title={isAr ? 'حذف من المستودع نهائياً' : 'Delete stock item'}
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

      {/* NEW STOCK ITEM MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 animate-fade-in backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl border border-gray-150 dark:bg-zinc-900 dark:border-zinc-800">
            <div className={`flex items-center justify-between border-b border-gray-100 pb-3 mb-4 dark:border-zinc-8050 ${isAr ? 'flex-row-reverse' : ''}`}>
              <h3 className="text-sm font-bold text-gray-900 dark:text-zinc-100">
                {isAr ? 'إدراج صنف جديد في سجل المستودع الأمني' : 'Add New Inventory SKU'}
              </h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 dark:hover:bg-zinc-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleAddProductSubmit} className="space-y-4">
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={`block text-xs font-semibold text-gray-500 dark:text-zinc-400 mb-1 ${isAr ? 'text-right' : 'text-left'}`}>
                    {isAr ? 'الباركود الكود SKU' : 'SKU / Barcode'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. SKU-ASD-99"
                    value={sku}
                    onChange={(e) => setSku(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white py-2 px-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-850 dark:bg-zinc-950 dark:text-white"
                  />
                </div>

                <div>
                  <label className={`block text-xs font-semibold text-gray-500 dark:text-zinc-400 mb-1 ${isAr ? 'text-right' : 'text-left'}`}>
                    {isAr ? 'الفئة والتصنيف' : 'Catalog Category'}
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white py-2 px-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-850 dark:bg-zinc-950 dark:text-white"
                  >
                    <option value="Hardware / أجهزة">Hardware / أجهزة</option>
                    <option value="Furniture / أثاث">Furniture / أثاث</option>
                    <option value="Accessories / ملحقات">Accessories / ملحقات</option>
                    <option value="Office / مكتبي">Office / مكتبي</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={`block text-xs font-semibold text-gray-500 dark:text-zinc-400 mb-1 ${isAr ? 'text-right' : 'text-left'}`}>
                  {isAr ? 'الاسم (بالعربية)' : 'Item Name (Arabic)'}
                </label>
                <input
                  type="text"
                  required
                  placeholder="مثال: شاشة فيليبس بدقة 4K"
                  value={nameAr}
                  onChange={(e) => setNameAr(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-white py-2 px-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-850 dark:bg-zinc-950 dark:text-white"
                  dir={isAr ? 'rtl' : 'ltr'}
                />
              </div>

              <div>
                <label className={`block text-xs font-semibold text-gray-500 dark:text-zinc-400 mb-1 ${isAr ? 'text-right' : 'text-left'}`}>
                  {isAr ? 'الاسم (بالإنجليزي)' : 'Item Name (English)'}
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Philips 4K Curved Display"
                  value={nameEn}
                  onChange={(e) => setNameEn(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-white py-2 px-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-850 dark:bg-zinc-950 dark:text-white"
                  dir="ltr"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                
                <div>
                  <label className={`block text-xs font-semibold text-gray-500 dark:text-zinc-400 mb-1 ${isAr ? 'text-right' : 'text-left'}`}>
                    {isAr ? 'السعر ($ USD)' : 'Price ($ USD)'}
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    placeholder="e.g. 299"
                    value={priceUsd}
                    onChange={(e) => setPriceUsd(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white py-2 px-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-850 dark:bg-zinc-950 dark:text-white font-mono"
                  />
                </div>

                <div>
                  <label className={`block text-xs font-semibold text-gray-500 dark:text-zinc-400 mb-1 ${isAr ? 'text-right' : 'text-left'}`}>
                    {isAr ? 'الكمية البدئية' : 'Initial Stock'}
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    placeholder="e.g. 50"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white py-2 px-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-850 dark:bg-zinc-950 dark:text-white font-mono"
                  />
                </div>

                <div>
                  <label className={`block text-xs font-semibold text-gray-500 dark:text-zinc-400 mb-1 ${isAr ? 'text-right' : 'text-left'}`}>
                    {isAr ? 'حد الأمان' : 'Min Alarm'}
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 5"
                    value={minStock}
                    onChange={(e) => setMinStock(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-white py-2 px-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-850 dark:bg-zinc-950 dark:text-white font-mono"
                  />
                </div>

              </div>
              
              <div>
                <label className={`block text-xs font-semibold text-gray-500 dark:text-zinc-400 mb-1 ${isAr ? 'text-right' : 'text-left'}`}>
                  {isAr ? 'وحدة القياس والمستودع' : 'Stock Unit Class'}
                </label>
                <select
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-white py-2 px-3 text-xs outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 dark:border-zinc-850 dark:bg-zinc-950 dark:text-white"
                >
                  <option value="Unit / حبة">Unit / حبة</option>
                  <option value="Pack / طرد">Pack / طرد</option>
                  <option value="Box / صندوق">Box / صندوق</option>
                </select>
              </div>

              <div className={`pt-4 border-t border-gray-100 dark:border-zinc-8050 flex justify-end gap-2`}>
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
                  {isAr ? 'حفظ الصنف وتغذيته' : 'Save & Restock'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
