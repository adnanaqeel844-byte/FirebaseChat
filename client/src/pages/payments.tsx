import { useState } from "react";
import WalletManager from "@/components/WalletManager";
import { Card } from "@/components/ui/card";
import { CreditCard } from "lucide-react";

export default function PaymentsPage() {
  const [balance, setBalance] = useState(1250.34);

  const handleTransaction = async (amount: number, type: "deposit" | "withdraw") => {
    console.log(`${type}:`, amount);
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (type === "deposit") {
      setBalance(prev => prev + amount);
    } else {
      setBalance(prev => prev - amount);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-extrabold text-foreground mb-2 flex items-center" data-testid="heading-payments">
          <CreditCard className="mr-3 text-primary w-8 h-8" /> Payments
        </h2>
        <p className="text-lg text-muted-foreground">Manage your wallet balance and transactions.</p>
      </div>

      <WalletManager balance={balance} onTransaction={handleTransaction} />

      <Card className="p-6">
        <h3 className="text-xl font-bold text-foreground mb-4">Recent Transactions</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center p-3 bg-muted/50 rounded-md">
            <div>
              <p className="font-medium">Deposit</p>
              <p className="text-xs text-muted-foreground">Jan 15, 2024</p>
            </div>
            <p className="font-bold text-green-600">+$500.00</p>
          </div>
          <div className="flex justify-between items-center p-3 bg-muted/50 rounded-md">
            <div>
              <p className="font-medium">Withdrawal</p>
              <p className="text-xs text-muted-foreground">Jan 10, 2024</p>
            </div>
            <p className="font-bold text-red-600">-$200.00</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
