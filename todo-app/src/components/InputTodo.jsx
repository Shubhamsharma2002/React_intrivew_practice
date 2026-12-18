
const InputTodo = () => {
  return (
         <div className="mt-5 justify-center flex gap-5">
        <input type="text" placeholder="Enetr task here"  className="p-1 border border-blue-500 rounded"/>
        <input type="date" placeholder="Enetr task here"  className="p-1 border border-blue-500 rounded"/>
        <button className="bg-blue-500 p-1 rounded text-white cursor-pointer">Add Task</button>
      </div>
  )
}

export default InputTodo