// export const usePrevValue=(value)={
  
// }

import React, { useEffect, useRef, useState } from 'react'

const UsePrevValue = () => {
const [value,setValue]=useState("")
const prevValue=useRef("")

useEffect(()=>{
  prevValue.current=value
},[value])

  return (
    <div>
      <input className='border-2 border-amber-400' type='text' onChange={(e)=>setValue(e.target.value)}></input>
      <h1>current value {value}</h1>
      <h1>previous value {prevValue.current}</h1>
    </div>
  )
}

export default UsePrevValue


