'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  PiggyBank, 
  CreditCard, 
  Target,
  Plus,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { Account, Transaction, Budget, Goal } from '@/types/finance';

// Fallback data - will be replaced by actual data from hooks/storage
const fallbackAccounts: Account[] = [
  {
    id: '1',
    name: 'Checking Account',
    type: 'checking',
    balance: 5420.50,
    currency: 'USD',
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date()
  },
  {
    id: '2',
    name: 'Savings Account',
    type: 'savings',
    balance: 12850.75,
    currency: 'USD',
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date()
  }
];

const fallbackTransactions: Transaction[] = [
  {
    id: '1',
    accountId: '1',
    amount: -85.50,
    description: 'Grocery Store',
    category: 'Food & Dining',
    type: 'expense',
    date: new Date(),
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '2',
    accountId: '1',
    amount: 3200.00,
    description: 'Salary Deposit',
    category: 'Income',
    type: 'income',
    date: new Date(),
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

const fallbackBudgets: Budget[] = [
  {
    id: '1',
    name: 'Monthly Food Budget',
    category: 'Food & Dining',
    amount: 600,
    spent: 285.50,
    period: 'monthly',
    startDate: new Date('2024-12-01'),
    endDate: new Date('2024-12-31'),
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

const fallbackGoals: Goal[] = [
  {
    id: '1',
    name: 'Emergency Fund',
    targetAmount: 10000,
    currentAmount: 5500,
    targetDate: new Date('2025-06-01'),
    category: 'Emergency',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

interface DashboardStats {
  totalBalance: number;
  monthlyIncome: number;
  monthlyExpenses: number;
  monthlySavings: number;
  savingsRate: number;
}

function formatCurrency(amount: number, currency: string = 'USD'): string {
  // Validate currency code (ISO 4217 format)
  const validCurrency = /^[A-Z]{3}$/.test(currency) ? currency : 'USD';
  
  // Guard against non-number amounts
  const validAmount = typeof amount === 'number' && !isNaN(amount) ? amount : 0;
  
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: validCurrency,
    }).format(validAmount);
  } catch (error) {
    // Fallback if currency is still invalid
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(validAmount);
  }
}

export default function Dashboard() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    totalBalance: 0,
    monthlyIncome: 0,
    monthlyExpenses: 0,
    monthlySavings: 0,
    savingsRate: 0
  });

  useEffect(() => {
    // Load data from localStorage or use fallback data
    try {
      const storedAccounts = localStorage.getItem('finance-accounts');
      const storedTransactions = localStorage.getItem('finance-transactions');
      const storedBudgets = localStorage.getItem('finance-budgets');
      const storedGoals = localStorage.getItem('finance-goals');

      setAccounts(storedAccounts ? JSON.parse(storedAccounts) : fallbackAccounts);
      setTransactions(storedTransactions ? JSON.parse(storedTransactions) : fallbackTransactions);
      setBudgets(storedBudgets ? JSON.parse(storedBudgets) : fallbackBudgets);
      setGoals(storedGoals ? JSON.parse(storedGoals) : fallbackGoals);
    } catch (error) {
      console.error('Error loading data from localStorage:', error);
      setAccounts(fallbackAccounts);
      setTransactions(fallbackTransactions);
      setBudgets(fallbackBudgets);
      setGoals(fallbackGoals);
    }
  }, []);

  useEffect(() => {
    // Calculate dashboard statistics
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    const totalBalance = accounts.reduce((sum, account) => sum + (account.balance || 0), 0);

    const monthlyTransactions = transactions.filter(transaction => {
      const transactionDate = new Date(transaction.date);
      return transactionDate.getMonth() === currentMonth && 
             transactionDate.getFullYear() === currentYear;
    });

    const monthlyIncome = monthlyTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);

    const monthlyExpenses = monthlyTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);

    const monthlySavings = monthlyIncome - monthlyExpenses;
    const savingsRate = monthlyIncome > 0 ? (monthlySavings / monthlyIncome) * 100 : 0;

    setStats({
      totalBalance,
      monthlyIncome,
      monthlyExpenses,
      monthlySavings,
      savingsRate
    });
  }, [accounts, transactions]);

  const recentTransactions = transactions
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  const activeBudgets = budgets.filter(budget => budget.isActive);
  const activeGoals = goals.filter(goal => goal.isActive);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's your financial overview.
          </p>
        </div>
        <div className="flex gap-2">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Transaction
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Balance</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(stats.totalBalance)}</div>
            <p className="text-xs text-muted-foreground">
              Across {accounts.length} accounts
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Income</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {formatCurrency(stats.monthlyIncome)}
            </div>
            <p className="text-xs text-muted-foreground">
              This month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Expenses</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {formatCurrency(stats.monthlyExpenses)}
            </div>
            <p className="text-xs text-muted-foreground">
              This month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Savings Rate</CardTitle>
            <PiggyBank className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {stats.savingsRate.toFixed(1)}%
            </div>
            <p className="text-xs text-muted-foreground">
              {formatCurrency(stats.monthlySavings)} saved
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Recent Transactions */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
            <CardDescription>
              Your latest financial activity
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentTransactions.length === 0 ? (
                <p className="text-center text-muted-foreground py-4">
                  No transactions yet. Add your first transaction to get started.
                </p>
              ) : (
                recentTransactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-full ${
                        transaction.type === 'income' 
                          ? 'bg-green-100 text-green-600' 
                          : 'bg-red-100 text-red-600'
                      }`}>
                        {transaction.type === 'income' ? (
                          <ArrowUpRight className="h-4 w-4" />
                        ) : (
                          <ArrowDownRight className="h-4 w-4" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium">{transaction.description}</p>
                        <p className="text-sm text-muted-foreground">
                          {transaction.category}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-medium ${
                        transaction.type === 'income' 
                          ? 'text-green-600' 
                          : 'text-red-600'
                      }`}>
                        {transaction.type === 'income' ? '+' : '-'}
                        {formatCurrency(Math.abs(transaction.amount))}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(transaction.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Budget Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Budget Overview</CardTitle>
            <CardDescription>
              Current month progress
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeBudgets.length === 0 ? (
                <p className="text-center text-muted-foreground py-4">
                  No active budgets. Create your first budget to track spending.
                </p>
              ) : (
                activeBudgets.slice(0, 3).map((budget) => {
                  const progress = (budget.spent / budget.amount) * 100;
                  const isOverBudget = progress > 100;
                  
                  return (
                    <div key={budget.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium">{budget.category}</p>
                        <Badge variant={isOverBudget ? "destructive" : "secondary"}>
                          {progress.toFixed(0)}%
                        </Badge>
                      </div>
                      <Progress 
                        value={Math.min(progress, 100)} 
                        className={isOverBudget ? "bg-red-100" : ""}
                      />
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>{formatCurrency(budget.spent)} spent</span>
                        <span>{formatCurrency(budget.amount)} budget</span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </CardContent>
        </Card>

        {/* Goals Progress */}
        <Card>
          <CardHeader>
            <CardTitle>Financial Goals</CardTitle>
            <CardDescription>
              Track your progress
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeGoals.length === 0 ? (
                <p className="text-center text-muted-foreground py-4">
                  No active goals. Set your first financial goal to start tracking progress.
                </p>
              ) : (
                activeGoals.slice(0, 3).map((goal) => {
                  const progress = (goal.currentAmount / goal.targetAmount) * 100;
                  
                  return (
                    <div key={goal.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium">{goal.name}</p>
                        <Badge variant="outline">
                          {progress.toFixed(0)}%
                        </Badge>
                      </div>
                      <Progress value={Math.min(progress, 100)} />
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>{formatCurrency(goal.currentAmount)}</span>
                        <span>{formatCurrency(goal.targetAmount)}</span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </CardContent>
        </Card>

        {/* Accounts Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Accounts</CardTitle>
            <CardDescription>
              Your account balances
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {accounts.length === 0 ? (
                <p className="text-center text-muted-foreground py-4">
                  No accounts added yet. Add your first account to get started.
                </p>
              ) : (
                accounts.map((account) => (
                  <div key={account.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-blue-100 text-blue-600 rounded-full">
                        <CreditCard className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-medium">{account.name}</p>
                        <p className="text-sm text-muted-foreground capitalize">
                          {account.type}
                        </p>
                      </div>
                    </div>
                    <p className="font-medium">
                      {formatCurrency(account.balance, account.currency)}
                    </p>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Common tasks
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <Plus className="mr-2 h-4 w-4" />
                Add Transaction
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Target className="mr-2 h-4 w-4" />
                Create Budget
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <PiggyBank className="mr-2 h-4 w-4" />
                Set Goal
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <CreditCard className="mr-2 h-4 w-4" />
                Add Account
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}