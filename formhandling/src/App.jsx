import { useState } from "react";

const App = () => {
const submitHandler =(e)=>{
  e.preventDefault();
  console.log("submited by", title)
  settitle('')
}
const [title,settitle]= useState(' ')
  return (
    <div className="text-center mt-3">
      <form action="" onSubmit={(e)=>{
        submitHandler(e);
      }}>
        <input type="text" placeholder="enter something" value={title} onChange={(e)=>{
         settitle(e.target.value)
        }}/>
        <button type="submit">Submit</button>
      </form>
    </div>
  )
}

export default App