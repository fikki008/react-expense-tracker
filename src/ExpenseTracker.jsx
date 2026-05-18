import React, { useState } from 'react'
import "./ExpenseTracker.css"
function ExpenseTracker () {

   const [transactions, setTransactions] = useState(
     [
  {id: 1,
   description: "Salary",
   amount: 5000,
  },
   {id: 2,
   description: "Rent",
   amount:-600,
  },
   {id: 3,
   description: "Food",
   amount: 400,
  },
     ]
  );
  const balance = transactions.reduce(
    (total, transaction) => total + transaction.amount, 0);
  
    const [description, setDescription] = useState("");
    const [amount, setAmount] = useState("");

  function handleSubmit (e) {
    e.preventDefault()
    if (description === "" || amount === ""){ return }

    const newTransaction = {
      id: transactions.length + 1,
      description: description,
      amount: parseFloat(amount)
    }
    setTransactions([...transactions, newTransaction])
    setDescription("")
    setAmount("")
  }
  function handleDelete (id) {
    setTransactions(transactions.filter((transaction) => 
      transaction.id != id))
  }

  return (
   <div className='container'>
    <h1 className='balance-text'>Balance: {balance} </h1>
    <ul className='list-container'>
       { transactions.map((transaction, index) => (
        <li  key={transaction.id} 
        > <span>{transaction.description} : </span>  <span style={{ color : transaction.amount < 0 ? "red" : "green"}}> {transaction.amount < 0 ? "-$" : "$"}{Math.abs(transaction.amount)}
        <button onClick={() => handleDelete(transaction.id)} className='delete-btn'>Delete</button>
        </span>
        </li>
       ))}
      </ul>
    
   <form onSubmit={handleSubmit}>
       <input type="text" 
       value={description}
       placeholder='Desc'
       onChange={(e) => setDescription(e.target.value.charAt(0).toUpperCase() + e.target.value.slice(1))}
       />
        <input type="number"
        value={amount}
        placeholder='Amt'
        onChange={(e) => setAmount(e.target.value)}
        />
        <button className='add-btn'>Add Transaction</button>
   </form>
   </div>
  )
}

export default ExpenseTracker;