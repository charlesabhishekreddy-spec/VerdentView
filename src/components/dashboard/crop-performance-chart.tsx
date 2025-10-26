'use client';

import { Line, LineChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChartTooltipContent, ChartTooltip, ChartContainer } from '@/components/ui/chart';


const chartData = [
  { date: '2024-01', performance: 65 },
  { date: '2024-02', performance: 72 },
  { date: '2024-03', performance: 80 },
  { date: '2024-04', performance: 85 },
  { date: '2024-05', performance: 78 },
  { date: '2024-06', performance: 88 },
  { date: '2024-07', performance: 92 },
];

const chartConfig = {
    performance: {
        label: "Performance",
        color: "hsl(var(--accent))",
    }
}

export function CropPerformanceChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Crop Performance</CardTitle>
        <CardDescription>
          Overall performance index of your crops over the past months.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} fontSize={12}/>
                <YAxis domain={[50, 100]}/>
                <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                <Line
                    dataKey="performance"
                    type="monotone"
                    stroke="var(--color-performance)"
                    strokeWidth={2}
                    dot={true}
                />
            </LineChart>
            </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
