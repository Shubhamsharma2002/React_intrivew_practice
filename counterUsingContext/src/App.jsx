import { useCounter } from "./context/CounterContext"



const App = () => {
  const {count ,increment ,dcrement,reset} = useCounter()
  return (
    <div className="flex items-center flex-col mt-5">
      <h1 className="text-2xl font-bold text-blue-500">Counter App using context Api : </h1>
      <h4 className="text-xl font-semibold text-white mt-5">Current Count is : {count}</h4>
      <div className="flex gap-6 mt-6">
      <button onClick={increment} className="p-2 bg-amber-600 rounded-xl cursor-pointer m-1">Increment</button>
      <button disabled = {count <=0} onClick={dcrement} className="p-2 bg-blue-700 rounded-xl cursor-pointer m-1 disabled:opacity-40 disabled:cursor-not-allowed">Decrement</button>
      <button onClick={reset} className="p-2 bg-red-600 rounded-xl cursor-pointer m-1">Reset</button>
      </div>
    </div>
  )
}

export default App