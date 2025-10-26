import { PageHeader } from '@/components/page-header';
import { StatsCards } from '@/components/dashboard/stats-cards';
import { DiseaseFrequencyChart } from '@/components/dashboard/disease-frequency-chart';
import { CropPerformanceChart } from '@/components/dashboard/crop-performance-chart';
import { RecentDiagnoses } from '@/components/dashboard/recent-diagnoses';

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Welcome Back, Farmer!"
        description="Here’s a snapshot of your farm’s health and activities."
      />
      <StatsCards />
      <div className="grid gap-8 lg:grid-cols-2">
        <DiseaseFrequencyChart />
        <CropPerformanceChart />
      </div>
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RecentDiagnoses />
        </div>
        {/* Placeholder for another component */}
      </div>
    </div>
  );
}
