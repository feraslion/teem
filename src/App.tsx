import { useState, useEffect } from 'react';
import { Language, Theme, Product, Invoice, Partner, EmployeeSalary, Transaction, AppNotification, CalendarEvent } from './types';
import { 
  initialProducts, 
  initialInvoices, 
  initialPartners, 
  initialSalaries, 
  initialTransactions, 
  initialNotifications, 
  initialEvents 
} from './mockData';

import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { InvoicesView } from './components/InvoicesView';
import { InventoryView } from './components/InventoryView';
import { ReportsView } from './components/ReportsView';
import { PartnersView } from './components/PartnersView';
import { PayrollView } from './components/PayrollView';
import { ToolsCalendarView } from './components/ToolsCalendarView';
import { SettingsView } from './components/SettingsView';
import { NotificationsView } from './components/NotificationsView';
import { LoginView } from './components/LoginView';

export default function App() {
  // Global App States
  const [language, setLanguage] = useState<Language>('ar');
  const [theme, setTheme] = useState<Theme>('light');
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [exchangeRate, setExchangeRate] = useState<number>(89500); // Standard Lebanese market rate
  const [offlineMode, setOfflineMode] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<{ nameAr: string; nameEn: string; roleAr: string; roleEn: string } | null>(null);

  // Business States (Loaded from LocalStorage or Default initializers)
  const [products, setProducts] = useState<Product[]>(() => {
    const item = localStorage.getItem('cl_products');
    return item ? JSON.parse(item) : initialProducts;
  });

  const [invoices, setInvoices] = useState<Invoice[]>(() => {
    const item = localStorage.getItem('cl_invoices');
    return item ? JSON.parse(item) : initialInvoices;
  });

  const [partners, setPartners] = useState<Partner[]>(() => {
    const item = localStorage.getItem('cl_partners');
    return item ? JSON.parse(item) : initialPartners;
  });

  const [salaries, setSalaries] = useState<EmployeeSalary[]>(() => {
    const item = localStorage.getItem('cl_salaries');
    return item ? JSON.parse(item) : initialSalaries;
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const item = localStorage.getItem('cl_transactions');
    return item ? JSON.parse(item) : initialTransactions;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const item = localStorage.getItem('cl_notifications');
    return item ? JSON.parse(item) : initialNotifications;
  });

  const [events, setEvents] = useState<CalendarEvent[]>(() => {
    const item = localStorage.getItem('cl_events');
    return item ? JSON.parse(item) : initialEvents;
  });

  // Automatically sync state to LocalStorage upon change
  useEffect(() => {
    localStorage.setItem('cl_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('cl_invoices', JSON.stringify(invoices));
  }, [invoices]);

  useEffect(() => {
    localStorage.setItem('cl_partners', JSON.stringify(partners));
  }, [partners]);

  useEffect(() => {
    localStorage.setItem('cl_salaries', JSON.stringify(salaries));
  }, [salaries]);

  useEffect(() => {
    localStorage.setItem('cl_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('cl_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('cl_events', JSON.stringify(events));
  }, [events]);

  // Synchronise Theme class on HTML block for Dark mode styles
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Try auto recovering credentials if saved in session
  useEffect(() => {
    const stored = sessionStorage.getItem('cl_user');
    if (stored) {
      setCurrentUser(JSON.parse(stored));
    }
  }, []);

  const handleLoginSuccess = (user: { nameAr: string; nameEn: string; roleAr: string; roleEn: string }) => {
    setCurrentUser(user);
    sessionStorage.setItem('cl_user', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    sessionStorage.removeItem('cl_user');
    setCurrentTab('home');
  };

  // DATA HANDLERS - PRODUCTS INVENTORY
  const handleAddProduct = (newProd: Omit<Product, 'id' | 'lastUpdated'>) => {
    const prod: Product = {
      ...newProd,
      id: 'p_' + Math.random().toString(36).substring(2, 9),
      lastUpdated: new Date().toISOString().split('T')[0]
    };
    setProducts([prod, ...products]);

    // Create a notification for newly registered stock types
    const infoNotif: AppNotification = {
      id: 'n_' + Math.random().toString(36).substring(2, 9),
      titleAr: 'تم تسجيل صنف مخزون جديد',
      titleEn: 'New stock product cataloged',
      bodyAr: `تم إدراج الصنف المستودعي "${prod.nameAr}" برمز باركود ${prod.sku} وسعر مبيع $${prod.priceUsd}.`,
      bodyEn: `Product "${prod.nameEn}" successfully cataloged with SKU barcode ${prod.sku} at $${prod.priceUsd} unit price.`,
      time: new Date().toISOString().replace('T', ' ').substring(0, 16),
      type: 'inventory',
      priority: 'info',
      read: false
    };
    setNotifications([infoNotif, ...notifications]);
  };

  const handleUpdateStock = (id: string, delta: number) => {
    setProducts(products.map(p => {
      if (p.id === id) {
        const nextQty = Math.max(0, p.stock + delta);
        
        // Critical alerts triggering when stock is low
        if (nextQty <= p.minStock && p.stock > p.minStock) {
          const alertNotif: AppNotification = {
            id: 'n_a_' + Math.random().toString(36).substring(2, 9),
            titleAr: 'تنبيه نقص مخزون حاد',
            titleEn: 'Critical Safety Stock Warning',
            bodyAr: `الصنف المستودعي "${p.nameAr}" تجاوز الحد الأدنى المقنن (الكمية المتبقية: ${nextQty} حبات).`,
            bodyEn: `Warehouse SKU "${p.nameEn}" crossed its safety safety threshold (${nextQty} items left).`,
            time: new Date().toISOString().replace('T', ' ').substring(0, 16),
            type: 'inventory',
            priority: 'critical',
            read: false
          };
          setNotifications(prev => [alertNotif, ...prev]);
        }
        return { ...p, stock: nextQty, lastUpdated: new Date().toISOString().split('T')[0] };
      }
      return p;
    }));
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
  };


  // DATA HANDLERS - INVOICES
  const handleAddInvoice = (newInv: Omit<Invoice, 'id' | 'invoiceNo'>) => {
    const nextNum = invoices.length + 1;
    const inv: Invoice = {
      ...newInv,
      id: 'i_' + Math.random().toString(36).substring(2, 9),
      invoiceNo: `INV-2026-${nextNum.toString().padStart(3, '0')}`
    };
    setInvoices([inv, ...invoices]);

    // Track outstanding balance on customer partners list if invoices are pending
    setPartners(partners.map(p => {
      if (p.nameAr === inv.clientName || p.nameEn === inv.clientName || inv.clientName.includes(p.nameAr)) {
        return { ...p, balanceUsd: p.balanceUsd + inv.amountUsd };
      }
      return p;
    }));

    // Trigger notification
    const billNotif: AppNotification = {
      id: 'n_i_' + Math.random().toString(36).substring(2, 9),
      titleAr: 'تم إصدار فاتورة عميل جديدة',
      titleEn: 'New customer invoice authorized',
      bodyAr: `تم إصدار الفاتورة الضريبية رقم ${inv.invoiceNo} لصالح جهة "${inv.clientName}" بقيمة $${inv.amountUsd}.`,
      bodyEn: `Invoice ${inv.invoiceNo} issued for client "${inv.clientName}" at $${inv.amountUsd}.`,
      time: new Date().toISOString().replace('T', ' ').substring(0, 16),
      type: 'invoice',
      priority: 'info',
      read: false
    };
    setNotifications([billNotif, ...notifications]);
  };

  const handleUpdateInvoiceStatus = (id: string, status: 'paid' | 'pending' | 'late') => {
    setInvoices(invoices.map(inv => {
      if (inv.id === id) {
        // If status changed to Paid, let's create a receipt transaction automatically in list!
        if (status === 'paid' && inv.status !== 'paid') {
          const rx: Transaction = {
            id: 't_g_' + Math.random().toString(36).substring(2, 9),
            type: 'receipt',
            descriptionAr: `تحصيل قيمة الفاتورة الضريبية ${inv.invoiceNo}`,
            descriptionEn: `Settlement balance collection for invoice ${inv.invoiceNo}`,
            amountUsd: inv.amountUsd,
            date: new Date().toISOString().replace('T', ' ').substring(0, 16),
            account: 'Bank Audi / بنك عودة'
          };
          setTransactions(prev => [rx, ...prev]);

          // Subtract from customer partner outstanding balances
          setPartners(partners.map(p => {
            if (p.nameAr === inv.clientName || p.nameEn === inv.clientName || inv.clientName.includes(p.nameAr)) {
              return { ...p, balanceUsd: Math.max(0, p.balanceUsd - inv.amountUsd) };
            }
            return p;
          }));
        }
        return { ...inv, status };
      }
      return inv;
    }));
  };

  const handleDeleteInvoice = (id: string) => {
    setInvoices(invoices.filter(i => i.id !== id));
  };


  // DATA HANDLERS - PARTNERS
  const handleAddPartner = (newPartner: Omit<Partner, 'id'>) => {
    const partner: Partner = {
      ...newPartner,
      id: 'pt_' + Math.random().toString(36).substring(2, 9)
    };
    setPartners([partner, ...partners]);
  };

  const handleDeletePartner = (id: string) => {
    setPartners(partners.filter(p => p.id !== id));
  };


  // DATA HANDLERS - ACCOUNTING TRANSACTIONS MANUAL
  const handleAddTransaction = (newTx: Omit<Transaction, 'id' | 'date'>) => {
    const tx: Transaction = {
      ...newTx,
      id: 'tx_m_' + Math.random().toString(36).substring(2, 9),
      date: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    setTransactions([tx, ...transactions]);

    // Create small notification feed
    const txNotif: AppNotification = {
      id: 'n_t_' + Math.random().toString(36).substring(2, 9),
      titleAr: 'سند مالي مدخل يدوياً',
      titleEn: 'Journal transaction recorded',
      bodyAr: `تم تدوين قيد "${tx.descriptionAr}" بقيمة $${tx.amountUsd} وتوجيهه لصالح ${tx.account}.`,
      bodyEn: `Recorded transaction "${tx.descriptionEn}" of $${tx.amountUsd} targeted to ${tx.account}.`,
      time: new Date().toISOString().replace('T', ' ').substring(0, 16),
      type: 'security',
      priority: 'info',
      read: false
    };
    setNotifications([txNotif, ...notifications]);
  };


  // DATA HANDLERS - STAFF SALARIES PAYROLL
  const handleAddEmployee = (newEmp: Omit<EmployeeSalary, 'id' | 'netSalaryUsd'>) => {
    const netSalaryUsd = newEmp.baseSalaryUsd + (newEmp.allowancesUsd || 0) - (newEmp.deductionsUsd || 0);
    const emp: EmployeeSalary = {
      ...newEmp,
      id: 'e_' + Math.random().toString(36).substring(2, 9),
      netSalaryUsd
    };
    setSalaries([emp, ...salaries]);
  };

  const handleDisburseSingleSalary = (id: string) => {
    setSalaries(salaries.map(s => {
      if (s.id === id && s.status === 'pending') {
        // Automatically save as transactional debit/payment
        const px: Transaction = {
          id: 't_d_' + Math.random().toString(36).substring(2, 9),
          type: 'payment',
          descriptionAr: `صرف الراتب الشهري للملاك: ${s.nameAr}`,
          descriptionEn: `Salary monthly transfer for employee: ${s.nameEn}`,
          amountUsd: s.netSalaryUsd,
          date: new Date().toISOString().replace('T', ' ').substring(0, 16),
          account: 'Bank Audi / بنك عودة'
        };
        setTransactions(prev => [px, ...prev]);

        return { ...s, status: 'paid', lastPaymentDate: new Date().toISOString().split('T')[0] };
      }
      return s;
    }));

    // Trigger Notification
    const payrollNotif: AppNotification = {
      id: 'n_p_' + Math.random().toString(36).substring(2, 9),
      titleAr: 'تحويل وتوزيع مالي للرواتب',
      titleEn: 'Employee payroll wire authorized',
      bodyAr: 'تم تسيير حوالة مالية مصرفية بنجاح لسداد المستحقات المتبقية للكادر الوظيفي.',
      bodyEn: 'Bank transfer finalized for outstanding monthly personnel salary disbursements.',
      time: new Date().toISOString().replace('T', ' ').substring(0, 16),
      type: 'payroll',
      priority: 'info',
      read: false
    };
    setNotifications([payrollNotif, ...notifications]);
  };

  const handleDisburseAllSalaries = () => {
    salaries.forEach(s => {
      if (s.status === 'pending') {
        handleDisburseSingleSalary(s.id);
      }
    });
  };

  const handleDeleteEmployee = (id: string) => {
    setSalaries(salaries.filter(s => s.id !== id));
  };


  // DATA HANDLERS - NOTIFICATIONS CONTROLLER
  const handleMarkNotifRead = (id: string) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const handleMarkAllNotifsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const handleDeleteNotif = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };


  // SETTINGS - Restore Defaults Helper
  const handleRestoreDefaults = () => {
    setProducts(initialProducts);
    setInvoices(initialInvoices);
    setPartners(initialPartners);
    setSalaries(initialSalaries);
    setTransactions(initialTransactions);
    setNotifications(initialNotifications);
    setEvents(initialEvents);
  };

  const unreadNotifsCount = notifications.filter(n => !n.read).length;

  // Unauthenticated login visual guard
  if (!currentUser) {
    return (
      <LoginView 
        language={language}
        setLanguage={setLanguage}
        onLoginSuccess={handleLoginSuccess}
      />
    );
  }

  return (
    <div className={`min-h-screen w-full bg-slate-50 dark:bg-zinc-950 font-sans flex flex-col md:flex-row text-slate-800 dark:text-zinc-200 transition-colors duration-200`}>
      
      {/* 2-Column Dashboard layout segment */}
      <Sidebar 
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        language={language}
        onLogout={handleLogout}
        currentUser={currentUser}
        unreadNotifsCount={unreadNotifsCount}
      />

      {/* Main Workspace Frame */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto" id="main-content-scrollable">
        <Header 
          language={language}
          setLanguage={setLanguage}
          theme={theme}
          setTheme={setTheme}
          exchangeRate={exchangeRate}
          unreadCount={unreadNotifsCount}
          offlineMode={offlineMode}
          currentUser={currentUser}
          onLogout={handleLogout}
          setCurrentTab={setCurrentTab}
        />

        <main className="p-6 md:p-8 flex-1">
          {currentTab === 'home' && (
            <DashboardView 
              language={language}
              transactions={transactions}
              onAddTransaction={handleAddTransaction}
              partners={partners}
              invoices={invoices}
              exchangeRate={exchangeRate}
              setCurrentTab={setCurrentTab}
            />
          )}

          {currentTab === 'invoices' && (
            <InvoicesView 
              language={language}
              invoices={invoices}
              onAddInvoice={handleAddInvoice}
              onUpdateInvoiceStatus={handleUpdateInvoiceStatus}
              onDeleteInvoice={handleDeleteInvoice}
              exchangeRate={exchangeRate}
            />
          )}

          {currentTab === 'inventory' && (
            <InventoryView 
              language={language}
              products={products}
              onAddProduct={handleAddProduct}
              onUpdateStock={handleUpdateStock}
              onDeleteProduct={handleDeleteProduct}
              exchangeRate={exchangeRate}
            />
          )}

          {currentTab === 'reports' && (
            <ReportsView 
              language={language}
              invoices={invoices}
              partners={partners}
              exchangeRate={exchangeRate}
            />
          )}

          {currentTab === 'partners' && (
            <PartnersView 
              language={language}
              partners={partners}
              onAddPartner={handleAddPartner}
              onDeletePartner={handleDeletePartner}
              exchangeRate={exchangeRate}
            />
          )}

          {currentTab === 'payroll' && (
            <PayrollView 
              language={language}
              salaries={salaries}
              onAddEmployee={handleAddEmployee}
              onDisburseAllPending={handleDisburseAllSalaries}
              onDisburseSingle={handleDisburseSingleSalary}
              onDeleteEmployee={handleDeleteEmployee}
              exchangeRate={exchangeRate}
            />
          )}

          {currentTab === 'tools' && (
            <ToolsCalendarView 
              language={language}
              events={events}
              exchangeRate={exchangeRate}
            />
          )}

          {currentTab === 'notifications' && (
            <NotificationsView 
              language={language}
              notifications={notifications}
              onMarkRead={handleMarkNotifRead}
              onMarkAllRead={handleMarkAllNotifsRead}
              onDeleteNotif={handleDeleteNotif}
            />
          )}

          {currentTab === 'settings' && (
            <SettingsView 
              language={language}
              setLanguage={setLanguage}
              theme={theme}
              setTheme={setTheme}
              exchangeRate={exchangeRate}
              setExchangeRate={setExchangeRate}
              offlineMode={offlineMode}
              setOfflineMode={setOfflineMode}
              onRestoreDefaults={handleRestoreDefaults}
            />
          )}
        </main>
      </div>

    </div>
  );
}
