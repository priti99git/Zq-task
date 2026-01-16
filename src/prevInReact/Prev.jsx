import React, { useState } from 'react'

const Prev = () => {
  const[item,setItem]=useState([2,2,3,])

  function addPrev(ne){
    setItem((prev)=>[...prev,ne])
    setItem((prev)=>[...prev,ne])

    // setItem([...item,ne])
    // setItem([...item,ne])
  }

  return (
    <div>

<button onClick={()=>addPrev(1)}>click</button>
      {item.map((i,ki)=>
      <ul key={ki}>
        <li>{i}</li>
      </ul>)}
    </div>
  )
}

export default Prev


