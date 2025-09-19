import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import YieldPrediction from "./pages/YieldPrediction";
import CropPrediction from "./pages/CropPrediction";
import FertilizerRecommendation from "./pages/FertilizerRecommendation";
import CropDisease from "./pages/CropDisease";
import FarmerChatbot from "./pages/FarmerChatbot";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/yield-prediction" element={<YieldPrediction />} />
          <Route path="/crop-prediction" element={<CropPrediction />} />
          <Route path="/fertilizer-recommendation" element={<FertilizerRecommendation />} />
          <Route path="/crop-disease" element={<CropDisease />} />
          <Route path="/chatbot" element={<FarmerChatbot />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
