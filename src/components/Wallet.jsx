import React, { useState } from "react";
import axios from "axios";

function Wallet() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");

  const handlePayment = async () => {
    try {
      const response = await axios.post("http://localhost:5000/stk_push", {
        phoneNumber,
        amount,
      });
      setMessage("✅ Payment request sent. Check your phone.");
      console.log("STK Push Response:", response.data);
    } catch (err) {
      console.error("STK Push Error:", err.response?.data || err.message);
      setMessage("❌ Payment request failed.");
    }
  };

  return (
    <div>
      <h2>Wallet Payment</h2>
      <input
        type="text"
        placeholder="Phone Number (e.g. 0712345678)"
        value={phoneNumber}
        onChange={(e) => setPhoneNumber(e.target.value)}
      />
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <button onClick={handlePayment}>Pay</button>
      <p>{message}</p>
    </div>
  );
}

export default Wallet;
