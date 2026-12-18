import { useEffect, useState } from "react";

const App = () => {
  const [notes, setNotes] = useState("");
  const [details, setDetails] = useState("");
  const [task, settask] = useState(()=>{
    const savedtask = localStorage.getItem("my_task");
    return savedtask ? JSON.parse(savedtask):[];
  });

  useEffect(()=>{
    localStorage.setItem("my_task",JSON.stringify(task));
  },[task]);
  const submitHandler = (e) => {
    e.preventDefault();
    if(!notes.trim() && !details.trim()) return;
    console.log("submited");
    console.log(notes);
    console.log(details);
    const copynewtask = [...task, { notes, details }];

    settask(copynewtask);
    console.log(copynewtask);
    setNotes("");
    setDetails("");
  };
    const deleteHandler = (idx) => {
    const updatedTasks = task.filter((_, index) => index !== idx);
    settask(updatedTasks);
  };
  return (
    <>
      <div className="flex justify-center mt-5">
        <form onSubmit={submitHandler} className="flex flex-col gap-3 w-80">
          <input
            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            type="text"
            placeholder="Enter task"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />

          <textarea
            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            rows="3"
            placeholder="Explain your task"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          />

          <button
            type="submit"
            className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Submit
          </button>
        </form>
      </div>
      <div className="w-full px-6">
        <hr className="w-full my-6 border-t-4  border-white-700 " />
        <h1 className="text-2xl font-bold text-blue-500 text-center">
          Notes Are Here
        </h1>
        <div className="flex flex-wrap justify-center gap-4 mt-4">
          {task.map((item, idx) => (
            <div
              key={idx}
              className="w-64 p-4 bg-slate-800 border border-slate-700 rounded-xl text-white shadow-md"
            >
              <h2 className="text-lg font-bold text-indigo-400">
                {item.notes}
              </h2>
              <p className="text-sm text-slate-300 mt-1">{item.details}</p>
                          <button
                onClick={() => deleteHandler(idx)}
                className="mt-4 w-full py-1.5 bg-red-600 hover:bg-red-500 text-white text-sm font-medium rounded-lg transition cursor-pointer"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default App;
