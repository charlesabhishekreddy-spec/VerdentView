import { PageHeader } from '@/components/page-header';
import { PlannerForm } from '@/components/fertilizer/planner-form';

export default function FertilizerPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Fertilizer Planner"
        description="Get AI-powered fertilizer recommendations to boost your crop yield."
      />
      <PlannerForm />
    </div>
  );
}
