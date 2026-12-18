import axios from 'axios'
import {  useState } from 'react';
const App = () => {
  const [userdata , setuserdata] = useState([])
  const handleClick = async ()=>{
      const response = await axios.get('https://picsum.photos/v2/list?page=2&limit=30');
      setuserdata(response.data)
      console.log(response.data)
  }

  let printUserdata = 'Ops u dont clicked on button'
  if(userdata.length > 0){
    printUserdata = userdata.map((ele) => (
     <a href={ele.url} target='_blank'>
       <div key={ele.id} className="flex flex-col items-center h-40 w-40 overflow-hidden">
        <img
          src={ele.download_url}
          alt={ele.author}
          className="h-full w-full rounded-lg object-cover"
        />
        <p className="mt-1 text-lg text-white-400">{ele.author}</p>
      </div>
     </a>
    ))
  }
  return (
    <div className="flex  flex-col items-center mt-4 ">
        
        <h1 className="text-3xl text-blue-500">After clicking the button u will see the magice :</h1>
       
         <button onClick={handleClick} className="p-2 cursor-pointer  bg-blue-500 rounded-xl mt-5">Click me</button>
         <div className='mt-4 flex gap-4 flex-wrap justify-evenly'>{printUserdata}</div>
    </div>
  )
}

export default App