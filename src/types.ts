export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: 'admin' | 'sales' | 'finance';
}

export interface Account {
  id: string;
  name: string;
  type: 'income' | 'expense';
  parent?: string;
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  date: string;
  type: 'inflow' | 'outflow';
  status: 'paid' | 'pending' | 'overdue';
  categoryId?: string;
  budgetId?: string;
}

export interface Appointment {
  id: string;
  title: string;
  customerId?: string;
  customerName?: string;
  date: string;
  notes?: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  sellerId: string;
}

export interface BudgetItem {
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface Budget {
  id: string;
  customerName: string;
  date: string;
  total: number;
  status: 'pending' | 'approved' | 'rejected';
  items: BudgetItem[];
}
