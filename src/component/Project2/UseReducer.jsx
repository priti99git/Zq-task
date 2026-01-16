import React, { useReducer } from 'react'

const UseReducer = () => {

  const reducer=(state,action)=>{
if(action.type==="INCR"){
  state=state+1
}
if(state>0 && action.type==="DECR"){
  state=state-1
}
if(action.type==="MUL"){
  state=state*state
}
return state
  }
  const intialData=1
  const [state,dispatch]=useReducer(reducer,intialData)
  return (
    <div>
          <div className='m-3 p-3 justify-center items-center'>
      <h1 className='font-bold text-3xl' >count: {state}</h1>
     
        <button className=" p-2 m-3 border-gray-600 rounded-2xl bg-emerald-500 hover:bg-green-700 border-2" onClick={()=>dispatch({type:"INCR"})}>Increment</button>
      
        <button className=" p-2 m-3 border-gray-600 rounded-2xl bg-emerald-500 hover:bg-green-700 border-2" onClick={()=>dispatch({type:"DECR"})}>decrement</button>
       
        <button className=" p-2 m-3 border-gray-600 rounded-2xl bg-emerald-500 hover:bg-green-700 border-2" onClick={()=>dispatch({type:"MUL"})}>Multiply</button>
   
      </div>
    </div>
  )
}

export default UseReducer
