import type { Metadata } from 'next';
import Analytics from '@/components/Analytics';

export const metadata: Metadata = {
  title: 'Analytics - Personal Finance',
  description: 'View detailed analytics and insights about your financial data',
};

export default function AnalyticsPage() {
  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground">
          Analyze your spending patterns and financial trends
        </p>
      </div>
      <Analytics />
    </div>
  );
}