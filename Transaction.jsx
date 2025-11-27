import { useState } from "react";

export default function Transaction() {
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [amount, setAmount] = useState("");
  const [cvc, setCvc] = useState("");
  const [errors, setErrors] = useState({});

  const validCard = "4242424242424242";
  const validCVC = "357";

  const handleCardInput = (e) => {
    const value = e.target.value.replace(/\D/g, ""); 
    setCardNumber(value);
  };

  const handleCvcInput = (e) => {
    const value = e.target.value.replace(/\D/g, ""); 
    setCvc(value);
  };

  const handlePay = () => {
    const newErrors = {};

    if (!cardNumber) newErrors.cardNumber = "Card number is required.";
    else if (cardNumber !== validCard) newErrors.cardNumber = "Invalid card number.";

    if (!expiryDate) newErrors.expiryDate = "Expiry date is required.";
    else {
      const expiry = new Date(expiryDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (expiry <= today) newErrors.expiryDate = "Card has expired.";
    }

    if (!amount) newErrors.amount = "Amount is required.";
    else if (amount <= 0) newErrors.amount = "Amount must be greater than 0.";

    if (!cvc) newErrors.cvc = "CVC is required.";
    else if (cvc !== validCVC) newErrors.cvc = "Invalid CVC.";

    const user = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!user || !user.username) {
      alert("User not logged in.");
      return;
    }

    const balanceKey = `userBalance_${user.username}`;
    const tnxKey = `tnxHistory_${user.username}`;
    let balance = parseFloat(localStorage.getItem(balanceKey)) || user.balance || 0;

    if (parseFloat(amount) > balance) {
      newErrors.amount = "Insufficient balance.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      const tnx = { cardNumber, amount, date: new Date().toLocaleString(), cvc, status: "Fail" };
      const history = JSON.parse(localStorage.getItem(tnxKey)) || [];
      history.unshift(tnx);
      localStorage.setItem(tnxKey, JSON.stringify(history));
      return;
    }

    
    balance -= parseFloat(amount);
    localStorage.setItem(balanceKey, balance);
    user.balance = balance;
    localStorage.setItem("loggedInUser", JSON.stringify(user));

    const tnx = { cardNumber, amount, date: new Date().toLocaleString(), cvc, status: "Success" };
    const history = JSON.parse(localStorage.getItem(tnxKey)) || [];
    history.unshift(tnx);
    localStorage.setItem(tnxKey, JSON.stringify(history));

    alert(`Transaction successful. Remaining Balance: Rs. ${balance}`);
       setTimeout(() => (window.location.href = "/ProfilePage"), 800);
  };

  return (
    <div className="p-10">
      <h1 className="font-bold text-4xl mb-6">Transaction</h1>

      <div className="flex flex-col gap-4 max-w-md">
      
        <input
          value={cardNumber}
          onChange={handleCardInput}
          placeholder="Card Number"
          className="p-2 bg-gray-100 border rounded-md"
          inputMode="numeric"
        />
        {errors.cardNumber && <p className="text-red-500 text-sm">{errors.cardNumber}</p>}

        <input
          type="date"
          value={expiryDate}
          onChange={(e) => setExpiryDate(e.target.value)}
          className="p-2 bg-gray-100 border rounded-md"
        />
        {errors.expiryDate && <p className="text-red-500 text-sm">{errors.expiryDate}</p>}

        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount"
          className="p-2 bg-gray-100 border rounded-md"
        />
        {errors.amount && <p className="text-red-500 text-sm">{errors.amount}</p>}

      
        <input
          value={cvc}
          onChange={handleCvcInput}
          placeholder="CVC"
          className="p-2 bg-gray-100 border rounded-md"
          inputMode="numeric"
        />
        {errors.cvc && <p className="text-red-500 text-sm">{errors.cvc}</p>}

        <p className="text-gray-500">Use test card: 4242424242424242, Expiry: future date</p>
        <button onClick={handlePay} className="bg-blue-500 text-white rounded-md py-2">
          Pay
        </button>
      </div>
    </div>
  );
}
