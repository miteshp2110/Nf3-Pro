import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload as UploadIcon, Image, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Upload = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const { toast } = useToast();

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpload = () => {
    if (!selectedFile) {
      toast({
        title: "No file selected",
        description: "Please select a scoresheet image to upload",
        variant: "destructive",
      });
      return;
    }

    // Mock upload - will be replaced with real OCR processing
    toast({
      title: "Upload successful",
      description: "Your scoresheet is being processed",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Upload Scoresheet</h1>
          <p className="text-muted-foreground">
            Upload a photo of your handwritten scoresheet and we'll automatically convert it to PGN
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-6">Scoresheet Image</h2>
            
            <div className="space-y-6">
              <div>
                <Label htmlFor="tournament">Tournament</Label>
                <Input id="tournament" placeholder="Enter tournament name" className="mt-2" />
              </div>

              <div>
                <Label htmlFor="round">Round</Label>
                <Input id="round" type="number" placeholder="Enter round number" className="mt-2" />
              </div>

              <div>
                <Label>Upload Scoresheet Photo</Label>
                <div className="mt-2 border-2 border-dashed rounded-lg p-8 text-center hover:border-accent transition-colors cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <UploadIcon className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                    <p className="text-sm text-muted-foreground">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">
                      PNG, JPG up to 10MB
                    </p>
                  </label>
                </div>
              </div>

              {preview && (
                <div className="space-y-4">
                  <div className="relative rounded-lg overflow-hidden">
                    <img src={preview} alt="Scoresheet preview" className="w-full" />
                  </div>
                  <Button onClick={handleUpload} className="w-full">
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Process Scoresheet
                  </Button>
                </div>
              )}
            </div>
          </Card>

          {/* Instructions */}
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="font-semibold mb-4">Tips for Best Results</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex gap-2">
                  <CheckCircle className="h-5 w-5 text-accent shrink-0" />
                  <span>Ensure good lighting and clear handwriting</span>
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="h-5 w-5 text-accent shrink-0" />
                  <span>Capture the entire scoresheet in the frame</span>
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="h-5 w-5 text-accent shrink-0" />
                  <span>Avoid shadows and glare</span>
                </li>
                <li className="flex gap-2">
                  <CheckCircle className="h-5 w-5 text-accent shrink-0" />
                  <span>Keep the camera parallel to the scoresheet</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold mb-4">What Happens Next?</h3>
              <ol className="space-y-3 text-sm text-muted-foreground list-decimal list-inside">
                <li>Our AI extracts the moves from your scoresheet</li>
                <li>Moves are displayed on an interactive board for verification</li>
                <li>You can correct any errors before finalizing</li>
                <li>The game is saved to the tournament archive</li>
              </ol>
            </Card>

            <Card className="p-6 bg-accent/5 border-accent/20">
              <div className="flex gap-3">
                <Image className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium mb-1">Need a sample?</p>
                  <p className="text-muted-foreground">
                    Download a sample scoresheet to see the expected format
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Upload;
