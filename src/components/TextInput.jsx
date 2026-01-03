 
const TextInput = ({label, value, onChange, type="text"}) => {
  return (
    <div class="relative">
    <input
      className="peer input-fields"
      value={value}
      type={type}
      onChange={(e)=> onChange(e.target.value)}
    />
    <label class="label-field">
      {label}
    </label>
  </div>
  )
}

export default TextInput