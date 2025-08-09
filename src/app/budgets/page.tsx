import type { Metadata } from 'next';
import BudgetManager from '@/components/BudgetManager';

export const metadata: Metadata = {
  title: 'Budgets - Personal Finance',
  description: 'Manage your budgets and track spending against your financial goals',
};

export default function BudgetsPage() {
  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Budget Management</h1>
        <p className="text-muted-foreground">
          Create and monitor budgets to stay on track with your financial goals
        </p>
      </div>
      <BudgetManager />
    </div>
  );
}