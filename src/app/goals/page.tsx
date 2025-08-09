import type { Metadata } from 'next';
import GoalsManager from '@/components/GoalsManager';

export const metadata: Metadata = {
  title: 'Financial Goals | Personal Finance',
  description: 'Track and manage your financial goals and savings progress',
};

export default function GoalsPage() {
  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Financial Goals</h1>
        <p className="text-muted-foreground">
          Set and track your financial goals to achieve your dreams
        </p>
      </div>
      <GoalsManager />
    </div>
  );
}