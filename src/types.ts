export type Language = 'ar' | 'en';
export type Theme = 'light' | 'dark';

export interface Product {
  id: string;
  sku: string;
  nameAr: string;
  nameEn: string;
  category: string;
  priceUsd: number;
  stock: number;
  minStock: number;
  unit: string;
  lastUpdated: string;
}

export interface Invoice {
  id: string;
  invoiceNo: string;
  clientName: string;
  date: string;
  dueDate: string;
  amountUsd: number;
  status: 'paid' | 'pending' | 'late';
  itemsCount: number;
  notes?: string;
}

export interface Partner {
  id: string;
  nameAr: string;
  nameEn: string;
  type: 'client' | 'supplier';
  balanceUsd: number; // Positive means receivable (they owe us), Negative means payable (we owe them)
  phone: string;
  email: string;
  status: 'active' | 'inactive';
}

export interface EmployeeSalary {
  id: string;
  nameAr: string;
  nameEn: string;
  roleAr: string;
  roleEn: string;
  baseSalaryUsd: number;
  allowancesUsd: number;
  deductionsUsd: number;
  netSalaryUsd: number;
  status: 'paid' | 'pending';
  lastPaymentDate?: string;
}

export interface Transaction {
  id: string;
  type: 'payment' | 'receipt' | 'transfer' | 'income' | 'expense';
  descriptionAr: string;
  descriptionEn: string;
  amountUsd: number;
  date: string;
  account: string;
}

export interface AppNotification {
  id: string;
  titleAr: string;
  titleEn: string;
  bodyAr: string;
  bodyEn: string;
  time: string;
  type: 'invoice' | 'inventory' | 'payroll' | 'security';
  priority: 'critical' | 'warning' | 'info';
  read: boolean;
}

export interface CalendarEvent {
  id: string;
  titleAr: string;
  titleEn: string;
  date: string; // YYYY-MM-DD
  time: string;
  type: 'meeting' | 'tax' | 'payroll' | 'audit';
}
