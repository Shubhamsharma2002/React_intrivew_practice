import Appname from "./components/Appname"
import InputTodo from "./components/InputTodo"
import Items from "./components/Items"


const App = () => {
  return (
    <div className="text-center mt-5 ">
      {/* section 1 */}
       <Appname/>
      {/* setiont 2 */}
      <InputTodo/>

      {/* section 3 */}
      <Items/>

    </div>
  )
}

export default App