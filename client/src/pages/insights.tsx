import { Card } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Lightbulb } from "lucide-react";

export default function InsightsPage() {
  const insights = [
    {
      priority: "High",
      title: "Increase eCPM Goal",
      description: "Ad Unit 'Homepage Footer' is currently over-performing its $5.00 goal. Consider raising it to $6.50 for higher revenue.",
      color: "border-yellow-500",
    },
    {
      priority: "Medium",
      title: "Test 728x90 on Mobile",
      description: "We recommend testing a responsive 728x90 unit at the top of your mobile pages to capture premium ad space.",
      color: "border-blue-500",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-extrabold text-foreground mb-2 flex items-center" data-testid="heading-insights">
          <Lightbulb className="mr-3 text-primary w-8 h-8" /> Insights
        </h2>
        <p className="text-lg text-muted-foreground">Optimization recommendations based on your performance data.</p>
      </div>

      <Card className="p-6">
        <h3 className="text-xl font-bold text-foreground mb-4">Optimization Recommendations</h3>
        <div className="space-y-4">
          {insights.map((insight, index) => (
            <Alert key={index} className={`border-l-4 ${insight.color}`}>
              <AlertDescription>
                <p className="font-semibold mb-1">{insight.priority} Priority: {insight.title}</p>
                <p className="text-sm">{insight.description}</p>
              </AlertDescription>
            </Alert>
          ))}
        </div>
      </Card>
    </div>
  );
}
