'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { mockCrops, mockCropTimelines } from '@/lib/data';
import type { CropTimeline, CropTimelineStep } from '@/lib/types';
import { Sprout } from 'lucide-react';

export function Timeline() {
  const [selectedCrop, setSelectedCrop] = useState<string>(mockCrops[0].id);
  const [timeline, setTimeline] = useState<CropTimeline | undefined>(
    mockCropTimelines.find((t) => t.cropId === selectedCrop)
  );

  const handleCropChange = (cropId: string) => {
    setSelectedCrop(cropId);
    setTimeline(mockCropTimelines.find((t) => t.cropId === cropId));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Generate Crop Timeline</CardTitle>
        <CardDescription>
          Select a crop to generate a customized week-by-week growth and care plan.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="max-w-xs">
          <Select value={selectedCrop} onValueChange={handleCropChange}>
            <SelectTrigger>
              <SelectValue placeholder="Select a crop" />
            </SelectTrigger>
            <SelectContent>
              {mockCrops.map((crop) => (
                <SelectItem key={crop.id} value={crop.id}>
                  {crop.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {timeline ? (
          <Accordion type="single" collapsible className="w-full">
            {timeline.timeline.map((step: CropTimelineStep, index) => (
              <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger>
                  <div className="flex items-center gap-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                      {step.week}
                    </div>
                    <span className='font-semibold'>Week {step.week}: {step.title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pl-16 text-muted-foreground">
                  {step.description}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        ) : (
          <div className="flex flex-col items-center justify-center text-center text-muted-foreground py-16">
            <Sprout className="h-12 w-12" />
            <p className="mt-4">Select a crop to see its timeline.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
