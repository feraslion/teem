import { Product, Invoice, Partner, EmployeeSalary, Transaction, AppNotification, CalendarEvent } from './types';

export const initialProducts: Product[] = [
  {
    id: 'p1',
    sku: 'SKU-ASD-27',
    nameAr: 'شاشة آبل ستوديو - ٢٧ بوصة',
    nameEn: 'Apple Studio Display - 27"',
    category: 'Hardware / أجهزة',
    priceUsd: 1599,
    stock: 12,
    minStock: 5,
    unit: 'Unit / حبة',
    lastUpdated: '2026-06-08'
  },
  {
    id: 'p2',
    sku: 'SKU-MBP-16',
    nameAr: 'ماك بوك برو ١٦ بوصة - M3 Max',
    nameEn: 'MacBook Pro 16" - M3 Max',
    category: 'Hardware / أجهزة',
    priceUsd: 3499,
    stock: 4,
    minStock: 3,
    unit: 'Unit / حبة',
    lastUpdated: '2026-06-09'
  },
  {
    id: 'p3',
    sku: 'SKU-HM-AER',
    nameAr: 'كرسي هيرمان ميلر آيرون',
    nameEn: 'Herman Miller Aeron Chair',
    category: 'Furniture / أثاث',
    priceUsd: 1250,
    stock: 2,
    minStock: 4, // low stock flag triggered!
    unit: 'Unit / حبة',
    lastUpdated: '2026-06-05'
  },
  {
    id: 'p4',
    sku: 'SKU-IPP-13',
    nameAr: 'آيباد برو ١٣ بوصة - M4',
    nameEn: 'iPad Pro 13" - M4',
    category: 'Hardware / أجهزة',
    priceUsd: 1199,
    stock: 15,
    minStock: 5,
    unit: 'Unit / حبة',
    lastUpdated: '2026-06-09'
  },
  {
    id: 'p5',
    sku: 'SKU-MXM-3S',
    nameAr: 'فأرة لوجيتك MX Master 3S',
    nameEn: 'Logitech MX Master 3S',
    category: 'Accessories / ملحقات',
    priceUsd: 99,
    stock: 45,
    minStock: 10,
    unit: 'Unit / حبة',
    lastUpdated: '2026-06-07'
  }
];

export const initialInvoices: Invoice[] = [
  {
    id: 'i1',
    invoiceNo: 'INV-2026-001',
    clientName: 'شركة المدى للحلول التقنية (Al-Mada Tech)',
    date: '2026-06-01',
    dueDate: '2026-06-15',
    amountUsd: 6800,
    status: 'paid',
    itemsCount: 4,
    notes: 'بضائع شحن للمقر الرئيسي'
  },
  {
    id: 'i2',
    invoiceNo: 'INV-2026-002',
    clientName: 'مؤسسة بيروت اللوجستية (Beirut Logistics)',
    date: '2026-06-03',
    dueDate: '2026-06-17',
    amountUsd: 3200,
    status: 'pending',
    itemsCount: 2,
    notes: 'خدمات التوصيل السريع للمخازن'
  },
  {
    id: 'i3',
    invoiceNo: 'INV-2026-003',
    clientName: 'الشركة اللبنانية الموحدة للتجارة S.A.L.',
    date: '2026-05-18',
    dueDate: '2026-06-02',
    amountUsd: 12500,
    status: 'late',
    itemsCount: 8,
    notes: 'تأخير الدفعة الدورية بحاجة للمتابعة'
  },
  {
    id: 'i4',
    invoiceNo: 'INV-2026-004',
    clientName: 'حلول دلتا البرمجية (Delta Trading)',
    date: '2026-06-06',
    dueDate: '2026-06-20',
    amountUsd: 1599,
    status: 'pending',
    itemsCount: 1,
    notes: 'شراء شاشة آبل حبة واحدة'
  },
  {
    id: 'i5',
    invoiceNo: 'INV-2026-005',
    clientName: 'وفيق وشركاه للاستشارات القانونية',
    date: '2026-06-08',
    dueDate: '2026-06-22',
    amountUsd: 4950,
    status: 'paid',
    itemsCount: 3
  }
];

