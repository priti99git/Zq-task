import React, { useState } from 'react'

const UseState = () => {
  const [count,setCount]=useState(0)
  return (
    <>
    <div className='m-3 p-3 justify-center items-center'>
      <h1 className='font-bold text-3xl' >count: {count}</h1>
     
        <button className=" p-2 m-3 border-gray-600 rounded-2xl bg-emerald-500 hover:bg-green-700 border-2" onClick={()=>setCount(count+1)}>Increment</button>
      
        <button className=" p-2 m-3 border-gray-600 rounded-2xl bg-emerald-500 hover:bg-green-700 border-2" onClick={()=>count>0?setCount(count-1):setCount(0)}>decrement</button>
   
      </div>
    </>
  )
}

export default UseState
