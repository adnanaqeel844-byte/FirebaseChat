import { useState } from 'react';
import TransactionModal from '../TransactionModal';
import { CreditCard, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function TransactionModalExample() {
  const [showDeposit, setShowDeposit] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);

  const handleTransaction = async (amount: number) => {
    console.log('Transaction amount:', amount);
    await new Promise(resolve => setTimeout(resolve, 1000));
  };

  return (
    <div className="p-6 space-y-4">
      <Button onClick={() => setShowDeposit(true)} data-testid="button-open-deposit">
        Open Deposit Modal
      </Button>
      <Button onClick={() => setShowWithdraw(true)} variant="destructive" data-testid="button-open-withdraw">
        Open Withdraw Modal
      </Button>

      <TransactionModal
        open={showDeposit}
        onClose={() => setShowDeposit(false)}
        title="Top Up Wallet"
        actionLabel="Add Funds"
        icon={CreditCard}
        currentBalance={1250.34}
        onSubmit={handleTransaction}
      />

      <TransactionModal
        open={showWithdraw}
        onClose={() => setShowWithdraw(false)}
        title="Withdraw Funds"
        actionLabel="Withdraw"
        icon={Send}
        currentBalance={1250.34}
        isWithdraw={true}
        onSubmit={handleTransaction}
      />
    </div>
  );
}
