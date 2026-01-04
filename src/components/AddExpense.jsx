import { useState } from "react";
import TextInput from "./TextInput";
import SelectInput from "./SelectInput";
const CATEGORIES = ["Food", "Transport", "Bills", "Shopping", "Other"];

const AddExpense = ({onAddExpense}) => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [error, setError] = useState("")

  const submit = ()=>{
    setError("")
    const cleanTitle = title.trim();
    const numberAmount = Number(amount);

    if(!cleanTitle){
      return setError("Title is required");
    }
    if(!Number.isFinite(numberAmount) || numberAmount < 0){
      return setError("Amount must be > 0");
    }

    onAddExpense({title: cleanTitle, amount: numberAmount, category})

    setTitle("")
    setAmount("")
    setCategory(CATEGORIES[0]);
  }
  const resetForm = ()=>{
    setTitle("")
    setAmount("")
    setCategory(CATEGORIES[0])
  }

  return (
    <div className="border-2 border-slate px-7 py-8 w-full bg-gray-800 rounded-lg drop-shadow-2xl mt-5">
      <h3 className="text-white text-2xl font-semibold  mb-8">Add Expense</h3>
      <div className="grid grid-cols-3 gap-5 ">
        <TextInput value={title} onChange={setTitle} label={"Title"} />
        <TextInput value={amount} onChange={setAmount} label={"Amount"} />
        <div>
          <SelectInput
            value={category}
            onChange={setCategory}
            options={CATEGORIES}
          />
        </div>
      </div>
      <div className="mt-4 space-x-2">
        <button
          className="text-white px-5 py-2 border rounded-lg hover:bg-sky-700 hover:border-sky-700 duration-300 cursor-pointer"
          type="button"
          onClick={submit}
        >
          Add
        </button>
        <button
          className="text-white px-5 py-2 border rounded-lg hover:bg-red-700 hover:border-red-700 duration-300 cursor-pointer"
          type="reset"
          onClick={resetForm}
        >
          Reset
        </button>
      </div>
      {error ? <p>{error}</p> : null}
    </div>
  );
};

export default AddExpense;
