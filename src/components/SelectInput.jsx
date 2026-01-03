
const SelectInput = ({label, value, onChange, options}) => {
  return (
    <select value={value}
     onChange={(e)=> onChange(e.target.value)}
     className="w-full bg-transparent placeholder:text-white text-white text-sm border border-slate-300 rounded-md px-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow">
     {options.map(opt => (
        <option key={label} value={opt}>
            {opt}
        </option>
     ))}
    </select>
  )
}

export default SelectInput