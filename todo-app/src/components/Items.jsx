

const Items = () => {
  return (
          <div className="mt-5  justify-center flex gap-5">
          <div className="p-2">Book Reading</div>
          <div className="p-2">28/04/2002</div>
          <div className="flex gap-3 p-2">
             <button className="bg-red-500 p-1 rounded text-white cursor-pointer">Delete Task</button>
              <button className="bg-green-500 p-1 rounded text-white cursor-pointer">Edit Task</button>
          </div>

      </div>
  )
}

export default Items