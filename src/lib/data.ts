// Seed data for the personal finance application
// This file provides realistic dummy data for development and fallback scenarios

export interface Account {
  id: string;
  name: string;
  type: 'checking' | 'savings' | 'credit' | 'investment';
  balance: number;
  currency: string;
  institution: string;
  accountNumber: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Transaction {
  id: string;
  accountId: string;
  amount: number;
  type: 'income' | 'expense' | 'transfer';
  category: string;
  subcategory?: string;
  description: string;
  date: Date;
  merchant?: string;
  tags: string[];
  isRecurring: boolean;
  recurringFrequency?: 'daily' | 'weekly' | 'monthly' | 'yearly';
  createdAt: Date;
  updatedAt: Date;
}

export interface Budget {
  id: string;
  name: string;
  category: string;
  amount: number;
  spent: number;
  period: 'weekly' | 'monthly' | 'yearly';
  startDate: Date;
  endDate: Date;
  isActive: boolean;
  alertThreshold: number; // percentage (0-100)
  createdAt: Date;
  updatedAt: Date;
}

export interface Category {
  id: string;
  name: string;
  type: 'income' | 'expense';
  color: string;
  icon: string;
  subcategories: string[];
  isActive: boolean;
}

export interface Goal {
  id: string;
  name: string;
  description: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: Date;
  category: 'savings' | 'debt' | 'investment' | 'purchase';
  priority: 'low' | 'medium' | 'high';
  isCompleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Report {
  id: string;
  name: string;
  type: 'monthly' | 'yearly' | 'custom';
  period: {
    start: Date;
    end: Date;
  };
  data: {
    totalIncome: number;
    totalExpenses: number;
    netIncome: number;
    topCategories: Array<{
      category: string;
      amount: number;
      percentage: number;
    }>;
    monthlyTrend: Array<{
      month: string;
      income: number;
      expenses: number;
    }>;
  };
  createdAt: Date;
}

// Seed accounts data
export const accounts: Account[] = [
  {
    id: 'acc-1',
    name: 'Main Checking',
    type: 'checking',
    balance: 5420.50,
    currency: 'USD',
    institution: 'Chase Bank',
    accountNumber: '****1234',
    isActive: true,
    createdAt: new Date('2023-01-15'),
    updatedAt: new Date('2024-01-15')
  },
  {
    id: 'acc-2',
    name: 'Emergency Savings',
    type: 'savings',
    balance: 15000.00,
    currency: 'USD',
    institution: 'Chase Bank',
    accountNumber: '****5678',
    isActive: true,
    createdAt: new Date('2023-01-15'),
    updatedAt: new Date('2024-01-15')
  },
  {
    id: 'acc-3',
    name: 'Travel Credit Card',
    type: 'credit',
    balance: -1250.75,
    currency: 'USD',
    institution: 'Capital One',
    accountNumber: '****9012',
    isActive: true,
    createdAt: new Date('2023-03-01'),
    updatedAt: new Date('2024-01-15')
  },
  {
    id: 'acc-4',
    name: 'Investment Portfolio',
    type: 'investment',
    balance: 25750.25,
    currency: 'USD',
    institution: 'Fidelity',
    accountNumber: '****3456',
    isActive: true,
    createdAt: new Date('2023-02-01'),
    updatedAt: new Date('2024-01-15')
  }
];

// Seed transactions data
export const transactions: Transaction[] = [
  {
    id: 'txn-1',
    accountId: 'acc-1',
    amount: 3500.00,
    type: 'income',
    category: 'Salary',
    description: 'Monthly Salary',
    date: new Date('2024-01-01'),
    merchant: 'Tech Corp Inc',
    tags: ['salary', 'monthly'],
    isRecurring: true,
    recurringFrequency: 'monthly',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: 'txn-2',
    accountId: 'acc-1',
    amount: -1200.00,
    type: 'expense',
    category: 'Housing',
    subcategory: 'Rent',
    description: 'Monthly Rent',
    date: new Date('2024-01-01'),
    merchant: 'Property Management Co',
    tags: ['rent', 'housing'],
    isRecurring: true,
    recurringFrequency: 'monthly',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: 'txn-3',
    accountId: 'acc-1',
    amount: -85.50,
    type: 'expense',
    category: 'Food',
    subcategory: 'Groceries',
    description: 'Weekly Grocery Shopping',
    date: new Date('2024-01-02'),
    merchant: 'Whole Foods',
    tags: ['groceries', 'food'],
    isRecurring: false,
    createdAt: new Date('2024-01-02'),
    updatedAt: new Date('2024-01-02')
  },
  {
    id: 'txn-4',
    accountId: 'acc-3',
    amount: -45.00,
    type: 'expense',
    category: 'Transportation',
    subcategory: 'Gas',
    description: 'Gas Station Fill-up',
    date: new Date('2024-01-03'),
    merchant: 'Shell',
    tags: ['gas', 'transportation'],
    isRecurring: false,
    createdAt: new Date('2024-01-03'),
    updatedAt: new Date('2024-01-03')
  },
  {
    id: 'txn-5',
    accountId: 'acc-1',
    amount: -120.00,
    type: 'expense',
    category: 'Utilities',
    subcategory: 'Electric',
    description: 'Electric Bill',
    date: new Date('2024-01-05'),
    merchant: 'City Electric',
    tags: ['utilities', 'electric'],
    isRecurring: true,
    recurringFrequency: 'monthly',
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05')
  },
  {
    id: 'txn-6',
    accountId: 'acc-1',
    amount: -25.99,
    type: 'expense',
    category: 'Entertainment',
    subcategory: 'Streaming',
    description: 'Netflix Subscription',
    date: new Date('2024-01-06'),
    merchant: 'Netflix',
    tags: ['entertainment', 'subscription'],
    isRecurring: true,
    recurringFrequency: 'monthly',
    createdAt: new Date('2024-01-06'),
    updatedAt: new Date('2024-01-06')
  },
  {
    id: 'txn-7',
    accountId: 'acc-1',
    amount: -500.00,
    type: 'transfer',
    category: 'Transfer',
    description: 'Transfer to Savings',
    date: new Date('2024-01-07'),
    tags: ['transfer', 'savings'],
    isRecurring: true,
    recurringFrequency: 'monthly',
    createdAt: new Date('2024-01-07'),
    updatedAt: new Date('2024-01-07')
  },
  {
    id: 'txn-8',
    accountId: 'acc-1',
    amount: -75.00,
    type: 'expense',
    category: 'Food',
    subcategory: 'Dining Out',
    description: 'Dinner with Friends',
    date: new Date('2024-01-08'),
    merchant: 'Italian Bistro',
    tags: ['dining', 'social'],
    isRecurring: false,
    createdAt: new Date('2024-01-08'),
    updatedAt: new Date('2024-01-08')
  }
];

// Seed budgets data
export const budgets: Budget[] = [
  {
    id: 'budget-1',
    name: 'Monthly Food Budget',
    category: 'Food',
    amount: 600.00,
    spent: 285.50,
    period: 'monthly',
    startDate: new Date('2024-01-01'),
    endDate: new Date('2024-01-31'),
    isActive: true,
    alertThreshold: 80,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-15')
  },
  {
    id: 'budget-2',
    name: 'Transportation Budget',
    category: 'Transportation',
    amount: 300.00,
    spent: 145.00,
    period: 'monthly',
    startDate: new Date('2024-01-01'),
    endDate: new Date('2024-01-31'),
    isActive: true,
    alertThreshold: 75,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-15')
  },
  {
    id: 'budget-3',
    name: 'Entertainment Budget',
    category: 'Entertainment',
    amount: 200.00,
    spent: 125.99,
    period: 'monthly',
    startDate: new Date('2024-01-01'),
    endDate: new Date('2024-01-31'),
    isActive: true,
    alertThreshold: 90,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-15')
  },
  {
    id: 'budget-4',
    name: 'Shopping Budget',
    category: 'Shopping',
    amount: 400.00,
    spent: 0.00,
    period: 'monthly',
    startDate: new Date('2024-01-01'),
    endDate: new Date('2024-01-31'),
    isActive: true,
    alertThreshold: 85,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-15')
  }
];

// Seed categories data
export const categories: Category[] = [
  {
    id: 'cat-1',
    name: 'Salary',
    type: 'income',
    color: '#10B981',
    icon: '💰',
    subcategories: ['Base Salary', 'Bonus', 'Overtime'],
    isActive: true
  },
  {
    id: 'cat-2',
    name: 'Freelance',
    type: 'income',
    color: '#059669',
    icon: '💼',
    subcategories: ['Consulting', 'Projects', 'Commissions'],
    isActive: true
  },
  {
    id: 'cat-3',
    name: 'Housing',
    type: 'expense',
    color: '#DC2626',
    icon: '🏠',
    subcategories: ['Rent', 'Mortgage', 'Property Tax', 'Insurance'],
    isActive: true
  },
  {
    id: 'cat-4',
    name: 'Food',
    type: 'expense',
    color: '#EA580C',
    icon: '🍽️',
    subcategories: ['Groceries', 'Dining Out', 'Takeout', 'Coffee'],
    isActive: true
  },
  {
    id: 'cat-5',
    name: 'Transportation',
    type: 'expense',
    color: '#7C3AED',
    icon: '🚗',
    subcategories: ['Gas', 'Public Transit', 'Uber/Lyft', 'Parking'],
    isActive: true
  },
  {
    id: 'cat-6',
    name: 'Utilities',
    type: 'expense',
    color: '#0891B2',
    icon: '⚡',
    subcategories: ['Electric', 'Gas', 'Water', 'Internet', 'Phone'],
    isActive: true
  },
  {
    id: 'cat-7',
    name: 'Entertainment',
    type: 'expense',
    color: '#DB2777',
    icon: '🎬',
    subcategories: ['Movies', 'Streaming', 'Games', 'Events'],
    isActive: true
  },
  {
    id: 'cat-8',
    name: 'Shopping',
    type: 'expense',
    color: '#9333EA',
    icon: '🛍️',
    subcategories: ['Clothing', 'Electronics', 'Home', 'Personal Care'],
    isActive: true
  },
  {
    id: 'cat-9',
    name: 'Healthcare',
    type: 'expense',
    color: '#DC2626',
    icon: '🏥',
    subcategories: ['Doctor', 'Pharmacy', 'Insurance', 'Dental'],
    isActive: true
  }
];

// Seed goals data
export const goals: Goal[] = [
  {
    id: 'goal-1',
    name: 'Emergency Fund',
    description: 'Build 6 months of expenses for emergencies',
    targetAmount: 20000.00,
    currentAmount: 15000.00,
    targetDate: new Date('2024-12-31'),
    category: 'savings',
    priority: 'high',
    isCompleted: false,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2024-01-15')
  },
  {
    id: 'goal-2',
    name: 'Vacation Fund',
    description: 'Save for European vacation',
    targetAmount: 5000.00,
    currentAmount: 2500.00,
    targetDate: new Date('2024-06-01'),
    category: 'savings',
    priority: 'medium',
    isCompleted: false,
    createdAt: new Date('2023-06-01'),
    updatedAt: new Date('2024-01-15')
  },
  {
    id: 'goal-3',
    name: 'Pay Off Credit Card',
    description: 'Eliminate credit card debt',
    targetAmount: 3000.00,
    currentAmount: 1750.00,
    targetDate: new Date('2024-04-30'),
    category: 'debt',
    priority: 'high',
    isCompleted: false,
    createdAt: new Date('2023-08-01'),
    updatedAt: new Date('2024-01-15')
  },
  {
    id: 'goal-4',
    name: 'New Laptop',
    description: 'Save for MacBook Pro',
    targetAmount: 2500.00,
    currentAmount: 800.00,
    targetDate: new Date('2024-03-31'),
    category: 'purchase',
    priority: 'low',
    isCompleted: false,
    createdAt: new Date('2023-10-01'),
    updatedAt: new Date('2024-01-15')
  }
];

// Seed reports data
export const reports: Report[] = [
  {
    id: 'report-1',
    name: 'December 2023 Summary',
    type: 'monthly',
    period: {
      start: new Date('2023-12-01'),
      end: new Date('2023-12-31')
    },
    data: {
      totalIncome: 3500.00,
      totalExpenses: 2850.00,
      netIncome: 650.00,
      topCategories: [
        { category: 'Housing', amount: 1200.00, percentage: 42.1 },
        { category: 'Food', amount: 580.00, percentage: 20.4 },
        { category: 'Transportation', amount: 320.00, percentage: 11.2 },
        { category: 'Utilities', amount: 280.00, percentage: 9.8 },
        { category: 'Entertainment', amount: 180.00, percentage: 6.3 }
      ],
      monthlyTrend: [
        { month: 'Oct', income: 3500, expenses: 2900 },
        { month: 'Nov', income: 3500, expenses: 2750 },
        { month: 'Dec', income: 3500, expenses: 2850 }
      ]
    },
    createdAt: new Date('2024-01-01')
  },
  {
    id: 'report-2',
    name: '2023 Annual Report',
    type: 'yearly',
    period: {
      start: new Date('2023-01-01'),
      end: new Date('2023-12-31')
    },
    data: {
      totalIncome: 42000.00,
      totalExpenses: 34200.00,
      netIncome: 7800.00,
      topCategories: [
        { category: 'Housing', amount: 14400.00, percentage: 42.1 },
        { category: 'Food', amount: 6960.00, percentage: 20.4 },
        { category: 'Transportation', amount: 3840.00, percentage: 11.2 },
        { category: 'Utilities', amount: 3360.00, percentage: 9.8 },
        { category: 'Entertainment', amount: 2160.00, percentage: 6.3 }
      ],
      monthlyTrend: [
        { month: 'Jan', income: 3500, expenses: 2850 },
        { month: 'Feb', income: 3500, expenses: 2750 },
        { month: 'Mar', income: 3500, expenses: 2900 },
        { month: 'Apr', income: 3500, expenses: 2800 },
        { month: 'May', income: 3500, expenses: 2950 },
        { month: 'Jun', income: 3500, expenses: 3100 },
        { month: 'Jul', income: 3500, expenses: 2900 },
        { month: 'Aug', income: 3500, expenses: 2850 },
        { month: 'Sep', income: 3500, expenses: 2800 },
        { month: 'Oct', income: 3500, expenses: 2900 },
        { month: 'Nov', income: 3500, expenses: 2750 },
        { month: 'Dec', income: 3500, expenses: 2850 }
      ]
    },
    createdAt: new Date('2024-01-01')
  }
];

// Chart data for analytics
export const chartData = {
  monthlySpending: [
    { month: 'Jan', amount: 2850 },
    { month: 'Feb', amount: 2750 },
    { month: 'Mar', amount: 2900 },
    { month: 'Apr', amount: 2800 },
    { month: 'May', amount: 2950 },
    { month: 'Jun', amount: 3100 },
    { month: 'Jul', amount: 2900 },
    { month: 'Aug', amount: 2850 },
    { month: 'Sep', amount: 2800 },
    { month: 'Oct', amount: 2900 },
    { month: 'Nov', amount: 2750 },
    { month: 'Dec', amount: 2850 }
  ],
  categoryBreakdown: [
    { name: 'Housing', value: 1200, color: '#DC2626' },
    { name: 'Food', value: 580, color: '#EA580C' },
    { name: 'Transportation', value: 320, color: '#7C3AED' },
    { name: 'Utilities', value: 280, color: '#0891B2' },
    { name: 'Entertainment', value: 180, color: '#DB2777' },
    { name: 'Shopping', value: 150, color: '#9333EA' },
    { name: 'Healthcare', value: 138, color: '#DC2626' }
  ],
  incomeVsExpenses: [
    { month: 'Jan', income: 3500, expenses: 2850 },
    { month: 'Feb', income: 3500, expenses: 2750 },
    { month: 'Mar', income: 3500, expenses: 2900 },
    { month: 'Apr', income: 3500, expenses: 2800 },
    { month: 'May', income: 3500, expenses: 2950 },
    { month: 'Jun', income: 3500, expenses: 3100 }
  ],
  savingsProgress: [
    { month: 'Jan', savings: 650 },
    { month: 'Feb', savings: 750 },
    { month: 'Mar', savings: 600 },
    { month: 'Apr', savings: 700 },
    { month: 'May', savings: 550 },
    { month: 'Jun', savings: 400 }
  ]
};

// Export aliases for import flexibility
export { accounts as seedAccounts };
export { transactions as seedTransactions };
export { budgets as seedBudgets };
export { categories as seedCategories };
export { goals as seedGoals };
export { reports as seedReports };
export { chartData as seedChartData };

// Utility functions for working with seed data
export const getAccountById = (id: string): Account | undefined => {
  return accounts.find(account => account.id === id);
};

export const getTransactionsByAccountId = (accountId: string): Transaction[] => {
  return transactions.filter(transaction => transaction.accountId === accountId);
};

export const getTransactionsByCategory = (category: string): Transaction[] => {
  return transactions.filter(transaction => transaction.category === category);
};

export const getBudgetByCategory = (category: string): Budget | undefined => {
  return budgets.find(budget => budget.category === category);
};

export const getActiveGoals = (): Goal[] => {
  return goals.filter(goal => !goal.isCompleted);
};

export const getCompletedGoals = (): Goal[] => {
  return goals.filter(goal => goal.isCompleted);
};

export const getTotalBalance = (): number => {
  return accounts.reduce((total, account) => total + account.balance, 0);
};

export const getMonthlyIncome = (): number => {
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  
  return transactions
    .filter(transaction => 
      transaction.type === 'income' &&
      transaction.date.getMonth() === currentMonth &&
      transaction.date.getFullYear() === currentYear
    )
    .reduce((total, transaction) => total + transaction.amount, 0);
};

export const getMonthlyExpenses = (): number => {
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  
  return Math.abs(transactions
    .filter(transaction => 
      transaction.type === 'expense' &&
      transaction.date.getMonth() === currentMonth &&
      transaction.date.getFullYear() === currentYear
    )
    .reduce((total, transaction) => total + transaction.amount, 0));
};