import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, Check } from "lucide-react";

export default function PriorityProgramPage() {
  const benefits = [
    "Priority customer support",
    "Higher revenue share (90% vs 80%)",
    "Dedicated account manager",
    "Advanced analytics dashboard",
    "Custom integration assistance",
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-extrabold text-foreground mb-2 flex items-center" data-testid="heading-priority">
          <Star className="mr-3 text-primary w-8 h-8" /> Priority Program
        </h2>
        <p className="text-lg text-muted-foreground">Unlock premium benefits and maximize your revenue potential.</p>
      </div>

      <Card className="p-6 bg-primary/5 border-primary/20">
        <h3 className="text-xl font-bold text-primary mb-4">Upgrade to Priority</h3>
        <p className="text-muted-foreground mb-6">
          Unlock premium features, dedicated support, and higher revenue sharing when you join our Priority Program.
        </p>
        
        <div className="space-y-3 mb-6">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                <Check className="w-3 h-3 text-primary-foreground" />
              </div>
              <span className="text-foreground">{benefit}</span>
            </div>
          ))}
        </div>

        <div className="flex items-baseline gap-2 mb-6">
          <span className="text-4xl font-extrabold text-foreground">$99</span>
          <span className="text-muted-foreground">/month</span>
        </div>

        <Button className="w-full" size="lg" data-testid="button-upgrade">
          Upgrade Now
        </Button>
      </Card>
    </div>
  );
}
