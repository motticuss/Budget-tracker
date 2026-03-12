import { useState, useEffect } from "react";

function WeekTracker({ week, goBack }) {
  const [transactions, setTransactions] = useState([]);
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");

  // Load week data when component opens
  useEffect(() => {
    const saved = localStorage.getItem(week);
    if (saved) {
      setTransactions(JSON.parse(saved));
    } else {
      setTransactions([]);
    }
  }, [week]);

  // Save automatically whenever transactions change
  useEffect(() => {
    localStorage.setItem(week, JSON.stringify(transactions));
  }, [transactions, week]);

  const addTransaction = (e) => {
    e.preventDefault();
    if (!text || !amount) return;

    const newTransaction = {
      id: Date.now(),
      text,
      amount: Number(amount),
    };

    setTransactions([newTransaction, ...transactions]);
    setText("");
    setAmount("");
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  const balance = transactions.reduce(
    (total, t) => total + t.amount,
    0
  );

  return (
    <div>
      <button onClick={goBack}>← Back</button>

      <h2>{week}</h2>

      <h3>
        Balance:{" "}
        <span style={{ color: balance >= 0 ? "green" : "red" }}>
          ${balance.toFixed(2)}
        </span>
      </h3>

      <form onSubmit={addTransaction}>
        <input
          placeholder="Description"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button type="submit">Add</button>
      </form>

      <ul>
        {transactions.map((t) => (
          <li key={t.id}>
            {t.text} — ${t.amount}
            <button onClick={() => deleteTransaction(t.id)}>
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default WeekTracker;
