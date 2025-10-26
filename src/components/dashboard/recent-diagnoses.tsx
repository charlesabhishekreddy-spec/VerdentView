import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { mockDiagnoses } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function RecentDiagnoses() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Diagnoses</CardTitle>
        <CardDescription>A log of the most recent plant health scans.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockDiagnoses.map((diagnosis) => (
            <div key={diagnosis.id} className="flex items-center gap-4">
              <Image
                src={diagnosis.imageUrl}
                alt={diagnosis.plant}
                width={64}
                height={64}
                className="rounded-lg object-cover"
                data-ai-hint={diagnosis.imageHint}
              />
              <div className="flex-1">
                <p className="font-semibold">{diagnosis.plant}</p>
                <p className="text-sm text-muted-foreground">{diagnosis.disease}</p>
              </div>
              <div className="text-right">
                <Badge variant={diagnosis.disease === 'Healthy' ? 'default' : 'destructive'} className={diagnosis.disease === 'Healthy' ? 'bg-green-600' : ''}>
                  {diagnosis.severity}
                </Badge>
                <p className="text-xs text-muted-foreground mt-1">{diagnosis.date}</p>
              </div>
            </div>
          ))}
        </div>
        <Button variant="outline" className="w-full mt-4">
          View All Diagnoses
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  );
}