export const initialPartners: Partner[] = [
  {
    id: 'pt1',
    nameAr: 'الشركة اللبنانية الموحدة للتجارة S.A.L.',
    nameEn: 'Lebanese Unified Trade S.A.L.',
    type: 'client',
    balanceUsd: 12500, // owes us
    phone: '+961 1 889 012',
    email: 'info@lebnan unified.com',
    status: 'active'
  },
  {
    id: 'pt2',
    nameAr: 'شركة المدى للحلول التقنية',
    nameEn: 'Al-Mada Tech Solutions',
    type: 'client',
    balanceUsd: 0,
    phone: '+961 3 456 789',
    email: 'operations@almadatech.com',
    status: 'active'
  },
  {
    id: 'pt3',
    nameAr: 'مؤسسة بيروت اللوجستية',
    nameEn: 'Beirut Logistics',
    type: 'client',
    balanceUsd: 3200, // owes us
    phone: '+961 1 556 214',
    email: 'billing@beirutlogistics.com',
    status: 'active'
  },
  {
    id: 'pt4',
    nameAr: 'مستودعات الغد للأجهزة الإلكترونية',
    nameEn: 'Tomorrow Hardware Wholesalers',
    type: 'supplier',
    balanceUsd: -8500, // we owe them $8,500
    phone: '+961 1 772 103',
    email: 'wholesale@tomorrowhw.com',
    status: 'active'
  },
  {
    id: 'pt5',
    nameAr: 'مكتب الخوري للطباعة والقرطاسية',
    nameEn: 'El-Khoury Printing & Stationery',
    type: 'supplier',
    balanceUsd: -450, // we owe them $450
    phone: '+961 4 411 905',
    email: 'orders@khouryprint.com',
    status: 'active'
  }
];

export const initialSalaries: EmployeeSalary[] = [
  {
    id: 'e1',
    nameAr: 'كريم حرب',
    nameEn: 'Karim Harb',
    roleAr: 'مدير مالي',
    roleEn: 'Finance Director',
    baseSalaryUsd: 2800,
    allowancesUsd: 200,
    deductionsUsd: 150,
    netSalaryUsd: 2850,
    status: 'paid',
    lastPaymentDate: '2026-06-01'
  },
  {
    id: 'e2',
    nameAr: 'سارة الخوري',
    nameEn: 'Sarah El-Khoury',
    roleAr: 'أخصائي حسابات ثان',
    roleEn: 'Senior Accountant',
    baseSalaryUsd: 1900,
    allowancesUsd: 150,
    deductionsUsd: 80,
    netSalaryUsd: 1970,
    status: 'pending'
  },
  {
    id: 'e3',
    nameAr: 'مارك حداد',
    nameEn: 'Marc Haddad',
    roleAr: 'أمين المستودع ونظم المخزون',
    roleEn: 'Warehouse & Inventory Manager',
    baseSalaryUsd: 1500,
    allowancesUsd: 100,
    deductionsUsd: 50,
    netSalaryUsd: 1550,
    status: 'paid',
    lastPaymentDate: '2026-06-01'
  },
  {
    id: 'e4',
    nameAr: 'ليلى شاهين',
    nameEn: 'Leila Chahine',
    roleAr: 'مستشار الضرائب والتدقيق المالي',
    roleEn: 'Tax & Audit Advisor',
    baseSalaryUsd: 2400,
    allowancesUsd: 300,
    deductionsUsd: 200,
    netSalaryUsd: 2500,
    status: 'pending'
  }
];

export const initialTransactions: Transaction[] = [
  {
    id: 't1',
    type: 'receipt',
    descriptionAr: 'دفعة فاتورة INV-2026-001 من شركة المدى',
    descriptionEn: 'Invoice INV-2026-001 payment receipt from Al-Mada',
    amountUsd: 6800,
    date: '2026-06-08 14:32',
    account: 'Bank Audi / بنك عودة'
  },
  {
    id: 't2',
    type: 'payment',
    descriptionAr: 'دفعة مقدمة لمستودعات الغد للاستيراد والتصدير',
    descriptionEn: 'Advance payment to Tomorrow Hardware Wholesalers',
    amountUsd: 4000,
    date: '2026-06-07 11:15',
    account: 'Safe Vault / الخزنة الرئيسية'
  },
  {
    id: 't3',
    type: 'income',
    descriptionAr: 'مبيعات نقدية مباشرة - شاشة آبل ستوديو',
    descriptionEn: 'Direct Cash sales - Apple Studio Display unit',
    amountUsd: 1599,
    date: '2026-06-09 16:45',
    account: 'Safe Vault / الخزنة الرئيسية'
  },
  {
    id: 't4',
    type: 'expense',
    descriptionAr: 'رخصة تجديد سنوي لمنظومة السحابة والاتصالات',
    descriptionEn: 'Annual renewal license of telecom & cloud ERP resources',
    amountUsd: 450,
    date: '2026-06-05 09:30',
    account: 'Prepaid Expenses / حساب النفقات'
  },
  {
    id: 't5',
    type: 'transfer',
    descriptionAr: 'تحويل نقدي لتغذية الصندوق والمصروفات الصغرى',
    descriptionEn: 'Fund transfer to feed petty cash box',
    amountUsd: 350,
    date: '2026-06-08 10:00',
    account: 'Petty Cash / صندوق النثريات'
  }
];

