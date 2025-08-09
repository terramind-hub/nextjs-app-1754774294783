// Core transaction types
export enum TransactionType {
  INCOME = 'income',
  EXPENSE = 'expense',
  TRANSFER = 'transfer'
}

// Account types
export enum AccountType {
  CHECKING = 'checking',
  SAVINGS = 'savings',
  CREDIT_CARD = 'credit_card',
  INVESTMENT = 'investment',
  CASH = 'cash'
}

// Category types
export enum CategoryType {
  INCOME = 'income',
  EXPENSE = 'expense'
}

// Goal status
export enum GoalStatus {
  ACTIVE = 'active',
  COMPLETED = 'completed',
  PAUSED = 'paused',
  CANCELLED = 'cancelled'
}

// Budget status
export enum BudgetStatus {
  ACTIVE = 'active',
  EXCEEDED = 'exceeded',
  COMPLETED = 'completed'
}

// Report types
export enum ReportType {
  MONTHLY = 'monthly',
  YEARLY = 'yearly',
  CUSTOM = 'custom'
}

// Core interfaces
export interface Account {
  id: string;
  name: string;
  type: AccountType;
  balance: number;
  currency: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Category {
  id: string;
  name: string;
  type: CategoryType;
  color: string;
  icon?: string;
  parentId?: string;
  isActive: boolean;
  createdAt: Date;
}

export interface Transaction {
  id: string;
  amount: number;
  description: string;
  type: TransactionType;
  categoryId: string;
  accountId: string;
  toAccountId?: string; // For transfers
  date: Date;
  tags?: string[];
  notes?: string;
  isRecurring: boolean;
  recurringPattern?: RecurringPattern;
  createdAt: Date;
  updatedAt: Date;
}

export interface RecurringPattern {
  frequency: 'daily' | 'weekly' | 'monthly' | 'yearly';
  interval: number; // Every X days/weeks/months/years
  endDate?: Date;
  nextDate: Date;
}

export interface Budget {
  id: string;
  name: string;
  categoryId: string;
  amount: number;
  spent: number;
  period: 'weekly' | 'monthly' | 'yearly';
  startDate: Date;
  endDate: Date;
  status: BudgetStatus;
  alertThreshold: number; // Percentage (0-100)
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Goal {
  id: string;
  name: string;
  description?: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: Date;
  status: GoalStatus;
  categoryId?: string;
  priority: 'low' | 'medium' | 'high';
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Report {
  id: string;
  name: string;
  type: ReportType;
  startDate: Date;
  endDate: Date;
  data: ReportData;
  generatedAt: Date;
}

export interface ReportData {
  totalIncome: number;
  totalExpenses: number;
  netIncome: number;
  categoryBreakdown: CategoryBreakdown[];
  accountBalances: AccountBalance[];
  monthlyTrends: MonthlyTrend[];
  topExpenseCategories: CategorySummary[];
  budgetPerformance: BudgetPerformance[];
}

export interface CategoryBreakdown {
  categoryId: string;
  categoryName: string;
  amount: number;
  percentage: number;
  transactionCount: number;
}

export interface AccountBalance {
  accountId: string;
  accountName: string;
  balance: number;
  change: number;
  changePercentage: number;
}

export interface MonthlyTrend {
  month: string;
  income: number;
  expenses: number;
  netIncome: number;
}

export interface CategorySummary {
  categoryId: string;
  categoryName: string;
  amount: number;
  transactionCount: number;
}

export interface BudgetPerformance {
  budgetId: string;
  budgetName: string;
  budgeted: number;
  spent: number;
  remaining: number;
  percentage: number;
  status: BudgetStatus;
}

// Analytics interfaces
export interface FinancialSummary {
  totalIncome: number;
  totalExpenses: number;
  netIncome: number;
  totalAssets: number;
  totalLiabilities: number;
  netWorth: number;
  savingsRate: number;
}

export interface ChartData {
  name: string;
  value: number;
  color?: string;
}

export interface TimeSeriesData {
  date: string;
  income: number;
  expenses: number;
  balance: number;
}

// Filter and search interfaces
export interface TransactionFilter {
  accountIds?: string[];
  categoryIds?: string[];
  type?: TransactionType;
  startDate?: Date;
  endDate?: Date;
  minAmount?: number;
  maxAmount?: number;
  searchTerm?: string;
  tags?: string[];
}

export interface BudgetFilter {
  categoryIds?: string[];
  status?: BudgetStatus;
  period?: 'weekly' | 'monthly' | 'yearly';
  isActive?: boolean;
}

export interface GoalFilter {
  status?: GoalStatus;
  priority?: 'low' | 'medium' | 'high';
  categoryIds?: string[];
  isActive?: boolean;
}

// Form interfaces
export interface TransactionFormData {
  amount: number;
  description: string;
  type: TransactionType;
  categoryId: string;
  accountId: string;
  toAccountId?: string;
  date: Date;
  tags?: string[];
  notes?: string;
  isRecurring: boolean;
  recurringPattern?: RecurringPattern;
}

export interface AccountFormData {
  name: string;
  type: AccountType;
  balance: number;
  currency: string;
}

export interface BudgetFormData {
  name: string;
  categoryId: string;
  amount: number;
  period: 'weekly' | 'monthly' | 'yearly';
  startDate: Date;
  endDate: Date;
  alertThreshold: number;
}

export interface GoalFormData {
  name: string;
  description?: string;
  targetAmount: number;
  targetDate: Date;
  categoryId?: string;
  priority: 'low' | 'medium' | 'high';
}

export interface CategoryFormData {
  name: string;
  type: CategoryType;
  color: string;
  icon?: string;
  parentId?: string;
}

// API response interfaces
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Settings and preferences
export interface UserPreferences {
  currency: string;
  dateFormat: string;
  theme: 'light' | 'dark' | 'system';
  notifications: NotificationSettings;
  privacy: PrivacySettings;
}

export interface NotificationSettings {
  budgetAlerts: boolean;
  goalReminders: boolean;
  transactionNotifications: boolean;
  weeklyReports: boolean;
  monthlyReports: boolean;
}

export interface PrivacySettings {
  shareAnalytics: boolean;
  dataRetention: number; // months
  exportData: boolean;
}

// Export/Import interfaces
export interface ExportData {
  accounts: Account[];
  categories: Category[];
  transactions: Transaction[];
  budgets: Budget[];
  goals: Goal[];
  exportedAt: Date;
  version: string;
}

export interface ImportResult {
  success: boolean;
  imported: {
    accounts: number;
    categories: number;
    transactions: number;
    budgets: number;
    goals: number;
  };
  errors: string[];
  warnings: string[];
}