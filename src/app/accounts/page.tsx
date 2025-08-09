import type { Metadata } from 'next';
import AccountManager from '@/components/AccountManager';

export const metadata: Metadata = {
  title: 'Accounts | Personal Finance',
  description: 'Manage your bank accounts and credit cards',
};

export default function AccountsPage() {
  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Accounts</h1>
        <p className="text-muted-foreground">
          Manage your bank accounts, credit cards, and other financial accounts
        </p>
      </div>
      <AccountManager />
    </div>
  );
}