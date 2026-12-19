import { Routes, Route } from "react-router-dom"
import Home from "./components/home"
import Contact from "./components/Contact"
import Profile from "./components/Profile"
const App = () => {
  return (
    <div>

      <Routes>
        <Route path="/" element={<Home/>} />
         <Route path="/contact" element={<Contact/>} />
          <Route path="/profile" element={<Profile/>} />
      </Routes>
    </div>
  )
}

export default App