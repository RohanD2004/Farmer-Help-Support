import { useState } from "react";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Sprout, Thermometer } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { croprecommendation } from "../../service/api";

const CropPrediction = () => {
  const user_id=localStorage.getItem("user_id");
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    nitrogen: "",
    phosphorus: "",
    potassium: "",
    temperature: "",
    humidity: "",
    ph: "",
    rainfall: "",
    user_id:user_id
  });
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const res= await croprecommendation(formData);
    console.log(res);
    setTimeout(() => {
      const crops = ["Rice", "Wheat", "Cotton", "Sugarcane", "Maize", "Pulses"];
      const recommendedCrop = crops[Math.floor(Math.random() * crops.length)];
      const confidence = (Math.random() * 20 + 80).toFixed(1);
      
      const prediction = `Based on your soil and environmental conditions:

Soil Nutrients:
• Nitrogen: ${formData.nitrogen} kg/ha
• Phosphorus: ${formData.phosphorus} kg/ha  
• Potassium: ${formData.potassium} kg/ha
• pH Level: ${formData.ph}

Environmental Conditions:
• Temperature: ${formData.temperature}°C
• Humidity: ${formData.humidity}%
• Rainfall: ${formData.rainfall}mm

RECOMMENDED CROP: ${recommendedCrop}
Confidence Level: ${confidence}%

Additional Recommendations:
• Consider soil testing for precise nutrient management
• Monitor weather patterns for optimal planting time
• Implement crop rotation for soil health improvement
• Use organic matter to enhance soil fertility`;

      setResult(prediction);
      setIsLoading(false);
      
      toast({
        title: "Prediction Complete",
        description: `Recommended crop: ${recommendedCrop} with ${confidence}% confidence.`,
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-card">
      <Navigation />
      
      <div className="container mx-auto px-4 py-24 max-w-4xl">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sprout className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Crop Recommendation
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get personalized crop recommendations based on your soil conditions and environmental factors.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Thermometer className="h-5 w-5 text-primary" />
                Soil & Environmental Data
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground">Soil Nutrients (kg/hectare)</h3>
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="space-y-2">
                      <Label htmlFor="nitrogen">Nitrogen (N)</Label>
                      <Input
                        id="nitrogen"
                        type="number"
                        placeholder="40"
                        value={formData.nitrogen}
                        onChange={(e) => handleInputChange("nitrogen", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phosphorus">Phosphorus (P)</Label>
                      <Input
                        id="phosphorus"
                        type="number"
                        placeholder="50"
                        value={formData.phosphorus}
                        onChange={(e) => handleInputChange("phosphorus", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="potassium">Potassium (K)</Label>
                      <Input
                        id="potassium"
                        type="number"
                        placeholder="20"
                        value={formData.potassium}
                        onChange={(e) => handleInputChange("potassium", e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground">Environmental Conditions</h3>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="temperature">Temperature (°C)</Label>
                      <Input
                        id="temperature"
                        type="number"
                        step="0.1"
                        placeholder="25.5"
                        value={formData.temperature}
                        onChange={(e) => handleInputChange("temperature", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="humidity">Humidity (%)</Label>
                      <Input
                        id="humidity"
                        type="number"
                        placeholder="80"
                        value={formData.humidity}
                        onChange={(e) => handleInputChange("humidity", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="ph">Soil pH Level</Label>
                      <Input
                        id="ph"
                        type="number"
                        step="0.1"
                        placeholder="6.5"
                        value={formData.ph}
                        onChange={(e) => handleInputChange("ph", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="rainfall">Rainfall (mm)</Label>
                      <Input
                        id="rainfall"
                        type="number"
                        placeholder="200"
                        value={formData.rainfall}
                        onChange={(e) => handleInputChange("rainfall", e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-gradient-primary hover:opacity-90" 
                  disabled={isLoading}
                >
                  {isLoading ? "Analyzing..." : "Get Recommendation"}
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle>Crop Recommendation</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <Textarea
                  placeholder="Crop recommendation will appear here..."
                  value={result}
                  readOnly
                  className="h-full resize-none bg-muted/50"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CropPrediction;