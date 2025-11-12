import MetricCard from '../MetricCard';
import { DollarSign, Zap, Eye, Share2 } from 'lucide-react';

export default function MetricCardExample() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
      <MetricCard
        name="Total Revenue"
        value="$1,250.34"
        icon={DollarSign}
        description="Last 30 days earnings"
        accentColor="border-green-500"
      />
      <MetricCard
        name="eCPM"
        value="$4.21"
        icon={Zap}
        description="Effective Cost Per Mille (1,000 views)"
        accentColor="border-yellow-500"
      />
      <MetricCard
        name="Impressions"
        value="297,058"
        icon={Eye}
        description="Ads shown to users"
        accentColor="border-blue-500"
      />
      <MetricCard
        name="Affiliate Commission"
        value="$52.90"
        icon={Share2}
        description="Total earnings from referrals"
        accentColor="border-pink-500"
      />
    </div>
  );
}
