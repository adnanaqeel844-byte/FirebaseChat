import MetricCard from "@/components/MetricCard";
import { Card } from "@/components/ui/card";
import { BarChart2, DollarSign, Zap, Eye, Share2 } from "lucide-react";

const mockKpis = [
  {
    name: "Total Revenue",
    value: "$1,250.34",
    icon: DollarSign,
    description: "Last 30 days earnings",
    accentColor: "border-green-500",
  },
  {
    name: "eCPM",
    value: "$4.21",
    icon: Zap,
    description: "Effective Cost Per Mille (1,000 views)",
    accentColor: "border-yellow-500",
  },
  {
    name: "Impressions",
    value: "297,058",
    icon: Eye,
    description: "Ads shown to users",
    accentColor: "border-blue-500",
  },
  {
    name: "Affiliate Commission",
    value: "$52.90",
    icon: Share2,
    description: "Total earnings from referrals",
    accentColor: "border-pink-500",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-extrabold text-foreground mb-2 flex items-center" data-testid="heading-dashboard">
          <BarChart2 className="mr-3 text-primary w-8 h-8" /> Performance Statistics
        </h2>
        <p className="text-lg text-muted-foreground">Detailed reporting and historical data for your ad performance.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {mockKpis.map((kpi, index) => (
          <MetricCard key={index} {...kpi} />
        ))}
      </div>

      <div>
        <h3 className="text-2xl font-bold text-foreground mb-4">Revenue Trend (Last 30 Days)</h3>
        <Card className="p-6 h-80 flex items-center justify-center">
          <p className="text-muted-foreground text-center">
            Chart visualization placeholder<br />
            <span className="text-sm">(Integration with charting library like Recharts)</span>
          </p>
        </Card>
      </div>
    </div>
  );
}
