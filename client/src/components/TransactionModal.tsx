import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, LucideIcon } from "lucide-react";

interface TransactionModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  actionLabel: string;
  icon: LucideIcon;
  currentBalance: number;
  isWithdraw?: boolean;
  onSubmit: (amount: number) => Promise<void>;
}

export default function TransactionModal({
  open,
  onClose,
  title,
  actionLabel,
  icon: Icon,
  currentBalance,
  isWithdraw = false,
  onSubmit,
}: TransactionModalProps) {
  const [amount, setAmount] = useState("100.00");
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const amountNum = parseFloat(amount);
    if (amountNum <= 0) {
      setError("Please enter a positive amount.");
      return;
    }

    if (isWithdraw && amountNum > currentBalance) {
      setError(`Insufficient funds. Max withdrawal is $${currentBalance.toFixed(2)}.`);
      return;
    }

    setIsProcessing(true);
    try {
      await onSubmit(amountNum);
      onClose();
      setAmount("100.00");
    } catch (err: any) {
      setError(err.message || "An unknown transaction error occurred.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent data-testid={`modal-transaction-${isWithdraw ? 'withdraw' : 'deposit'}`}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="text-sm text-muted-foreground">
            Your available balance: <span className="font-bold text-lg text-primary">${currentBalance.toFixed(2)}</span>
          </div>

          <div>
            <Label htmlFor="amount">Amount ($)</Label>
            <Input
              id="amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="0.01"
              step="0.01"
              required
              className="text-xl font-bold"
              data-testid="input-transaction-amount"
            />
          </div>

          {isWithdraw && (
            <Alert>
              <AlertDescription className="text-xs">
                A 2% processing fee may apply. Withdrawal will be sent to your registered payment method.
              </AlertDescription>
            </Alert>
          )}

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <Button 
            type="submit" 
            className="w-full" 
            disabled={isProcessing}
            variant={isWithdraw ? "destructive" : "default"}
            data-testid="button-submit-transaction"
          >
            {isProcessing ? (
              <>
                <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Icon className="mr-2 w-4 h-4" />
                {actionLabel}
              </>
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
