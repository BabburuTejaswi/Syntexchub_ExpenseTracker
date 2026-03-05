import React, { useState, useMemo } from "react";
import "./App.css";

import { Pie } from "react-chartjs-2";
import {
Chart as ChartJS,
ArcElement,
Tooltip,
Legend
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function App() {

const [income,setIncome] = useState("");
const [expenseName,setExpenseName] = useState("");
const [expenseAmount,setExpenseAmount] = useState("");
const [category,setCategory] = useState("Food");
const [goal,setGoal] = useState("");

const [expenses,setExpenses] = useState([]);

const addExpense = () => {

if(expenseName === "" || expenseAmount === ""){
alert("Enter expense details");
return;
}

const newExpense = {
id: Date.now(),
name: expenseName,
amount: Number(expenseAmount),
category: category
};

setExpenses([...expenses,newExpense]);

setExpenseName("");
setExpenseAmount("");
};

const deleteExpense = (id) => {
setExpenses(expenses.filter(item => item.id !== id));
};

const totalExpense = useMemo(()=>{
return expenses.reduce((sum,item)=>sum+item.amount,0);
},[expenses]);

const savings = income - totalExpense;

// Category totals
const foodTotal = expenses
.filter(e=>e.category==="Food")
.reduce((sum,e)=>sum+e.amount,0);

const travelTotal = expenses
.filter(e=>e.category==="Travel")
.reduce((sum,e)=>sum+e.amount,0);

const billsTotal = expenses
.filter(e=>e.category==="Bills")
.reduce((sum,e)=>sum+e.amount,0);

const otherTotal = expenses
.filter(e=>e.category==="Other")
.reduce((sum,e)=>sum+e.amount,0);

// Chart Data
const chartData = {
labels:["Food","Travel","Bills","Other"],
datasets:[
{
data:[foodTotal,travelTotal,billsTotal,otherTotal],
backgroundColor:[
"#ff6384",
"#36a2eb",
"#ffce56",
"#4bc0c0"
]
}
]
};

// Financial Advice
const getAdvice = () => {

if(income === "")
return "Enter income to see advice";

if(totalExpense > income)
return "⚠️ Your expenses exceed your income.";

if(savings > income*0.3)
return "✅ Excellent savings habit!";

if(savings > income*0.2)
return "👍 Good savings.";

if(savings > income*0.1)
return "🙂 Try to increase savings.";

return "⚠️ You are saving very little.";
};

return (

<div className="container">

<h1>💰 SMART EXPENSE TRACKER</h1>

{/* Income */}

<div className="section">

<h3>Monthly Income</h3>

<input
type="number"
placeholder="Enter income"
value={income}
onChange={(e)=>setIncome(Number(e.target.value))}
/>

</div>

{/* Add Expense */}

<div className="section">

<h3>Add Expense</h3>

<input
type="text"
placeholder="Expense name"
value={expenseName}
onChange={(e)=>setExpenseName(e.target.value)}
/>

<input
type="number"
placeholder="Amount"
value={expenseAmount}
onChange={(e)=>setExpenseAmount(e.target.value)}
/>

<select
value={category}
onChange={(e)=>setCategory(e.target.value)}
>

<option>Food</option>
<option>Travel</option>
<option>Bills</option>
<option>Other</option>

</select>

<button onClick={addExpense}>Add</button>

</div>

{/* Savings Goal */}

<div className="section">

<h3>Savings Goal</h3>

<input
type="number"
placeholder="Enter goal"
value={goal}
onChange={(e)=>setGoal(Number(e.target.value))}
/>

<p>
Goal Progress: ₹{savings} / ₹{goal}
</p>

</div>

{/* Summary */}

<div className="summary">

<h3>Total Expenses: ₹{totalExpense}</h3>
<h3>Savings: ₹{savings}</h3>

</div>

{/* Advice */}

<div className="advice">

<h3>💡 Financial Advice</h3>

<p>{getAdvice()}</p>

</div>

{/* Chart */}

<h3>Expense Breakdown</h3>

<div style={{width:"300px",margin:"auto"}}>
<Pie data={chartData} />
</div>

{/* Expense List */}

<h3>Expense List</h3>

{expenses.map(item => (

<div key={item.id} className="card">

<div>

<b>{item.name}</b>

<p>
₹{item.amount} | {item.category}
</p>

</div>

<button
className="delete"
onClick={()=>deleteExpense(item.id)}
>

Delete

</button>

</div>

))}

</div>

);

}

export default App;