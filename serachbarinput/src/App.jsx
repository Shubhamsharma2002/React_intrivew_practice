import { useState } from "react"

const App = () => {
  const [text, setText] = useState("")
  const [copied, setCopied] = useState(false)

  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch (error) {
      console.error("Copy failed", error)
    }
  }

  return (
    <div className="flex gap-4 justify-center mt-5">
      <input
        type="text"
        placeholder="type something"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="border border-blue-400 rounded px-2"
      />
      <button
        onClick={handleClick}
        disabled={copied || !text.trim()}
        className="bg-blue-500 text-white px-3 py-1 rounded-sm cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
      >
        {copied ? "Copied!" : "Copy"}
      </button>
    </div>
  )
}

export default App