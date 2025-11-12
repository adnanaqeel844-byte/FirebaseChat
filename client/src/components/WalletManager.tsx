import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wallet, CreditCard, Send } from "lucide-react";
import TransactionModal from "./TransactionModal";

interface WalletManagerProps {
  balance: number;
  onTransaction?: (amount: number, type: "deposit" | "withdraw") => Promise<void>;
}

export default function WalletManager({ balance, onTransaction }: WalletManagerProps) {
  const [showTopUp, setShowTopUp] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);

  const handleTransaction = async (amount: number, type: "deposit" | "withdraw") => {
    if (onTransaction) {
      await onTransaction(amount, type);
    }
  };

  return (
    <Card className="p-6 border-primary/20" data-testid="wallet-manager">
      <h2 className="text-2xl font-extrabold text-primary mb-6 flex items-center">
        <Wallet className="mr-2 w-6 h-6" /> Current Wallet Balance
      </h2>

      <div className="bg-primary/5 p-6 rounded-lg flex flex-wrap justify-between items-center gap-4 mb-6">
        <div>
          <p className="text-sm font-medium text-muted-foreground uppercase">Available Funds</p>
          <p className="text-4xl font-extrabold text-primary mt-1" data-testid="text-balance">
            ${balance.toFixed(2)}
          </p>
        </div>
        <div className="flex gap-3">
          <Button
            onClick={() => setShowTopUp(true)}
            variant="default"
            data-testid="button-deposit"
          >
            <CreditCard className="w-4 h-4 mr-2" /> Top Up
          </Button>
          <Button
            onClick={() => setShowWithdraw(true)}
            variant="destructive"
            data-testid="button-withdraw"
          >
            <Send className="w-4 h-4 mr-2" /> Withdraw
          </Button>
        </div>
      </div>

      <TransactionModal
        open={showTopUp}
        onClose={() => setShowTopUp(false)}
        title="Top Up Wallet"
        actionLabel="Add Funds"
        icon={CreditCard}
        currentBalance={balance}
        onSubmit={(amount) => handleTransaction(amount, "deposit")}
      />

      <TransactionModal
        open={showWithdraw}
        onClose={() => setShowWithdraw(false)}
        title="Withdraw Funds"
        actionLabel="Withdraw"
        icon={Send}
        currentBalance={balance}
        isWithdraw={true}
        onSubmit={(amount) => handleTransaction(amount, "withdraw")}
      />
    </Card>
  );
}
