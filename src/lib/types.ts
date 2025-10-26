export type Diagnosis = {
  id: string;
  plant: string;
  disease: string;
  date: string;
  imageUrl: string;
  imageHint: string;
  confidence: number;
  severity: 'Low' | 'Medium' | 'High';
};

export type Task = {
  id: string;
  title: string;
  type: 'Watering' | 'Fertilizing' | 'Pest Control' | 'Pruning' | 'Harvesting';
  date: Date;
  completed: boolean;
};

export type Crop = {
  id: string;
  name: string;
};

export type CropTimelineStep = {
  week: number;
  title: string;
  description: string;
};

export type CropTimeline = {
  cropId: string;
  timeline: CropTimelineStep[];
};
