import { useState, useEffect } from "react";

export default function Calendar() {
  const [selectedWeek, setSelectedWeek] = useState(null);
  const [budget, setBudget] = useState(0);
  const [expenses, setExpenses] = useState([]);
  const [expenseName, setExpenseName] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");

  const weeks = Array.from({ length: 52 }, (_, i) => i + 1);

  // Load week data safely
  useEffect(() => {
    if (!selectedWeek) return;

    const saved = localStorage.getItem("week-" + selectedWeek);

    if (saved) {
      try {
        const data = JSON.parse(saved);
        setBudget(Number(data.budget) || 0);
        setExpenses(Array.isArray(data.expenses) ? data.expenses : []);
      } catch {
        setBudget(0);
        setExpenses([]);
      }
    } else {
      setBudget(0);
      setExpenses([]);
    }
  }, [selectedWeek]);

  // Save week data safely
  useEffect(() => {
  if (!selectedWeek) return;

  localStorage.setItem(
    "week-" + selectedWeek,
    JSON.stringify({
      budget,
      expenses,
    })
  );
}, [budget, expenses, selectedWeek]);

function addExpense() {
  if (!expenseName || !expenseAmount) return;

  const newExpense = {
    name: expenseName,
    amount: Number(expenseAmount),
  };

  setExpenses([...expenses, newExpense]);
  setExpenseName("");
  setExpenseAmount("");
}

function deleteExpense(index) {
  setExpenses((prev) =>
    prev.filter((_, i) => i !== index)
  );
}

  function totalSpent() {
    return expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
  }

  function remaining() {
    return Number(budget || 0) - totalSpent();
  }

  function getWeekStatus(week) {
    const saved = localStorage.getItem("week-" + week);
    if (!saved) return null;

    try {
      const data = JSON.parse(saved);

      const budgetValue = Number(data.budget) || 0;
      const expenseList = Array.isArray(data.expenses)
        ? data.expenses
        : [];

      const total = expenseList.reduce(
        (sum, e) => sum + Number(e.amount || 0),
        0
      );

      return budgetValue - total;
    } catch {
      return null;
    }
  }

  // WEEK VIEW
  if (selectedWeek) {
    return (
      <div className="tracker">
        <button onClick={() => setSelectedWeek(null)}>
          ← Back
        </button>

        <h2>Week {selectedWeek}</h2>

        <input
          type="number"
          placeholder="Weekly Budget"
          value={budget}
          onChange={(e) => setBudget(Number(e.target.value))}
        />

        <h3>Add Expense</h3>

        <input
          placeholder="Expense name"
          value={expenseName}
          onChange={(e) => setExpenseName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          value={expenseAmount}
          onChange={(e) => setExpenseAmount(e.target.value)}
        />

        <button onClick={addExpense}>Add</button>

        <h3>Expenses</h3>

        {expenses.map((e, i) => (
  <div key={i} className="expenseItem">
    <span>
      {e.name} — ${e.amount}
    </span>

    <button onClick={() => deleteExpense(i)}>
      ✕
    </button>
  </div>
))}


        <h3>Total: ${totalSpent()}</h3>
        <h3>Remaining: ${remaining()}</h3>
      </div>
    );
  }

  // CALENDAR VIEW
  // CALENDAR VIEW
return (
  <div>

    <div className="header">
      <h1>Budget Bruisers</h1>
      <p>2026 Weekly Finance Tracker</p>
    </div>


      <div className="calendarGrid">
        {weeks.map((week) => {
          const status = getWeekStatus(week);

          let className = "weekCard";
          let label = "";

          if (status !== null) {
            if (status >= 0) {
              className += " positive";
              label = `+$${status}`;
            } else {
              className += " negative";
              label = `-$${Math.abs(status)}`;
            }
          }

          return (
            <div
              key={week}
              className={className}
              onClick={() => setSelectedWeek(week)}
            >
              <h3>Week {week}</h3>
              <p>{label}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
