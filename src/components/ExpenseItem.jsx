
const ExpenseItem = ({expense}) => {
  return (
    <li className="text-white flex items-center justify-between w-full leading-0.5 mt-2.5">
        <div>
            <div className="text-xl">{expense.title}</div>
            <div className="text-sm text-slate-400">{expense.category}</div>
        </div>
        <div className="font-semibold">
            ${expense.amount}
        </div>
    </li>
  )
}

export default ExpenseItem