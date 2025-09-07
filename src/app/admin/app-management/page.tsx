
'use client';

import { useState, useRef, ChangeEvent, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { storage } from '@/lib/firebase';
import { ref, uploadBytesResumable, getDownloadURL, getMetadata, UploadTaskSnapshot } from 'firebase/storage';
import { UploadCloud, Smartphone, Download, Loader2, CheckCircle, File } from 'lucide-react';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';

export default function AppManagementPage() {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState('');
  const [currentApkInfo, setCurrentApkInfo] = useState<{name: string, size: number} | null>(null);
  const [isLoadingInfo, setIsLoadingInfo] = useState(true);

  const apkStoragePath = 'apks/app-release.apk';

  const fetchCurrentApkInfo = async () => {
     setIsLoadingInfo(true);
      try {
        const storageRef = ref(storage, apkStoragePath);
        const metadata = await getMetadata(storageRef);
        const url = await getDownloadURL(storageRef);
        setCurrentApkInfo({name: metadata.name, size: metadata.size});
        setDownloadUrl(url);
      } catch (error: any) {
        if (error.code === 'storage/object-not-found') {
             setCurrentApkInfo(null);
             setDownloadUrl('');
        } else {
             console.error("Error fetching APK info: ", error);
             toast({ variant: 'destructive', title: 'Error', description: 'Could not fetch current app information.' });
        }
      } finally {
        setIsLoadingInfo(false);
      }
  }

  useEffect(() => {
    fetchCurrentApkInfo();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === 'application/vnd.android.package-archive') {
      setSelectedFile(file);
    } else {
      setSelectedFile(null);
      toast({
        variant: 'destructive',
        title: 'Invalid File Type',
        description: 'Please select a valid .apk file.',
      });
    }
  };

  const handleUpload = () => {
    if (!selectedFile) return;

    setIsUploading(true);
    setUploadProgress(0);

    const storageRef = ref(storage, apkStoragePath);
    const uploadTask = uploadBytesResumable(storageRef, selectedFile);

    uploadTask.on(
      'state_changed',
      (snapshot: UploadTaskSnapshot) => {
        switch (snapshot.state) {
            case 'running':
                const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                setUploadProgress(progress);
                break;
        }
      },
      (error) => {
        console.error('Upload failed:', error);
        toast({
          variant: 'destructive',
          title: 'Upload Failed',
          description: 'Something went wrong during the upload. Please try again.',
        });
        setIsUploading(false);
      },
      () => {
        getDownloadURL(uploadTask.snapshot.ref).then((url) => {
          setDownloadUrl(url);
          toast({
            title: 'Upload Successful',
            description: 'Your app has been successfully uploaded.',
          });
          setIsUploading(false);
          setSelectedFile(null);
          fetchCurrentApkInfo(); // Refresh the displayed info
        });
      }
    );
  };
  
  const formatBytes = (bytes: number, decimals = 2) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">App Management</h1>
      <Card>
        <CardHeader>
          <CardTitle>Upload Android App (APK)</CardTitle>
          <CardDescription>
            Upload a new version of your Android application. This will replace the current live version.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div
            className="relative w-full border-2 border-dashed border-muted-foreground/50 rounded-lg p-8 flex flex-col justify-center items-center text-center cursor-pointer hover:bg-muted/50 transition-colors"
            onClick={() => fileInputRef.current?.click()}
          >
            <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept=".apk" />
            {selectedFile ? (
                 <div className="flex flex-col items-center gap-2">
                    <File className="h-12 w-12 text-primary"/>
                    <p className="font-semibold">{selectedFile.name}</p>
                    <p className="text-sm text-muted-foreground">{formatBytes(selectedFile.size)}</p>
                 </div>
            ) : (
                <>
                    <UploadCloud className="h-12 w-12 text-muted-foreground" />
                    <p className="mt-2 text-muted-foreground">Click or drag to upload an APK file</p>
                    <p className="text-xs text-muted-foreground/80">File must be in .apk format</p>
                </>
            )}
          </div>
          {isUploading && (
            <div className="space-y-2">
                <Progress value={uploadProgress} />
                <p className="text-sm text-muted-foreground text-center">{Math.round(uploadProgress)}% uploaded</p>
            </div>
          )}
        </CardContent>
        <CardFooter>
          <Button onClick={handleUpload} disabled={!selectedFile || isUploading}>
            {isUploading ? (
                <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Uploading...
                </>
            ): (
                <>
                    <Smartphone className="mr-2 h-4 w-4" />
                    Upload & Publish
                </>
            )}
          </Button>
        </CardFooter>
      </Card>
      
       <Card>
        <CardHeader>
          <CardTitle>Current Live App</CardTitle>
          <CardDescription>
            This is the version currently available for users to download.
          </CardDescription>
        </CardHeader>
        <CardContent>
            {isLoadingInfo ? (
                <div className="flex items-center space-x-4">
                    <Skeleton className="h-12 w-12 rounded-full" />
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-[250px]" />
                        <Skeleton className="h-4 w-[200px]" />
                    </div>
                </div>
            ) : currentApkInfo ? (
                 <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <CheckCircle className="h-10 w-10 text-green-500" />
                        <div>
                            <p className="font-semibold">app-release.apk</p>
                            <p className="text-sm text-muted-foreground">Size: {formatBytes(currentApkInfo.size)}</p>
                        </div>
                    </div>
                     <Button asChild variant="secondary">
                        <Link href={downloadUrl} target="_blank" rel="noopener noreferrer">
                            <Download className="mr-2 h-4 w-4"/>
                            Download APK
                        </Link>
                    </Button>
                </div>
            ) : (
                <p className="text-muted-foreground">No app has been uploaded yet.</p>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
