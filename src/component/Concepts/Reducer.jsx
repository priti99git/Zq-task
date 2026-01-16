import React, { useReducer } from 'react'

const Reducer = () => {

  const todoTask={
    add:"ADD_TODO",
    delete:"DELETE_TODO",
    reset:"RESET_TODO",
  }
  const initialState=[]
  const reducer=(state,action)=>{
    switch(action.type){
      case todoTask.add:

      return [...state,{
        id:state.length+1,
        name:action.payload
      }]
      case todoTask.delete:
    return state.filter(d=>d.id !== action.payload)
 case todoTask.reset:
  return init(action.payload)
  default:return state

  }
  }
  const [todo,dispatch]=useReducer(reducer,initialState,init)

  function init(initialState){
    return initialState
  }
  return (
    <>
    <h1>todo list {todo.length}</h1>
    <input type="text" placeholder='enter todo' onBlur={(e)=>dispatch({type:todoTask.add,payload:e.target.value})} />
    <button className='m-3 p-4 text-amber-50' onClick={()=>dispatch({type:todoTask.reset,payload:initialState})}>reset</button>
   
    <br></br>

    {todo.map((t)=>(
      <ol key={t.id}><li>{t.id} : {t.name}
      <span><button className='m-3 p-4 text-amber-50' onClick={()=>dispatch({type:todoTask.delete,payload:t.id})}>delete</button></span></li></ol>
    ))}
    </>
  )
}

export default Reducer
