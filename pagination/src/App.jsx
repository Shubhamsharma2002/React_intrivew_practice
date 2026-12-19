import { useEffect } from "react"

const App = () => {
  let num = 1;
  useEffect(()=>{
    setTimeout(()=>{
         console.log(num);
         num++;
    },0)
  })
  return (
   <div className="flex flex-col items-center">
        <h1 className="mt-5 font-bold text-2xl">welcome to the pagination world.</h1>
        <button className=" bg-blue-500 mt-5 p-1 rounded-xs text-xl cursor-pointer">Click me</button>
   </div>
  )
}

export default App