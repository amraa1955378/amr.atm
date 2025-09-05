// src/App.js
import React, { useState } from 'react';

function App() {
  const [balance, setBalance] = useState(1000);
  const [amount, setAmount] = useState('');

  const handleWithdraw = () => {
    const numAmount = Number(amount);
    if (numAmount > 0 && numAmount <= balance) {
      setBalance(balance - numAmount);
      setAmount('');
    } else {
      alert('المبلغ غير صالح للسحب');
    }
  };

  const handleDeposit = () => {
    const numAmount = Number(amount);
    if (numAmount > 0) {
      setBalance(balance + numAmount);
      setAmount('');
    } else {
      alert('المبلغ غير صالح للإيداع');
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: 'auto', textAlign: 'center', marginTop: 50 }}>
      <h1>مكنة ATM</h1>
      <h2>الرصيد الحالي: {balance} جنيه</h2>

      <input
        type="number"
        value={amount}
        onChange={e => setAmount(e.target.value)}
        placeholder="أدخل المبلغ"
      />

      <div style={{ marginTop: 20 }}>
        <button onClick={handleWithdraw} style={{ marginRight: 10 }}>سحب</button>
        <button onClick={handleDeposit}>إيداع</button>
      </div>
    </div>
  );
}

export default App;
