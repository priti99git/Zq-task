

import { useEffect, useState } from "react"

// function getSavedValue(key,initialvalue){
//   const savedValue=JSON.parse(localStorage.getItem(key))
//   if (savedValue) return savedValue

//   if (initialvalue instanceof Function) return initialvalue()
//     return initialvalue
// }

// export const useLocalStorage=(key,initialvalue)=>
//   {
//     const [state,setState]=useState(()=>{
//       return getSavedValue(key,initialvalue)
//     })

// useEffect(()=>{
//   localStorage.setItem(key,JSON.stringify(state))
// },[key,state])

//     return [state,setState]
//   }




// export const useLocalStorage=(key,initialvalue)=>{

//   const [value,setValue]=useState(()=>{
//     const lcValue=localStorage.getItem(key);
//     return lcValue?JSON.parse(lcValue):initialvalue;
//   })

//   useEffect(()=>{
//       localStorage.setItem(key,JSON.stringify(value))
//   },[key,value])

//   return [value,setValue]
// }

// export default useLocalStorage




export const useLocalStorage = (key, initialValue) => {
  const [state, setState] = useState(() => {
    const localValue = localStorage.getItem(key);
    try {
      return localValue ? JSON.parse(localValue) : initialValue;
    } catch (error) {
      console.error('Error parsing localStorage value:', error);
      return initialValue; // Fallback to the initial value if parsing fails
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state));
  }, [key, state]);

  return [state, setState];
};

export default useLocalStorage;
