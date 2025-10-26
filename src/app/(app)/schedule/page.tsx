import { PageHeader } from '@/components/page-header';
import { ScheduleCalendar } from '@/components/schedule/schedule-calendar';

export default function SchedulePage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Farming Schedule"
        description="Manage your farming tasks and never miss an important activity."
      />
      <ScheduleCalendar />
    </div>
  );
}
