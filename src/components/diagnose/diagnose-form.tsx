'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Upload, X, Leaf, Bug, FlaskConical, Heart, Loader2, Stethoscope } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

type DiagnosisResult = {
  plant: string;
  disease: string;
  confidence: number;
  severity: 'Low' | 'Medium' | 'High';
  organicTreatment: string;
  chemicalTreatment: string;
};

export function DiagnoseForm() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<DiagnosisResult | null>(null);

  const plantImage = PlaceHolderImages.find((p) => p.id === 'plant-2');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
      setResult(null);
    }
  };

  const handleDiagnose = () => {
    if (!file) return;
    setIsLoading(true);
    // Simulate AI diagnosis
    setTimeout(() => {
      setResult({
        plant: 'Tomato',
        disease: 'Early Blight',
        confidence: 95.4,
        severity: 'High',
        organicTreatment: 'Apply a solution of baking soda and water. Remove and destroy affected leaves to prevent spread.',
        chemicalTreatment: 'Use fungicides containing chlorothalonil or mancozeb. Follow label instructions carefully.',
      });
      setIsLoading(false);
    }, 2000);
  };

  const handleRemoveImage = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
  };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Upload Plant Image</CardTitle>
          <CardDescription>
            Capture or upload an image of the affected plant for AI analysis.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="relative aspect-video w-full rounded-lg border-2 border-dashed border-muted-foreground/30 flex items-center justify-center overflow-hidden">
              {preview ? (
                <>
                  <Image src={preview} alt="Plant preview" fill className="object-cover" />
                  <Button
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2 z-10"
                    onClick={handleRemoveImage}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </>
              ) : (
                <div className="text-center text-muted-foreground p-4">
                  <Upload className="mx-auto h-12 w-12" />
                  <p className="mt-2">Click to upload or drag and drop</p>
                  <p className="text-xs">SVG, PNG, JPG or GIF (max. 800x400px)</p>
                </div>
              )}
               <Input
                id="picture"
                type="file"
                className="absolute inset-0 z-20 h-full w-full cursor-pointer opacity-0"
                onChange={handleFileChange}
                accept="image/*"
              />
            </div>
            
            <Button onClick={handleDiagnose} disabled={!file || isLoading} className="w-full">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Diagnosing...
                </>
              ) : (
                'Diagnose Plant'
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className={result || isLoading ? 'opacity-100' : 'opacity-50'}>
        <CardHeader>
          <CardTitle>Diagnosis Result</CardTitle>
          <CardDescription>AI-powered analysis of your plant's health.</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && (
             <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                <Loader2 className="h-10 w-10 animate-spin text-primary"/>
                <p className="mt-4">Analyzing image...</p>
             </div>
          )}
          {result && (
            <div className="space-y-6">
              <div>
                <Label>Plant Type</Label>
                <p className="font-semibold text-lg">{result.plant}</p>
              </div>
              <div>
                <Label>Detected Disease</Label>
                <p className="font-semibold text-lg text-destructive">{result.disease}</p>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <Label>Confidence Score</Label>
                  <span className="font-semibold">{result.confidence}%</span>
                </div>
                <Progress value={result.confidence} />
              </div>

              <div className="flex justify-between items-center">
                <Label>Severity</Label>
                <Badge variant="destructive">{result.severity}</Badge>
              </div>
              
              <Separator />

              <div className="space-y-4">
                <h3 className="font-semibold flex items-center gap-2"><Leaf className="text-green-600"/> Organic Solution</h3>
                <p className="text-sm text-muted-foreground">{result.organicTreatment}</p>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold flex items-center gap-2"><FlaskConical className="text-blue-600"/> Chemical Solution</h3>
                <p className="text-sm text-muted-foreground">{result.chemicalTreatment}</p>
              </div>
              
              <Separator />

              <div className="flex gap-2">
                <Button variant="outline" className="w-full"><Bug className="mr-2 h-4 w-4" /> Report False ID</Button>
                <Button variant="outline" className="w-full"><Heart className="mr-2 h-4 w-4" /> Save to Favorites</Button>
              </div>

            </div>
          )}
           {!result && !isLoading && (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground text-center">
              <Stethoscope className="h-12 w-12" />
              <p className="mt-4">Upload an image and click "Diagnose Plant" to see the results here.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
