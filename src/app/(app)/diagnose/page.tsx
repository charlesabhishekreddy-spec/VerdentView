import { PageHeader } from '@/components/page-header';
import { DiagnoseForm } from '@/components/diagnose/diagnose-form';

export default function DiagnosePage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="AI Plant Diagnosis"
        description="Get instant, accurate plant disease identification and treatment advice."
      />
      <DiagnoseForm />
    </div>
  );
}
