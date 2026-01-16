import React, { useState } from 'react'
import User from './User'

const Effect = () => {
  const [count,setCount]=useState(0);
  return (
    <div>
      <h2>count : {count}</h2>
  <button onClick={()=>setCount(count+1)}>click</button>
      {/* {count<5 && <User counter={count}/>} */}
      <User/>
    </div>
  )
}

export default Effect
