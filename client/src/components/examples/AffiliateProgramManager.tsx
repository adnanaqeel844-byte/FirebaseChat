import AffiliateProgramManager from '../AffiliateProgramManager';

export default function AffiliateProgramManagerExample() {
  return (
    <div className="max-w-2xl p-6">
      <AffiliateProgramManager 
        userId="abc123def456" 
        totalReferrals={42}
        commission="$52.90"
      />
    </div>
  );
}
