import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Sprout, MessageCircle, BarChart3, Microscope, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    {
      title: "Yield Prediction",
      href: "/yield-prediction",
      icon: BarChart3,
      description: "Predict crop yields based on various factors"
    },
    {
      title: "Crop Prediction",
      href: "/crop-prediction",
      icon: Sprout,
      description: "Get crop recommendations for your conditions"
    },
    {
      title: "Fertilizer Recommendation",
      href: "/fertilizer-recommendation",
      icon: Leaf,
      description: "Find the best fertilizer for your crops"
    },
    {
      title: "Crop Disease Detection",
      href: "/crop-disease",
      icon: Microscope,
      description: "Identify crop diseases from photos"
    },
    {
      title: "Farmer Assistant",
      href: "/chatbot",
      icon: MessageCircle,
      description: "Chat with our AI farming assistant"
    }
  ];

  return (
    <>
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-soft">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-hero rounded-lg flex items-center justify-center">
              <Sprout className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">SARTHI SHETI CH</span>
          </Link>

          {/* Hamburger Menu Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="relative z-50"
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          "fixed inset-0 bg-background/80 backdrop-blur-sm z-40 transition-opacity duration-300",
          isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setIsMenuOpen(false)}
      />

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed top-0 right-0 h-full w-full max-w-md bg-card border-l border-border shadow-strong z-40 transform transition-transform duration-300 ease-in-out",
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="p-6 pt-20">
          <h2 className="text-lg font-semibold text-foreground mb-6">Farming Tools</h2>
          <div className="space-y-4">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="flex items-start space-x-4 p-4 rounded-lg hover:bg-muted transition-colors duration-200 group"
              >
                <div className="mt-1 p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {item.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;