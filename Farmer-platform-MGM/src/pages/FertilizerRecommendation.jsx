import { useState } from "react";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Leaf, Droplet } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { fertilizerprediction } from "../../service/api";

const FertilizerRecommendation = () => {
  const { toast } = useToast();
  const user_id=localStorage.getItem("user_id");
  const [formData, setFormData] = useState({
    nitrogen: "",
    phosphorus: "",
    potassium: "",
    temperature: "",
    humidity: "",
    moisture: "",
    soilType: "",
    cropType: "",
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

    const res= await fertilizerprediction(formData);
    console.log(res);
    
    setTimeout(() => {
      const fertilizers = ["NPK 10-26-26", "Urea (46-0-0)", "DAP (18-46-0)", "Potash (0-0-60)", "Complex (12-32-16)"];
      const recommendedFertilizer = fertilizers[Math.floor(Math.random() * fertilizers.length)];
      const dosage = (Math.random() * 100 + 50).toFixed(1);
      
      const recommendation = `Fertilizer Recommendation Analysis:

Current Soil Conditions:
• Nitrogen: ${formData.nitrogen} kg/ha
• Phosphorus: ${formData.phosphorus} kg/ha
• Potassium: ${formData.potassium} kg/ha
• Soil Type: ${formData.soilType}
• Moisture Level: ${formData.moisture}%

Environmental Factors:
• Temperature: ${formData.temperature}°C
• Humidity: ${formData.humidity}%
• Target Crop: ${formData.cropType}

RECOMMENDED FERTILIZER: ${recommendedFertilizer}
Application Rate: ${dosage} kg/hectare

Application Guidelines:
• Split application in 2-3 doses during growing season
• Apply during early morning or late evening
• Ensure adequate soil moisture before application
• Mix with soil to depth of 3-4 inches

Expected Benefits:
• Improved nutrient availability
• Enhanced root development
• Better crop quality and yield
• Optimal nutrient balance for ${formData.cropType}

Safety Instructions:
• Wear protective equipment during application
• Store in cool, dry place away from children
• Follow manufacturer's guidelines for mixing ratios`;

      setResult(recommendation);
      setIsLoading(false);
      
      toast({
        title: "Recommendation Ready",
        description: `${recommendedFertilizer} recommended at ${dosage} kg/hectare.`,
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-card">
      <Navigation />
      
      <div className="container mx-auto px-4 py-24 max-w-4xl">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Leaf className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Fertilizer Recommendation
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get optimal fertilizer recommendations based on your soil analysis and crop requirements.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Droplet className="h-5 w-5 text-primary" />
                Soil & Crop Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground">Current Soil Nutrients</h3>
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="space-y-2">
                      <Label htmlFor="nitrogen">Nitrogen (kg/ha)</Label>
                      <Input
                        id="nitrogen"
                        type="number"
                        placeholder="40"
                        value={formData.nitrogen}
                        onChange={(e) => handleInputChange("nitrogen", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phosphorus">Phosphorus (kg/ha)</Label>
                      <Input
                        id="phosphorus"
                        type="number"
                        placeholder="50"
                        value={formData.phosphorus}
                        onChange={(e) => handleInputChange("phosphorus", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="potassium">Potassium (kg/ha)</Label>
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
                        placeholder="28"
                        value={formData.temperature}
                        onChange={(e) => handleInputChange("temperature", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="humidity">Humidity (%)</Label>
                      <Input
                        id="humidity"
                        type="number"
                        placeholder="75"
                        value={formData.humidity}
                        onChange={(e) => handleInputChange("humidity", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="moisture">Soil Moisture (%)</Label>
                      <Input
                        id="moisture"
                        type="number"
                        placeholder="60"
                        value={formData.moisture}
                        onChange={(e) => handleInputChange("moisture", e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="soilType">Soil Type</Label>
                    <Select onValueChange={(value) => handleInputChange("soilType", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select soil type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="clay">Clay</SelectItem>
                        <SelectItem value="loamy">Loamy</SelectItem>
                        <SelectItem value="sandy">Sandy</SelectItem>
                        <SelectItem value="silt">Silt</SelectItem>
                        <SelectItem value="black-soil">Black Soil</SelectItem>
                        <SelectItem value="red-soil">Red Soil</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cropType">Crop Type</Label>
                    <Select onValueChange={(value) => handleInputChange("cropType", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select crop" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="rice">Rice</SelectItem>
                        <SelectItem value="wheat">Wheat</SelectItem>
                        <SelectItem value="corn">Corn</SelectItem>
                        <SelectItem value="sugarcane">Sugarcane</SelectItem>
                        <SelectItem value="cotton">Cotton</SelectItem>
                        <SelectItem value="soybean">Soybean</SelectItem>
                        <SelectItem value="tomato">Tomato</SelectItem>
                        <SelectItem value="potato">Potato</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-gradient-primary hover:opacity-90" 
                  disabled={isLoading}
                >
                  {isLoading ? "Analyzing..." : "Get Fertilizer Recommendation"}
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle>Fertilizer Recommendation</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <Textarea
                  placeholder="Fertilizer recommendations will appear here..."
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

export default FertilizerRecommendation;