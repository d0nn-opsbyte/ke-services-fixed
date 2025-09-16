import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import BackButton from "./BackButton";
import axios from "axios";

function Wallet() {
  const { id } = useParams();
  const [wallet, setWallet] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Fetch user and wallet info
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch(`http://localhost:3001/users/${id}`);
        const data = await res.json();
        setUser(data);
      } catch (err) {
        console.error("Error fetching user:", err);
      }
    };

    const fetchWallet = async () => {
      try {
        const res = await fetch(`http://localhost:3001/wallets?userId=${id}`);
        const data = await res.json();
        setWallet(data[0]);
      } catch (err) {
        console.error("Error fetching wallet:", err);
      }
    };

    fetchUser();
    fetchWallet();
  }, [id]);

  // Refresh wallet balance
  const refreshWallet = async () => {
    try {
      const res = await fetch(`http://localhost:3001/wallets?userId=${id}`);
      const data = await res.json();
      setWallet(data[0]);
    } catch (err) {
      console.error("Error refreshing wallet:", err);
    }
  };

  // Handle deposit via M-Pesa
  const handleDeposit = async () => {
    setLoading(true);
    setMessage("");

    try {
      const response = await axios.post("http://localhost:5000/stk_push", {
        phoneNumber: "254799944243", // <- Replace with your sandbox-registered number
        amount: 10, // Example deposit
        userId: id,
      });

      // Display backend message
      setMessage(response.data.message || "STK Push sent! Check your phone.");

      // Wait a few seconds for callback to process, then refresh wallet
      setTimeout(refreshWallet, 5000);
    } catch (error) {
      console.error("STK Push Error:", error.response?.data || error.message);

      // Show detailed backend error if available
      const errMsg =
        error.response?.data?.details?.error ||
        error.response?.data?.error ||
        "Failed to send STK Push. Try again.";
      setMessage(`❌ ${errMsg}`);
    }

    setLoading(false);
  };

  return (
    <div>
      {user && <BackButton />}
      <div className="content">
        <h1>Wallet</h1>
        {wallet ? (
          <>
            <p>
              Your balance: <strong>KES {wallet.balance}</strong>
            </p>
            <button onClick={handleDeposit} disabled={loading}>
              {loading ? "Processing..." : "Deposit via M-Pesa"}
            </button>
            {message && <p>{message}</p>}
          </>
        ) : (
          <p>Loading wallet...</p>
        )}
      </div>
    </div>
  );
}

export default Wallet;