export const initialNotifications: AppNotification[] = [
  {
    id: 'n1',
    titleAr: 'تنبيه مخزون حرج',
    titleEn: 'Critical Stock Alert',
    bodyAr: 'تجاوز الصنف "كرسي هيرمان ميلر آيرون" الحد الأدنى المسموح به للمخزون (٢ حبات متبقية).',
    bodyEn: 'Item "Herman Miller Aeron Chair" crossed the minimum safety stock threshold (2 units remaining).',
    time: '2026-06-09 12:15',
    type: 'inventory',
    priority: 'critical',
    read: false
  },
  {
    id: 'n2',
    titleAr: 'تأخر مستحقات تحصيل الفاتورة',
    titleEn: 'Overdue Invoice Collection Alert',
    bodyAr: 'الفاتورة INV-2026-003 للشركة اللبنانية الموحدة تجاوزت تاريخ الاستحقاق منذ ٧ أيام.',
    bodyEn: 'Invoice INV-2026-003 for Lebanese Unified Trade is overdue by 7 days.',
    time: '2026-06-09 08:30',
    type: 'invoice',
    priority: 'warning',
    read: false
  },
  {
    id: 'n3',
    titleAr: 'الرواتب بحاجة للاعتماد والموافقة',
    titleEn: 'Payroll Approval Required',
    bodyAr: 'هناك رواتب معلقة بانتظار الاعتماد والموافقة لشهر حزيران ٢٠٢٦ (سارة الخوري، ليلى شاهين).',
    bodyEn: 'Pending payroll records awaiting approval for June 2026 (Sarah El-Khoury, Leila Chahine).',
    time: '2026-06-08 15:40',
    type: 'payroll',
    priority: 'info',
    read: false
  },
  {
    id: 'n4',
    titleAr: 'نسخة احتياطية ناجحة لقاعدة البيانات',
    titleEn: 'Database Backup Completed Successfully',
    bodyAr: 'تم تصدير نسخة مشفرة كاملة من السجلات إلى النظام الاحتياطي السحابي بأمان.',
    bodyEn: 'A full encrypted copy of ledger databases successfully synchronized with the cloud storage.',
    time: '2026-06-09 00:05',
    type: 'security',
    priority: 'info',
    read: true
  }
];

export const initialEvents: CalendarEvent[] = [
  {
    id: 'ev1',
    titleAr: 'جلسة تدقيق الربع الثاني ٢٠٢٦',
    titleEn: 'Q2 2026 Financial Auditing Session',
    date: '2026-06-15',
    time: '10:00 AM',
    type: 'audit'
  },
  {
    id: 'ev2',
    titleAr: 'الموعد المالي الأخير لضريبة القيمة المضافة',
    titleEn: 'Final VAT Tax Settlement Deadline',
    date: '2026-06-20',
    time: '04:00 PM',
    type: 'tax'
  },
  {
    id: 'ev3',
    titleAr: 'صرف وتحويل رواتب الموظفين الباقية',
    titleEn: 'Disbursement of Outstanding Employee Payrolls',
    date: '2026-06-25',
    time: '09:00 AM',
    type: 'payroll'
  },
  {
    id: 'ev4',
    titleAr: 'اجتماع ربع سنوي مع الموردين ومنافذ البيع',
    titleEn: 'Quarterly Suppliers & Wholesalers Alignment',
    date: '2026-06-12',
    time: '11:00 AM',
    type: 'meeting'
  }
];
