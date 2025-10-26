import { PageHeader } from '@/components/page-header';
import { Timeline } from '@/components/crop-plan/timeline';

export default function CropPlanPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Crop Timeline Generator"
        description="Get a personalized, step-by-step guide for your crops from seed to harvest."
      />
      <Timeline />
    </div>
  );
}
