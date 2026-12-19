import { createContext, useContext, useState } from "react";

const CounterContext = createContext(null);

export function Counterprovider ({children}){
   const [count , setCount] = useState(0);
    
   const increment =  () => setCount((e) => e+1);
   const dcrement = () => setCount((e) => (e > 0 ? e-1 :0));
   const reset = () => setCount(0);


   return(
    <CounterContext.Provider value={{count,increment,dcrement,reset}}>
        {children}
    </CounterContext.Provider>
   )
}

export function useCounter() {
    const ctx = useContext(CounterContext);
    if(!ctx){
        throw new Error('usecounter must be used inside counterprovider')
    }
    return ctx;
}