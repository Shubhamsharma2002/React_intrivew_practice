
import { useState } from "react";

const App = () => {
  const [text, setText] = useState("");
  const [history, setHistory] = useState([""]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleChange = (e) => {
    const newText = e.target.value;

    const newHistory = history.slice(0, currentIndex + 1);

    newHistory.push(newText);

    setHistory(newHistory);
    setCurrentIndex(newHistory.length - 1);
    setText(newText);
  };

  const undoHandler = () => {
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;

      setCurrentIndex(newIndex);
      setText(history[newIndex]);
    }
  };

  const redoHandler = () => {
    if (currentIndex < history.length - 1) {
      const newIndex = currentIndex + 1;

      setCurrentIndex(newIndex);
      setText(history[newIndex]);
    }
  };

  return (
    <div>
      <h2>Text Editor</h2>

      <textarea
        value={text}
        onChange={handleChange}
        placeholder="Type something..."
      />

      <br />

      <button
        onClick={undoHandler}
        disabled={currentIndex === 0}
      >
        Undo
      </button>

      <button
        onClick={redoHandler}
        disabled={currentIndex === history.length - 1}
      >
        Redo
      </button>
    </div>
  );
};

export default App;
