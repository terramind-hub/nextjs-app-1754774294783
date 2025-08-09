import type { Metadata } from 'next';
import Dashboard from '@/components/Dashboard';

export const metadata: Metadata = {
  title: 'Personal Finance Dashboard',
  description: 'Manage your finances with comprehensive tracking and analytics',
};

export default function HomePage() {
  return (
    <div className="container mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Financial Dashboard</h1>
        <p className="text-muted-foreground">
          Get an overview of your financial health and recent activity
        </p>
      </div>
      <Dashboard />
    </div>
  );
}