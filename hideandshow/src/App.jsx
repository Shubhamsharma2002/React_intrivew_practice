import { useState } from "react";

const App = () => {
  const [text, setText] = useState("");
  const [visible, setVisible] = useState(false);

  const toggleVisibility = () => {
    setVisible((prev) => !prev);
  };

  return (
    <div className="flex flex-col items-center gap-3 mt-5">
      <h1 className="text-xl font-semibold">Password Toggle</h1>

      <div className="flex gap-2">
        <input
          type={visible ? "text" : "password"}
          placeholder="Enter password"
          aria-label="Password"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="border rounded px-2 py-1"
        />
        <button
          type="button"
          onClick={toggleVisibility}
          aria-pressed={visible}
          aria-label={visible ? "Hide password" : "Show password"}
          className="border rounded px-3 py-1 cursor-pointer"
        >
          {visible ? "Hide" : "Show"}
        </button>
      </div>
    </div>
  );
};

export default App;