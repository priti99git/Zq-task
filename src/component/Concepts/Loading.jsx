import React from 'react';
import { useState } from 'react';
function Loading(){
  // const [loading,setLoading] = useState(false);
  // const [load,setLoad] = useState(true);

  // using usestate for an object
  // const initialObject={
  //   name:"",
  //   age:"",
  // }
  // const [user,setUser] = useState(initialObject)

  // function handleForm(e){
  //   setUser({...user,[e.target.name]:e.target.value})

  // }
// console.log(user);

  // using usestate for an array


 const userlist=[{
  id:1,
  name:"Raj",
 },{
  id:2,
  name:"Rajesh",
 },]

 const [user,setUser] = useState(userlist)
const handelSubmit=(newUser)=>{
setUser([...user,{
  id:user.length+1,name:newUser
}])
console.log(userlist);

}
  return (
    <>
    {/* <div className='font-bold'> your loading componenet 
      <button className='bg-sky-400 flex rounded-2xl p-2 hover:bg-amber-600' onClick={()=>setLoading((prev)=>!prev)}> toggle</button>
      {loading ?<h1>Loading...</h1>:<h1>Your data is displayed</h1>}
    </div>

    <div>
      {load?<h1>Hello</h1>:<h1>Bye</h1>}
      <button className='bg-red-400' onClick={()=>setLoad((prv)=>!prv)}>double</button>
    </div> */}


{/* for form handling so that prev value is not lost */}
    {/* <div>
      <form className='flex flex-col gap-2 font-bold text-amber-50'>
      <p>{JSON.stringify(user)}</p>

        <label>Name</label>
        <input  type='text' name='name' onChange={handleForm} ></input>
        <label>Age</label>
        <input type='number' name='age' onChange={handleForm}></input>
      </form>
    </div> */}

    {/* usng now for array in usestate */}
    <div>
      <form >
      <p>{JSON.stringify(user)}</p>

      <label>entries add</label>
      <input type='text' name='name' ></input>
      <button onClick={(e)=>handelSubmit(e.target.value)}>submit</button>
      </form>
      
      
    </div>
    </>
  )
}
export default Loading;