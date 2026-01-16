import React, { useState ,useEffect} from 'react'
import "./Styles.css"

const getLocatData=()=>{
  const lists=localStorage.getItem("mytodo")
  if(lists){
    return JSON.parse(lists)
  }else{
    return []
  }
}

const Todo = () => {
  const [inputData,setInputData]=useState("")
  const [items,setItems]=useState(getLocatData)
  const [isEditItem,setIsEditItem]=useState("")
  const [toggleBut,setToggleBtn]=useState(false)

  const addItems=()=>{
    if(!inputData){
      alert("fill the data")
console.log();

    }else if(inputData && toggleBut){
      setItems(
        items.map((curr)=>{
          if(curr.id === isEditItem){
            return {...curr,name:inputData}
          }
          return curr;

        })
      )
    setInputData("")
    setIsEditItem(null)
    setToggleBtn(false)

    }else{
      const myNewInpurData={
        id:new Date().getTime().toString(),
        name:inputData
      }
      setItems([...items,myNewInpurData])
      setInputData("")
    }
  }

// edit
const editItems=(index)=>{
  const item_todo_edit=items.find((curr)=>{
    return curr.id === index
  })
  setInputData(item_todo_edit.name)
  setIsEditItem(index)
  setToggleBtn(true)
}


  // delete

  const deleteItem=(index)=>{
    const updatedItems=items.filter((curr)=>{
      return curr.id !== index;
    })
    setItems(updatedItems)
  }

  const removeAll=()=>{
setItems([])
  }

  useEffect(()=>{
localStorage.setItem("mytodo",JSON.stringify(items))
  },[items])


  return (
    <>
      <div className='main-div'>
        <div className='child-div'>
          <figure>
            <img src='https://cdn-icons-png.freepik.com/256/8476/8476658.png?semt=ais_hybrid' alt='todoimage'></img>
            <figcaption>Add your list here</figcaption>
          </figure>
          <div className='addItems'>
            <input type='text'placeholder='your tasks'className='form-control'value={inputData} onChange={(e)=>setInputData(e.target.value)}></input>

            {
            toggleBut?(<i className="fa fa-solid fa-plus add-btn" onClick={addItems} ></i>

            ):(
            <i className="far fa-solid fa-edit add-btn" onClick={addItems} ></i>)
            }

{/* 
            <i className="fa fa-solid fa-plus add-btn" onClick={addItems} ></i> */}
            {/*  */}
            <div className='showItems'>

              {items.map((curr,index)=>{
                return (<div key={index} className='eachItem'>
                  <h3 className='text-white'>{curr.name}</h3>
                  <div className='todo-btn'>
                  <i className="far fa-solid fa-edit add-btn" onClick={()=>editItems(curr.id)}></i>
                  <i className="far fa-solid fa-trash-alt add-btn" onClick={()=>deleteItem(curr.id)}></i>
                  </div>
                </div>)
              })

              }


              {/* <div className='eachItem'>
                <h3 className='text-white'>mangoo</h3>
                <div className='todo-btn'>
                <i className="far fa-solid fa-edit add-btn"></i>
                <i className="far fa-solid fa-trash-alt add-btn"></i>
                </div>
              </div> */}
            </div>
          </div>
          <div className="showItems">
            <button className='btn effect04'data-sm-link-test="Remove All"
            onClick={removeAll}><span>Check List</span></button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Todo
