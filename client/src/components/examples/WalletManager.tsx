import { useState } from 'react';
import WalletManager from '../WalletManager';

export default function WalletManagerExample() {
  const [balance, setBalance] = useState(1250.34);

  const handleTransaction = async (amount: number, type: "deposit" | "withdraw") => {
    console.log('Transaction:', type, amount);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (type === "deposit") {
      setBalance(prev => prev + amount);
    } else {
      setBalance(prev => prev - amount);
    }
  };

  return (
    <div className="max-w-2xl p-6">
      <WalletManager balance={balance} onTransaction={handleTransaction} />
    </div>
  );
}
