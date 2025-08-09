import type { Metadata } from 'next';
import TransactionManager from '@/components/TransactionManager';

export const metadata: Metadata = {
  title: 'Transactions | Personal Finance',
  description: 'Manage your financial transactions, track income and expenses',
};

export default function TransactionsPage() {
  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Transactions</h1>
        <p className="text-muted-foreground">
          Track and manage your income and expenses
        </p>
      </div>
      <TransactionManager />
    </div>
  );
}