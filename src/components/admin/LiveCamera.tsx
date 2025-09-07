'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Camera, ArrowLeft, Loader2 } from 'lucide-react';
import { Card, CardContent } from '../ui/card';

interface LiveCameraProps {
  onPhotoTaken: (dataUri: string) => void;
  onBack: () => void;
}

export default function LiveCamera({ onPhotoTaken, onBack }: LiveCameraProps) {
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);

  useEffect(() => {
    const getCameraPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied / कैमरा एक्सेस अस्वीकृत',
          description: 'Please enable camera permissions in your browser settings. / कृपया अपनी ब्राउज़र सेटिंग्स में कैमरा अनुमतियों को सक्षम करें।',
        });
      }
    };

    getCameraPermission();

    return () => {
        // Stop camera stream when component unmounts
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
        }
    }
  }, [toast]);

  const handleCapture = () => {
    if (!videoRef.current || !canvasRef.current) return;
    setIsCapturing(true);
    
    const video = videoRef.current;
    const canvas = canvasRef.current;
    
    // Set canvas dimensions to match video
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    const context = canvas.getContext('2d');
    if (!context) {
        toast({ variant: 'destructive', title: 'Could not process image.'});
        setIsCapturing(false);
        return;
    };

    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUri = canvas.toDataURL('image/jpeg');
    
    onPhotoTaken(dataUri);
  };

  return (
    <Card className="max-w-4xl mx-auto">
        <CardContent className="p-4">
            <div className="relative aspect-video w-full bg-muted rounded-lg overflow-hidden">
                <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
                <canvas ref={canvasRef} className="hidden" />
                {hasCameraPermission === false && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center bg-black/50 p-4">
                        <Camera className="h-12 w-12 text-destructive" />
                        <h2 className="mt-4 text-xl font-semibold text-primary-foreground">Camera Access Required / कैमरा एक्सेस आवश्यक</h2>
                        <p className="mt-2 text-sm text-primary-foreground/80">Please allow camera access in your browser to use this feature. / इस सुविधा का उपयोग करने के लिए कृपया अपने ब्राउज़र में कैमरा एक्सेस की अनुमति दें।</p>
                    </div>
                )}
                 {isCapturing && (
                    <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center rounded-lg">
                      <Loader2 className="h-10 w-10 text-primary-foreground animate-spin" />
                      <p className="text-primary-foreground mt-2">Processing... / प्रसंस्करण हो रहा है...</p>
                    </div>
                  )}
            </div>
            <div className="mt-4 flex justify-between items-center">
                 <Button variant="outline" onClick={onBack} disabled={isCapturing}>
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back / वापस
                 </Button>
                 <Button onClick={handleCapture} disabled={hasCameraPermission !== true || isCapturing}>
                    <Camera className="mr-2 h-4 w-4" /> Capture Photo / तस्वीर खींचिये
                 </Button>
            </div>
        </CardContent>
    </Card>
  );
}

    