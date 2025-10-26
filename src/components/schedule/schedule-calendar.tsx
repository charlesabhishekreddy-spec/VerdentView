'use client';

import { useState } from 'react';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { mockTasks } from '@/lib/data';
import type { Task } from '@/lib/types';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { format } from 'date-fns';

const badgeColors = {
  'Watering': 'bg-blue-500 hover:bg-blue-600',
  'Fertilizing': 'bg-yellow-500 hover:bg-yellow-600',
  'Pest Control': 'bg-red-500 hover:bg-red-600',
  'Pruning': 'bg-purple-500 hover:bg-purple-600',
  'Harvesting': 'bg-green-500 hover:bg-green-600',
};

export function ScheduleCalendar() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [tasks, setTasks] = useState<Task[]>(mockTasks);

  const selectedDayTasks = tasks.filter(
    (task) =>
      date &&
      task.date.getFullYear() === date.getFullYear() &&
      task.date.getMonth() === date.getMonth() &&
      task.date.getDate() === date.getDate()
  );

  const handleTaskCompletion = (taskId: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <div className="grid gap-8 md:grid-cols-3">
      <Card className="md:col-span-2">
        <CardContent className="p-0">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="p-4"
            modifiers={{
                // @ts-ignore
                hasTask: tasks.map(t => t.date)
            }}
            modifiersStyles={{
                hasTask: {
                    position: 'relative',
                }
            }}
            components={{
                DayContent: (props) => {
                    const hasTask = tasks.some(t => format(t.date, 'yyyy-MM-dd') === format(props.date, 'yyyy-MM-dd'));
                    return <div className="relative h-full w-full flex items-center justify-center">
                        {props.date.getDate()}
                        {hasTask && <div className="absolute bottom-1 h-1 w-1 rounded-full bg-primary" />}
                    </div>;
                }
            }}
          />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
                <CardTitle>Tasks for</CardTitle>
                <CardDescription>
                {date ? format(date, 'MMMM d, yyyy') : 'No date selected'}
                </CardDescription>
            </div>
            <Button size="icon" variant="ghost">
                <PlusCircle className="h-5 w-5"/>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {selectedDayTasks.length > 0 ? (
              selectedDayTasks.map((task) => (
                <div key={task.id} className="flex items-center gap-4 rounded-md border p-3">
                  <Checkbox
                    id={`task-${task.id}`}
                    checked={task.completed}
                    onCheckedChange={() => handleTaskCompletion(task.id)}
                  />
                  <label
                    htmlFor={`task-${task.id}`}
                    className={`flex-1 text-sm font-medium leading-none ${
                      task.completed ? 'line-through text-muted-foreground' : ''
                    }`}
                  >
                    {task.title}
                  </label>
                  <Badge className={`${badgeColors[task.type]}`}>{task.type}</Badge>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground text-center pt-8">No tasks for this day.</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
