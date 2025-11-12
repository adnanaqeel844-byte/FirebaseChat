import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  name: string;
  value: string;
  icon: LucideIcon;
  description: string;
  accentColor?: string;
}

export default function MetricCard({ name, value, icon: Icon, description, accentColor = "border-primary" }: MetricCardProps) {
  return (
    <Card className={`p-6 border-l-4 ${accentColor} hover-elevate`} data-testid={`card-metric-${name.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-md bg-primary/10">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{name}</h3>
          <p className="text-3xl font-extrabold text-foreground mt-1" data-testid={`text-value-${name.toLowerCase().replace(/\s+/g, '-')}`}>{value}</p>
        </div>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">{description}</p>
    </Card>
  );
}
