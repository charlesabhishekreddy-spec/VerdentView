'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { useState } from 'react';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { mockCrops } from '@/lib/data';
import {
  fertilizerRecommendation,
  FertilizerRecommendationOutput,
} from '@/ai/flows/fertilizer-recommendation';
import { Loader2, TestTube2, ChevronsRight, Leaf, Info } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';

const formSchema = z.object({
  cropType: z.string().min(1, 'Please select a crop type.'),
  soilData: z.string().min(1, 'Please describe your soil.'),
  growthStage: z.string().min(1, 'Please select a growth stage.'),
});

const growthStages = ['Seedling', 'Vegetative', 'Flowering', 'Fruiting'];

export function PlannerForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<FertilizerRecommendationOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      cropType: '',
      soilData: '',
      growthStage: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const recommendation = await fertilizerRecommendation(values);
      setResult(recommendation);
    } catch (error) {
      console.error('Error getting fertilizer recommendation:', error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to get a recommendation. Please try again."
      })
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Fertilizer Details</CardTitle>
          <CardDescription>Provide details about your crop and soil for a recommendation.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="cropType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Crop Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a crop" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {mockCrops.map((crop) => (
                          <SelectItem key={crop.id} value={crop.name}>
                            {crop.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="growthStage"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Growth Stage</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select growth stage" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {growthStages.map((stage) => (
                          <SelectItem key={stage} value={stage}>
                            {stage}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="soilData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Soil Data</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., pH 6.5, moist, clay-like with low nitrogen"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  'Get Recommendation'
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      <Card className={result || isLoading ? 'opacity-100' : 'opacity-50'}>
        <CardHeader>
          <CardTitle>AI Recommendation</CardTitle>
          <CardDescription>Optimal fertilizer plan for your crop.</CardDescription>
        </CardHeader>
        <CardContent>
           {isLoading && (
             <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                <Loader2 className="h-10 w-10 animate-spin text-primary"/>
                <p className="mt-4">Calculating best N-P-K ratio...</p>
             </div>
          )}
          {result && (
            <div className="space-y-6">
                <div className="rounded-lg bg-primary/10 p-4">
                    <h3 className="font-semibold flex items-center gap-2 mb-2"><TestTube2 className="text-primary"/> Recommended N-P-K Ratio</h3>
                    <p className="text-2xl font-bold text-primary text-center tracking-wider">{result.recommendedNPKRatio}</p>
                </div>
                
                <div className="rounded-lg border p-4">
                    <h3 className="font-semibold flex items-center gap-2 mb-2"><Leaf className="text-accent"/> Recommended Fertilizer Type</h3>
                    <p className="text-sm text-muted-foreground">{result.recommendedFertilizerType}</p>
                </div>

                <div className="rounded-lg border p-4">
                    <h3 className="font-semibold flex items-center gap-2 mb-2"><Info className="text-blue-500"/> Additional Tips</h3>
                    <p className="text-sm text-muted-foreground whitespace-pre-wrap">{result.additionalTips}</p>
                </div>
            </div>
          )}
           {!result && !isLoading && (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground text-center">
              <FlaskConical className="h-12 w-12" />
              <p className="mt-4">Fill out the form to get your personalized fertilizer recommendation.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
