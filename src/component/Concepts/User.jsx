import React, { useEffect, useState } from 'react'

const User = () => {

  const [users,setUsers]=useState([]);
  const [refresh,setRefresh]=useState(false)

  function getUser(){
    const url="https://jsonplaceholder.typicode.com/users";
    return fetch(url)
    .then((data)=>data.json())
  }

  // const conn=dbconnect();
  // console.log("MOunting always rendering whenever component is rendered,state is changed");
  
  // useEffect(()=>{
  //   // console.log("re-rendering...",counter);
  //   conn.connect()

  //   return ()=>{
  //     // console.log("unmounting",counter);
  //     conn.disconnect()
      
  //   }
    
  // },[])
  // []=>only once when page is loaded
  //[state,prop]=>on first rendering and whenever state or props 's value is changed ,which are passed in array] as a dependency

  useEffect(()=>{
    getUser()
    .then((res)=>setUsers(res))
  },[refresh])


  return (
    <div>
      <h1>user component</h1>
      <button onClick={()=>setRefresh(refresh =>!refresh)}>refresh</button>
      {users.map((u)=>(
        <ul key={u.id}>
          <li>{u.name}</li>
        </ul>
      ))}
    </div>
  )
}

export default User
