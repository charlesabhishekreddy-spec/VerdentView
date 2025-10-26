'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChartTooltipContent, ChartTooltip, ChartContainer } from '@/components/ui/chart';

const chartData = [
  { month: 'January', disease: 186 },
  { month: 'February', disease: 305 },
  { month: 'March', disease: 237 },
  { month: 'April', disease: 73 },
  { month: 'May', disease: 209 },
  { month: 'June', disease: 214 },
];

const chartConfig = {
  disease: {
    label: 'Disease Detections',
    color: 'hsl(var(--primary))',
  },
};

export function DiseaseFrequencyChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Disease Frequency</CardTitle>
        <CardDescription>Monthly disease detections in your crops.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
                    <YAxis />
                    <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                    <Bar dataKey="disease" fill="var(--color-disease)" radius={4} />
                </BarChart>
            </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
