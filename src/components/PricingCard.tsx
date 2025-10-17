import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

interface PricingCardProps {
  name: string;
  price: string;
  features: string[];
  renewalPrice: string;
  managementFee: string;
  popular?: boolean;
}

const PricingCard = ({ name, price, features, renewalPrice, managementFee, popular }: PricingCardProps) => {
  return (
    <Card
      className={`relative overflow-hidden bg-card border-border hover:border-primary transition-all duration-500 hover:shadow-[var(--shadow-gold-lg)] hover:-translate-y-2 animate-scale-in ${
        popular ? "border-primary shadow-[var(--shadow-gold)]" : ""
      }`}
    >
      {popular && (
        <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-4 py-1 text-sm font-semibold">
          Popular
        </div>
      )}

      <CardHeader className="text-center pb-8 pt-12">
        <CardTitle className="text-lg sm:text-xl md:text-xl lg:text-2xl mb-2 leading-snug break-all md:break-words tracking-tight px-2">{name}</CardTitle>
        <div className="mt-4">
          <span className="text-5xl font-bold text-primary">{price}</span>
        </div>
        <CardDescription className="mt-2 text-muted-foreground">One-time setup fee</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4 pb-8">
        {features.map((feature, index) => (
          <div key={index} className="flex items-center gap-3">
            <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
              <Check className="h-3 w-3 text-primary" />
            </div>
            <span className="text-foreground">{feature}</span>
          </div>
        ))}

        <div className="pt-4 border-t border-border space-y-2">
          <p className="text-sm text-muted-foreground">
            Renews at <span className="text-primary font-semibold">{renewalPrice}/year</span>
          </p>
          <p className="text-sm text-muted-foreground">
            Management: <span className="text-primary font-semibold">{managementFee}/month</span>
          </p>
        </div>
      </CardContent>

      <CardFooter>
        <a href="#contact" className="w-full">
          <Button variant="premium" className="w-full">
            Get Started
          </Button>
        </a>
      </CardFooter>
    </Card>
  );
};

export default PricingCard;
