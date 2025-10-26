'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Upload, X, Leaf, Bug, FlaskConical, Heart, Loader2, Stethoscope, Camera, DiscAlbum } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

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
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean>();
  const [activeTab, setActiveTab] = useState('upload');

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (activeTab === 'camera') {
      const getCameraPermission = async () => {
        try {
          // ensure that we have permissions to use the camera
          const stream = await navigator.mediaDevices.getUserMedia({ video: true });
          setHasCameraPermission(true);

          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        } catch (error) {
          console.error('Error accessing camera:', error);
          setHasCameraPermission(false);
          toast({
            variant: 'destructive',
            title: 'Camera Access Denied',
            description: 'Please enable camera permissions in your browser settings to use this feature.',
          });
        }
      };
      getCameraPermission();

      return () => {
        // Stop camera stream when component unmounts or tab changes
        if (videoRef.current && videoRef.current.srcObject) {
          const stream = videoRef.current.srcObject as MediaStream;
          stream.getTracks().forEach(track => track.stop());
        }
      }
    }
  }, [activeTab, toast]);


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

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        const dataUrl = canvas.toDataURL('image/png');
        setPreview(dataUrl);

        canvas.toBlob(blob => {
          if (blob) {
            setFile(new File([blob], 'capture.png', { type: 'image/png' }));
          }
        }, 'image/png');
        setResult(null);
      }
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
          <Tabs value={activeTab} onValueChange={setActiveTab}>
             <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="upload"><Upload className="mr-2 h-4 w-4"/>Upload</TabsTrigger>
                <TabsTrigger value="camera"><Camera className="mr-2 h-4 w-4"/>Camera</TabsTrigger>
              </TabsList>
              <TabsContent value="upload">
                <div className="relative mt-4 aspect-video w-full rounded-lg border-2 border-dashed border-muted-foreground/30 flex items-center justify-center overflow-hidden">
                {preview ? (
                  <>
                    <Image src={preview} alt="Plant preview" fill className="object-cover" />
                  </>
                ) : (
                  <div className="text-center text-muted-foreground p-4">
                    <Upload className="mx-auto h-12 w-12" />
                    <p className="mt-2">Click to upload or drag and drop</p>
                    <p className="text-xs">PNG, JPG or GIF</p>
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
            </TabsContent>
            <TabsContent value="camera">
                <div className="relative mt-4 aspect-video w-full rounded-lg border-2 border-dashed border-muted-foreground/30 flex items-center justify-center overflow-hidden">
                    {preview && activeTab === 'camera' ? (
                       <Image src={preview} alt="Plant preview" fill className="object-cover" />
                    ) : (
                       <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
                    )}
                </div>
                 {hasCameraPermission === false && activeTab === 'camera' && (
                    <Alert variant="destructive" className="mt-4">
                      <AlertTitle>Camera Access Required</AlertTitle>
                      <AlertDescription>
                        Please allow camera access in your browser to use this feature.
                      </AlertDescription>
                    </Alert>
                )}
                 <canvas ref={canvasRef} className="hidden" />
            </TabsContent>
          </Tabs>

          <div className="space-y-4 mt-4">
             {preview && (
              <Button
                variant="destructive"
                className="w-full"
                onClick={handleRemoveImage}
              >
                <X className="mr-2 h-4 w-4" />
                Remove Image
              </Button>
            )}

            {activeTab === 'camera' && hasCameraPermission && !preview && (
              <Button onClick={handleCapture} className="w-full">
                <DiscAlbum className="mr-2 h-4 w-4" />
                Capture Photo
              </Button>
            )}
            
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
