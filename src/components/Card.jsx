
const Card = ({title, right, children}) => {
  return (
    <div className="">
        <div className=" card border-2 border-slate px-5 py-4 w-full bg-gray-800 rounded-lg drop-shadow-2xl">
            <div className="header text-white text-2xl font-semibold pb-5">
                <div className="headerText">{title}</div>
                {right? <div> {right} </div> : null}
            </div>

            <div className="body">
                {children}
            </div>
        </div>
    </div>
  )
}

export default Card