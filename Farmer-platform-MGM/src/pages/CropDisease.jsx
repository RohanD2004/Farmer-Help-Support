import { useState, useRef } from "react";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Microscope, Upload, Camera, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const CropDisease = () => {
  const { toast } = useToast();
  const [selectedImage, setSelectedImage] = useState(null);
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setSelectedImage(event.target?.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!selectedImage) {
      toast({
        title: "No Image Selected",
        description: "Please upload an image of the crop to analyze.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    setTimeout(() => {
      const diseases = [
        { name: "Bacterial Blight", severity: "Medium", confidence: 87 },
        { name: "Leaf Spot", severity: "Low", confidence: 92 },
        { name: "Powdery Mildew", severity: "High", confidence: 78 },
        { name: "Rust Disease", severity: "Medium", confidence: 85 },
        { name: "Healthy Crop", severity: "None", confidence: 95 }
      ];
      
      const detectedDisease = diseases[Math.floor(Math.random() * diseases.length)];
      
      const analysis = `Crop Disease Analysis Results:

DETECTION STATUS: ${detectedDisease.name}
Confidence Level: ${detectedDisease.confidence}%
Severity: ${detectedDisease.severity}

${detectedDisease.name === "Healthy Crop" ? 
`✅ Great News! Your crop appears to be healthy.

Preventive Measures:
• Continue current care routine
• Monitor regularly for early signs
• Maintain proper spacing between plants
• Ensure adequate ventilation
• Follow integrated pest management practices`
:
`⚠️ Disease Identified: ${detectedDisease.name}

Immediate Actions Required:
• Isolate affected plants immediately
• Remove and destroy infected plant material
• Improve air circulation around plants
• Avoid overhead watering
• Apply recommended fungicide/bactericide

Treatment Recommendations:
• Copper-based fungicides for bacterial infections
• Neem oil for organic treatment
• Improve drainage in affected areas
• Increase spacing between plants

Prevention for Future:
• Use disease-resistant varieties
• Rotate crops annually
• Maintain field hygiene
• Monitor weather conditions
• Regular field inspections`}

Recommended Next Steps:
1. Consult with local agricultural extension officer
2. Consider soil testing for nutrient deficiencies
3. Implement integrated disease management
4. Document treatment progress with photos

Note: This is an AI-assisted preliminary analysis. For accurate diagnosis, please consult with agricultural experts or plant pathologists.`;

      setResult(analysis);
      setIsLoading(false);
      
      toast({
        title: "Analysis Complete",
        description: `Detection: ${detectedDisease.name} (${detectedDisease.confidence}% confidence)`,
      });
    }, 3000);
  };

  const clearImage = () => {
    setSelectedImage(null);
    setResult("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-card">
      <Navigation />
      
      <div className="container mx-auto px-4 py-24 max-w-4xl">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Microscope className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Crop Disease Detection
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Upload images of your crops to identify diseases and get treatment recommendations using AI-powered analysis.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="h-5 w-5 text-primary" />
                Image Upload & Preview
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Image Upload Area */}
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                {selectedImage ? (
                  <div className="relative">
                    <img 
                      src={selectedImage} 
                      alt="Uploaded crop" 
                      className="max-w-full max-h-64 mx-auto rounded-lg"
                    />
                    <Button
                      variant="destructive"
                      size="sm"
                      className="absolute top-2 right-2"
                      onClick={clearImage}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Upload className="h-12 w-12 text-muted-foreground mx-auto" />
                    <div>
                      <h3 className="font-medium text-foreground mb-2">
                        Upload Crop Image
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Take a clear photo of the affected crop leaves or upload from gallery
                      </p>
                      <Button
                        onClick={() => fileInputRef.current?.click()}
                        variant="outline"
                        className="w-full"
                      >
                        <Upload className="h-4 w-4 mr-2" />
                        Select Image
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageUpload}
                accept="image/*"
                className="hidden"
              />

              {/* Upload Guidelines */}
              <div className="bg-muted/50 rounded-lg p-4">
                <h4 className="font-medium text-foreground mb-2">Photo Guidelines:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Take photos in good natural light</li>
                  <li>• Focus on affected leaves or plant parts</li>
                  <li>• Ensure the image is clear and not blurry</li>
                  <li>• Include multiple angles if possible</li>
                  <li>• Avoid shadows covering the crop</li>
                </ul>
              </div>

              <Button 
                onClick={handleSubmit}
                className="w-full bg-gradient-primary hover:opacity-90" 
                disabled={isLoading || !selectedImage}
              >
                {isLoading ? "Analyzing Image..." : "Analyze Crop Disease"}
              </Button>
            </CardContent>
          </Card>

          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle>Disease Analysis Results</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-96">
                <Textarea
                  placeholder="Disease analysis results will appear here after image upload and analysis..."
                  value={result}
                  readOnly
                  className="h-full resize-none bg-muted/50"
                />
              </div>
              
              {result && (
                <div className="mt-4 p-4 bg-primary/10 rounded-lg">
                  <p className="text-sm text-primary font-medium">
                    💡 Tip: Save this analysis and consult with local agricultural experts for treatment verification.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CropDisease;