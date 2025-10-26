import type { Diagnosis, Task, Crop, CropTimeline } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const diagnosisImage1 = PlaceHolderImages.find(p => p.id === 'recent-diagnosis-1');
const diagnosisImage2 = PlaceHolderImages.find(p => p.id === 'recent-diagnosis-2');
const diagnosisImage3 = PlaceHolderImages.find(p => p.id === 'recent-diagnosis-3');

export const mockDiagnoses: Diagnosis[] = [
  {
    id: 'd1',
    plant: 'Tomato',
    disease: 'Early Blight',
    date: '2024-07-20',
    imageUrl: diagnosisImage1?.imageUrl || '',
    imageHint: diagnosisImage1?.imageHint || '',
    confidence: 0.95,
    severity: 'High',
  },
  {
    id: 'd2',
    plant: 'Corn',
    disease: 'Healthy',
    date: '2024-07-19',
    imageUrl: diagnosisImage2?.imageUrl || '',
    imageHint: diagnosisImage2?.imageHint || '',
    confidence: 0.99,
    severity: 'Low',
  },
  {
    id: 'd3',
    plant: 'Strawberry',
    disease: 'Powdery Mildew',
    date: '2024-07-18',
    imageUrl: diagnosisImage3?.imageUrl || '',
    imageHint: diagnosisImage3?.imageHint || '',
    confidence: 0.88,
    severity: 'Medium',
  },
];

export const mockTasks: Task[] = [
    { id: 't1', title: 'Water tomato plants', type: 'Watering', date: new Date(), completed: false },
    { id: 't2', title: 'Fertilize corn fields', type: 'Fertilizing', date: new Date(new Date().setDate(new Date().getDate() + 2)), completed: false },
    { id: 't3', title: 'Apply pest control to strawberries', type: 'Pest Control', date: new Date(new Date().setDate(new Date().getDate() + 5)), completed: false },
];

export const mockCrops: Crop[] = [
  { id: 'tomato', name: 'Tomato' },
  { id: 'corn', name: 'Corn' },
  { id: 'strawberry', name: 'Strawberry' },
  { id: 'potato', name: 'Potato' },
];

export const mockCropTimelines: CropTimeline[] = [
  {
    cropId: 'tomato',
    timeline: [
      { week: 1, title: 'Seed Preparation', description: 'Prepare tomato seeds for germination. Keep them in a warm, moist environment.' },
      { week: 2, title: 'Sowing', description: 'Sow seeds in nutrient-rich soil. Ensure proper spacing and depth.' },
      { week: 4, title: 'First Fertilization', description: 'Apply a balanced N-P-K fertilizer to support early growth.' },
      { week: 8, title: 'Pest Control', description: 'Monitor for common pests like aphids and apply organic pesticides if necessary.' },
      { week: 12, title: 'Harvesting', description: 'Begin harvesting ripe tomatoes. Check for color and firmness.' },
    ]
  },
  {
    cropId: 'corn',
    timeline: [
      { week: 1, title: 'Soil Preparation', description: 'Prepare the soil by tilling and adding compost. Ensure good drainage.' },
      { week: 2, title: 'Planting', description: 'Plant corn seeds in rows. Water thoroughly after planting.' },
      { week: 6, title: 'Nitrogen Boost', description: 'Side-dress with a high-nitrogen fertilizer when plants are about knee-high.' },
      { week: 10, title: 'Watering', description: 'Ensure consistent watering, especially during pollination.' },
      { week: 16, title: 'Harvesting', description: 'Harvest when the silks have turned brown and kernels are milky.' },
    ]
  },
];
