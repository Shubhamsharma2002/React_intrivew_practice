
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Counterprovider } from './context/CounterContext.jsx'

createRoot(document.getElementById('root')).render(
 <Counterprovider>
  <App/>
 </Counterprovider>
)
