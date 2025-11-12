import AffiliateProgramManager from "@/components/AffiliateProgramManager";
import { Share2 } from "lucide-react";

export default function ReferralProgramPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-extrabold text-foreground mb-2 flex items-center" data-testid="heading-referral">
          <Share2 className="mr-3 text-primary w-8 h-8" /> Referral Program
        </h2>
        <p className="text-lg text-muted-foreground">Share your referral link and earn commissions.</p>
      </div>

      <AffiliateProgramManager 
        userId="demo-user-123456" 
        totalReferrals={42}
        commission="$52.90"
      />
    </div>
  );
}
