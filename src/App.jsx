import { useState } from "react";
import AddExpense from "./components/AddExpense";
import Card from "./components/Card";
import ExpenseItem from "./components/ExpenseItem";
// import ExpenseDetails from "./components/ExpenseDetails";

const App = () => {
  function createID (){
    if (typeof crypto !== undefined && crypto.randomUUID){
      return crypto.randomUUID();
    }
    return `${Date.now()} - ${Math.random().toString(16).slice(2)}`
  }

  function handleAddExpense (data){
    const newExpense = {id: createID, ...data};
    setExpenses((prev) => [newExpense, ...prev])
  }

  const [expenses, setExpenses] = useState([
    {id: createID(), title: "Jacket", amount: 150, category: "Shopping"},
    {id: createID(), title: "Food", amount: 20, category: "Bills"},
    {id: createID(), title: "Internet", amount: 25, category: "Shopping"}
  ]) 
  const totalAmount = expenses.reduce((sum, expense)=>{
    return sum + expense.amount
  },0);
  return (
    <div className="container px-24 py-12 w-full flex justify-center items-center flex-col md:px-8 ">
      <header>
        <h1 className="text-3xl font-semibold text-white">Expense Tracker App</h1>
      </header>
      <section className="flex justify-start w-full gap-5 mt-5">
        <Card title={ <p className="text-xl font-semibold">Total Amount : </p>}>
          <div className="text-white space-y-5">
           
            <span className="font-semibold text-lg">${totalAmount}</span>
          </div>
        </Card>
        <Card title={<p className="text-xl font-semibold">Expenses</p>}>
          <span className="text-white text-xl">{expenses.length}</span>
        </Card>
      </section>
      <section className="w-full">
        <AddExpense onAddExpense={handleAddExpense} />
      </section>

      <section className="w-full p-5 px-7 mt-5 border-2 rounded-lg shadow-2xl">
        <h3 className="text-3xl text-white font-semibold">Expenses</h3>
        <ul>
          {expenses.map(expense => (
            <ExpenseItem key={expense.key} expense= {expense}/>
          ))}
           


        </ul>
      </section>
    </div>
  );
};

export default App;
