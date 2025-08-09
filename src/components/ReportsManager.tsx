'use client';

import { useState } from 'react';
import { format, startOfMonth, endOfMonth, startOfYear, endOfYear, subMonths, subYears } from 'date-fns';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Download, FileText, Calendar, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { Transaction, Budget, Account } from '@/types/finance';
import { useFinance } from '@/hooks/useFinance';
import { formatCurrency } from '@/lib/utils';

interface ReportData {
  period: string;
  totalIncome: number;
  totalExpenses: number;
  netIncome: number;
  topCategories: { category: string; amount: number; percentage: number }[];
  budgetPerformance: { category: string; budgeted: number; actual: number; variance: number }[];
  accountBalances: { account: string; balance: number; change: number }[];
}

export default function ReportsManager() {
  const { transactions, budgets, accounts } = useFinance();
  const [reportType, setReportType] = useState<'monthly' | 'yearly'>('monthly');
  const [selectedPeriod, setSelectedPeriod] = useState(format(new Date(), 'yyyy-MM'));
  const [isGenerating, setIsGenerating] = useState(false);

  // Generate available periods
  const generatePeriods = () => {
    const periods = [];
    const now = new Date();
    
    if (reportType === 'monthly') {
      for (let i = 0; i < 12; i++) {
        const date = subMonths(now, i);
        periods.push({
          value: format(date, 'yyyy-MM'),
          label: format(date, 'MMMM yyyy')
        });
      }
    } else {
      for (let i = 0; i < 5; i++) {
        const date = subYears(now, i);
        periods.push({
          value: format(date, 'yyyy'),
          label: format(date, 'yyyy')
        });
      }
    }
    
    return periods;
  };

  // Generate report data
  const generateReportData = (): ReportData => {
    let startDate: Date;
    let endDate: Date;
    
    if (reportType === 'monthly') {
      const [year, month] = selectedPeriod.split('-').map(Number);
      startDate = startOfMonth(new Date(year, month - 1));
      endDate = endOfMonth(new Date(year, month - 1));
    } else {
      const year = parseInt(selectedPeriod);
      startDate = startOfYear(new Date(year, 0));
      endDate = endOfYear(new Date(year, 0));
    }

    // Filter transactions for the period
    const periodTransactions = transactions.filter(t => {
      const transactionDate = new Date(t.date);
      return transactionDate >= startDate && transactionDate <= endDate;
    });

    // Calculate totals
    const totalIncome = periodTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = periodTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const netIncome = totalIncome - totalExpenses;

    // Top spending categories
    const categoryTotals = periodTransactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {} as Record<string, number>);

    const topCategories = Object.entries(categoryTotals)
      .map(([category, amount]) => ({
        category,
        amount,
        percentage: totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0
      }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5);

    // Budget performance
    const budgetPerformance = budgets.map(budget => {
      const categoryExpenses = periodTransactions
        .filter(t => t.type === 'expense' && t.category === budget.category)
        .reduce((sum, t) => sum + t.amount, 0);

      return {
        category: budget.category,
        budgeted: budget.amount,
        actual: categoryExpenses,
        variance: budget.amount - categoryExpenses
      };
    });

    // Account balances (current vs previous period)
    const accountBalances = accounts.map(account => {
      // For demo purposes, calculate a simple change
      const accountTransactions = periodTransactions.filter(t => t.accountId === account.id);
      const change = accountTransactions.reduce((sum, t) => {
        return sum + (t.type === 'income' ? t.amount : -t.amount);
      }, 0);

      return {
        account: account.name,
        balance: account.balance,
        change
      };
    });

    return {
      period: reportType === 'monthly' 
        ? format(startDate, 'MMMM yyyy')
        : format(startDate, 'yyyy'),
      totalIncome,
      totalExpenses,
      netIncome,
      topCategories,
      budgetPerformance,
      accountBalances
    };
  };

  const reportData = generateReportData();

  // Export functions
  const exportToCSV = async () => {
    setIsGenerating(true);
    try {
      const csvContent = generateCSVContent(reportData);
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `financial-report-${selectedPeriod}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error exporting CSV:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const exportToPDF = async () => {
    setIsGenerating(true);
    try {
      // For demo purposes, we'll create a simple text-based PDF content
      // In a real app, you'd use a library like jsPDF or react-pdf
      const pdfContent = generatePDFContent(reportData);
      const blob = new Blob([pdfContent], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `financial-report-${selectedPeriod}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error exporting PDF:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const generateCSVContent = (data: ReportData): string => {
    let csv = `Financial Report - ${data.period}\n\n`;
    
    csv += `Summary\n`;
    csv += `Total Income,${data.totalIncome}\n`;
    csv += `Total Expenses,${data.totalExpenses}\n`;
    csv += `Net Income,${data.netIncome}\n\n`;
    
    csv += `Top Categories\n`;
    csv += `Category,Amount,Percentage\n`;
    data.topCategories.forEach(cat => {
      csv += `${cat.category},${cat.amount},${cat.percentage.toFixed(1)}%\n`;
    });
    
    csv += `\nBudget Performance\n`;
    csv += `Category,Budgeted,Actual,Variance\n`;
    data.budgetPerformance.forEach(budget => {
      csv += `${budget.category},${budget.budgeted},${budget.actual},${budget.variance}\n`;
    });
    
    return csv;
  };

  const generatePDFContent = (data: ReportData): string => {
    let content = `FINANCIAL REPORT - ${data.period.toUpperCase()}\n`;
    content += `${'='.repeat(50)}\n\n`;
    
    content += `SUMMARY\n`;
    content += `-------\n`;
    content += `Total Income: ${formatCurrency(data.totalIncome)}\n`;
    content += `Total Expenses: ${formatCurrency(data.totalExpenses)}\n`;
    content += `Net Income: ${formatCurrency(data.netIncome)}\n\n`;
    
    content += `TOP SPENDING CATEGORIES\n`;
    content += `----------------------\n`;
    data.topCategories.forEach((cat, index) => {
      content += `${index + 1}. ${cat.category}: ${formatCurrency(cat.amount)} (${cat.percentage.toFixed(1)}%)\n`;
    });
    
    content += `\nBUDGET PERFORMANCE\n`;
    content += `------------------\n`;
    data.budgetPerformance.forEach(budget => {
      const status = budget.variance >= 0 ? 'Under Budget' : 'Over Budget';
      content += `${budget.category}: ${formatCurrency(budget.actual)} / ${formatCurrency(budget.budgeted)} (${status})\n`;
    });
    
    return content;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Financial Reports</h1>
          <p className="text-muted-foreground">
            Generate comprehensive financial reports and export them
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            onClick={exportToCSV}
            disabled={isGenerating}
            variant="outline"
            size="sm"
          >
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
          <Button
            onClick={exportToPDF}
            disabled={isGenerating}
            variant="outline"
            size="sm"
          >
            <FileText className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
        </div>
      </div>

      {/* Report Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Report Configuration
          </CardTitle>
          <CardDescription>
            Configure your report parameters
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Report Type</label>
              <Select value={reportType} onValueChange={(value: 'monthly' | 'yearly') => setReportType(value)}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="yearly">Yearly</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Period</label>
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {generatePeriods().map(period => (
                    <SelectItem key={period.value} value={period.value}>
                      {period.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Report Content */}
      <Tabs defaultValue="summary" className="space-y-4">
        <TabsList>
          <TabsTrigger value="summary">Summary</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
          <TabsTrigger value="budgets">Budget Performance</TabsTrigger>
          <TabsTrigger value="accounts">Account Changes</TabsTrigger>
        </TabsList>

        <TabsContent value="summary" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Income</CardTitle>
                <TrendingUp className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  {formatCurrency(reportData.totalIncome)}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
                <TrendingDown className="h-4 w-4 text-red-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">
                  {formatCurrency(reportData.totalExpenses)}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Net Income</CardTitle>
                <DollarSign className="h-4 w-4" />
              </CardHeader>
              <CardContent>
                <div className={`text-2xl font-bold ${reportData.netIncome >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {formatCurrency(reportData.netIncome)}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="categories" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Top Spending Categories</CardTitle>
              <CardDescription>
                Your highest expense categories for {reportData.period}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {reportData.topCategories.map((category, index) => (
                  <div key={category.category} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Badge variant="outline">{index + 1}</Badge>
                      <span className="font-medium">{category.category}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">{formatCurrency(category.amount)}</div>
                      <div className="text-sm text-muted-foreground">
                        {category.percentage.toFixed(1)}% of total
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="budgets" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Budget Performance</CardTitle>
              <CardDescription>
                How your actual spending compares to your budgets
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {reportData.budgetPerformance.map((budget) => (
                  <div key={budget.category} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{budget.category}</span>
                      <div className="text-right">
                        <div className="text-sm">
                          {formatCurrency(budget.actual)} / {formatCurrency(budget.budgeted)}
                        </div>
                        <Badge 
                          variant={budget.variance >= 0 ? "default" : "destructive"}
                          className="text-xs"
                        >
                          {budget.variance >= 0 ? 'Under' : 'Over'} by {formatCurrency(Math.abs(budget.variance))}
                        </Badge>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          budget.actual <= budget.budgeted ? 'bg-green-600' : 'bg-red-600'
                        }`}
                        style={{
                          width: `${Math.min((budget.actual / budget.budgeted) * 100, 100)}%`
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="accounts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Account Changes</CardTitle>
              <CardDescription>
                How your account balances changed during {reportData.period}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {reportData.accountBalances.map((account) => (
                  <div key={account.account} className="flex items-center justify-between">
                    <span className="font-medium">{account.account}</span>
                    <div className="text-right">
                      <div className="font-semibold">{formatCurrency(account.balance)}</div>
                      <div className={`text-sm ${account.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {account.change >= 0 ? '+' : ''}{formatCurrency(account.change)} this period
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}