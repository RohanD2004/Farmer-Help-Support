import { useState } from "react";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { BarChart3, TrendingUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { yeildPrediction } from "../../service/api";

const YieldPrediction = () => {
    const user_id=localStorage.getItem('user_id');
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    crop: "",
    cropYear: "",
    season: "",
    state: "",
    area: "",
    production: "",
    annualRainfall: "",
    fertilizer: "",
    pesticide: "",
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
    console.log(formData);

    const res= await yeildPrediction(formData);
    console.log(res);
    
    // Simulate prediction calculation
    setTimeout(() => {
      const prediction = `Based on your inputs:
- Crop: ${formData.crop}
- Year: ${formData.cropYear}
- Season: ${formData.season}
- State: ${formData.state}
- Area: ${formData.area} hectares
- Annual Rainfall: ${formData.annualRainfall}mm

Predicted Yield: ${(Math.random() * 5000 + 1000).toFixed(2)} kg/hectare

Recommendations:
• Consider using organic fertilizers for better soil health
• Monitor weather conditions closely during the growing season
• Implement proper irrigation techniques to maximize yield`;

      setResult(prediction);
      setIsLoading(false);
      
      toast({
        title: "Prediction Complete",
        description: "Your yield prediction has been generated successfully.",
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-card">
      <Navigation />
      
      <div className="container mx-auto px-4 py-24 max-w-4xl">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <BarChart3 className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Yield Prediction
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Predict your crop yield using advanced AI algorithms and historical data analysis.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Input Form */}
          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Crop Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="crop">Crop Type</Label>
                    <Select onValueChange={(value) => handleInputChange("crop", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select crop" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="rice">Rice</SelectItem>
                        <SelectItem value="wheat">Wheat</SelectItem>
                        <SelectItem value="corn">Corn</SelectItem>
                        <SelectItem value="sugarcane">Sugarcane</SelectItem>
                        <SelectItem value="cotton">Cotton</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cropYear">Crop Year</Label>
                    <Input
                      id="cropYear"
                      type="number"
                      placeholder="2024"
                      value={formData.cropYear}
                      onChange={(e) => handleInputChange("cropYear", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="season">Season</Label>
                    <Select onValueChange={(value) => handleInputChange("season", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select season" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="kharif">Kharif</SelectItem>
                        <SelectItem value="rabi">Rabi</SelectItem>
                        <SelectItem value="summer">Summer</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="state">State</Label>
                    <Input
                      id="state"
                      placeholder="Enter state"
                      value={formData.state}
                      onChange={(e) => handleInputChange("state", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="area">Area (hectares)</Label>
                    <Input
                      id="area"
                      type="number"
                      placeholder="10"
                      value={formData.area}
                      onChange={(e) => handleInputChange("area", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="production">Previous Production (kg)</Label>
                    <Input
                      id="production"
                      type="number"
                      placeholder="5000"
                      value={formData.production}
                      onChange={(e) => handleInputChange("production", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="rainfall">Annual Rainfall (mm)</Label>
                    <Input
                      id="rainfall"
                      type="number"
                      placeholder="1200"
                      value={formData.annualRainfall}
                      onChange={(e) => handleInputChange("annualRainfall", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="fertilizer">Fertilizer (kg/hectare)</Label>
                    <Input
                      id="fertilizer"
                      type="number"
                      placeholder="120"
                      value={formData.fertilizer}
                      onChange={(e) => handleInputChange("fertilizer", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="pesticide">Pesticide (kg/hectare)</Label>
                    <Input
                      id="pesticide"
                      type="number"
                      placeholder="2.5"
                      value={formData.pesticide}
                      onChange={(e) => handleInputChange("pesticide", e.target.value)}
                    />
                  </div>
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-gradient-primary hover:opacity-90 " 
                  disabled={isLoading}
                >
                  {isLoading ? "Analyzing..." : "Predict Yield"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Results */}
          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle>Prediction Results</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <Textarea
                  placeholder="Prediction results will appear here..."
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

export default YieldPrediction;