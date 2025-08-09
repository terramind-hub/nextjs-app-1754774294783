import type { Metadata } from 'next';
import ReportsManager from '@/components/ReportsManager';

export const metadata: Metadata = {
  title: 'Reports - Personal Finance',
  description: 'Monthly and yearly financial reports with export functionality',
};

export default function ReportsPage() {
  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
        <p className="text-muted-foreground">
          Generate and export detailed financial reports
        </p>
      </div>
      <ReportsManager />
    </div>
  );
}