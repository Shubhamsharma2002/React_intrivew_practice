
import { useRef, useState } from "react";

const App = () => {

  const [time, setTime] = useState(0);
  const timerRef = useRef(null);

  const start = () => {
    if (timerRef.current !== null) return;

    timerRef.current = setInterval(() => {
      setTime(prev => prev + 1);
    }, 1000);
  };

  const stop = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  };

  const reset = () => {
    stop();
    setTime(0);
  };

  return (
    <div className="flex flex-col items-center mt-10 gap-6">

      <h1 className="text-3xl font-bold text-blue-500">
        Stopwatch
      </h1>

      <h2 className="text-5xl font-bold">
        {time}s
      </h2>

      <div className="flex gap-4">

        <button onClick={start}
          className="bg-green-600 text-white p-3 rounded-lg cursor-pointer">
          Start
        </button>

        <button onClick={stop}
         disabled={time<=0}
          className="bg-red-600 text-white p-3 rounded-lg cursor-pointer">
          Stop
        </button>

        <button onClick={reset}
          className="bg-blue-600 text-white p-3 rounded-lg cursor-pointer">
          Reset
        </button>

      </div>
    </div>
  );
};

export default App;
