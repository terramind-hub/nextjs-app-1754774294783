'use client';

import { useState, useCallback, useEffect } from 'react';
import { 
  Transaction, 
  Budget, 
  Account, 
  Goal, 
  TransactionCategory,
  AccountType 
} from '@/types/finance';

// Local storage keys
const STORAGE_KEYS = {
  TRANSACTIONS: 'finance_transactions',
  BUDGETS: 'finance_budgets',
  ACCOUNTS: 'finance_accounts',
  GOALS: 'finance_goals',
} as const;

// Helper function to safely parse JSON from localStorage
const safeParseJSON = <T>(key: string, fallback: T): T => {
  if (typeof window === 'undefined') return fallback;
  
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (error) {
    console.warn(`Failed to parse ${key} from localStorage:`, error);
    return fallback;
  }
};

// Helper function to safely save to localStorage
const safeSaveToStorage = (key: string, data: any): void => {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.warn(`Failed to save ${key} to localStorage:`, error);
  }
};

export const useFinance = () => {
  // State management
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize data from localStorage on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        // Import seed data dynamically to avoid SSR issues
        const { transactions: seedTransactions, budgets: seedBudgets, accounts: seedAccounts, goals: seedGoals } = await import('@/lib/data');
        
        const storedTransactions = safeParseJSON(STORAGE_KEYS.TRANSACTIONS, seedTransactions);
        const storedBudgets = safeParseJSON(STORAGE_KEYS.BUDGETS, seedBudgets);
        const storedAccounts = safeParseJSON(STORAGE_KEYS.ACCOUNTS, seedAccounts);
        const storedGoals = safeParseJSON(STORAGE_KEYS.GOALS, seedGoals);

        setTransactions(storedTransactions);
        setBudgets(storedBudgets);
        setAccounts(storedAccounts);
        setGoals(storedGoals);
      } catch (error) {
        console.warn('Failed to load seed data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  // Transaction management
  const addTransaction = useCallback((transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
    };

    setTransactions(prev => {
      const updated = [...prev, newTransaction];
      safeSaveToStorage(STORAGE_KEYS.TRANSACTIONS, updated);
      return updated;
    });

    return newTransaction;
  }, []);

  const updateTransaction = useCallback((id: string, updates: Partial<Transaction>) => {
    setTransactions(prev => {
      const updated = prev.map(transaction => 
        transaction.id === id ? { ...transaction, ...updates } : transaction
      );
      safeSaveToStorage(STORAGE_KEYS.TRANSACTIONS, updated);
      return updated;
    });
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    setTransactions(prev => {
      const updated = prev.filter(transaction => transaction.id !== id);
      safeSaveToStorage(STORAGE_KEYS.TRANSACTIONS, updated);
      return updated;
    });
  }, []);

  // Budget management
  const addBudget = useCallback((budget: Omit<Budget, 'id'>) => {
    const newBudget: Budget = {
      ...budget,
      id: Date.now().toString(),
    };

    setBudgets(prev => {
      const updated = [...prev, newBudget];
      safeSaveToStorage(STORAGE_KEYS.BUDGETS, updated);
      return updated;
    });

    return newBudget;
  }, []);

  const updateBudget = useCallback((id: string, updates: Partial<Budget>) => {
    setBudgets(prev => {
      const updated = prev.map(budget => 
        budget.id === id ? { ...budget, ...updates } : budget
      );
      safeSaveToStorage(STORAGE_KEYS.BUDGETS, updated);
      return updated;
    });
  }, []);

  const deleteBudget = useCallback((id: string) => {
    setBudgets(prev => {
      const updated = prev.filter(budget => budget.id !== id);
      safeSaveToStorage(STORAGE_KEYS.BUDGETS, updated);
      return updated;
    });
  }, []);

  // Account management
  const addAccount = useCallback((account: Omit<Account, 'id'>) => {
    const newAccount: Account = {
      ...account,
      id: Date.now().toString(),
    };

    setAccounts(prev => {
      const updated = [...prev, newAccount];
      safeSaveToStorage(STORAGE_KEYS.ACCOUNTS, updated);
      return updated;
    });

    return newAccount;
  }, []);

  const updateAccount = useCallback((id: string, updates: Partial<Account>) => {
    setAccounts(prev => {
      const updated = prev.map(account => 
        account.id === id ? { ...account, ...updates } : account
      );
      safeSaveToStorage(STORAGE_KEYS.ACCOUNTS, updated);
      return updated;
    });
  }, []);

  const deleteAccount = useCallback((id: string) => {
    setAccounts(prev => {
      const updated = prev.filter(account => account.id !== id);
      safeSaveToStorage(STORAGE_KEYS.ACCOUNTS, updated);
      return updated;
    });
  }, []);

  // Goal management
  const addGoal = useCallback((goal: Omit<Goal, 'id'>) => {
    const newGoal: Goal = {
      ...goal,
      id: Date.now().toString(),
    };

    setGoals(prev => {
      const updated = [...prev, newGoal];
      safeSaveToStorage(STORAGE_KEYS.GOALS, updated);
      return updated;
    });

    return newGoal;
  }, []);

  const updateGoal = useCallback((id: string, updates: Partial<Goal>) => {
    setGoals(prev => {
      const updated = prev.map(goal => 
        goal.id === id ? { ...goal, ...updates } : goal
      );
      safeSaveToStorage(STORAGE_KEYS.GOALS, updated);
      return updated;
    });
  }, []);

  const deleteGoal = useCallback((id: string) => {
    setGoals(prev => {
      const updated = prev.filter(goal => goal.id !== id);
      safeSaveToStorage(STORAGE_KEYS.GOALS, updated);
      return updated;
    });
  }, []);

  // Computed values
  const totalBalance = accounts.reduce((sum, account) => sum + account.balance, 0);
  
  const monthlyIncome = transactions
    .filter(t => t.type === 'income' && new Date(t.date).getMonth() === new Date().getMonth())
    .reduce((sum, t) => sum + t.amount, 0);
  
  const monthlyExpenses = transactions
    .filter(t => t.type === 'expense' && new Date(t.date).getMonth() === new Date().getMonth())
    .reduce((sum, t) => sum + t.amount, 0);

  const monthlySavings = monthlyIncome - monthlyExpenses;

  // Get transactions by category
  const getTransactionsByCategory = useCallback((category: TransactionCategory) => {
    return transactions.filter(t => t.category === category);
  }, [transactions]);

  // Get transactions by account
  const getTransactionsByAccount = useCallback((accountId: string) => {
    return transactions.filter(t => t.accountId === accountId);
  }, [transactions]);

  // Get budget utilization
  const getBudgetUtilization = useCallback((budgetId: string) => {
    const budget = budgets.find(b => b.id === budgetId);
    if (!budget) return 0;

    const spent = transactions
      .filter(t => 
        t.type === 'expense' && 
        t.category === budget.category &&
        new Date(t.date) >= new Date(budget.startDate) &&
        new Date(t.date) <= new Date(budget.endDate)
      )
      .reduce((sum, t) => sum + t.amount, 0);

    return (spent / budget.amount) * 100;
  }, [transactions, budgets]);

  // Clear all data (useful for testing or reset)
  const clearAllData = useCallback(() => {
    setTransactions([]);
    setBudgets([]);
    setAccounts([]);
    setGoals([]);
    
    Object.values(STORAGE_KEYS).forEach(key => {
      if (typeof window !== 'undefined') {
        localStorage.removeItem(key);
      }
    });
  }, []);

  return {
    // State
    transactions,
    budgets,
    accounts,
    goals,
    isLoading,

    // Transaction methods
    addTransaction,
    updateTransaction,
    deleteTransaction,
    getTransactionsByCategory,
    getTransactionsByAccount,

    // Budget methods
    addBudget,
    updateBudget,
    deleteBudget,
    getBudgetUtilization,

    // Account methods
    addAccount,
    updateAccount,
    deleteAccount,

    // Goal methods
    addGoal,
    updateGoal,
    deleteGoal,

    // Computed values
    totalBalance,
    monthlyIncome,
    monthlyExpenses,
    monthlySavings,

    // Utility methods
    clearAllData,
  };
};