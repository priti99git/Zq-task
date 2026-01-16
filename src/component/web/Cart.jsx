import React from 'react'
import { useSelector } from 'react-redux'
import RootLayout from './RootLayout'
import { remove, updateQuantity ,applyTempUpdate} from './store/cartSlice'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const Cart = () => {
  const dispatch=useDispatch()
  const navigate=useNavigate()
  const handleRemove=(id)=>{
dispatch(remove(id))
  }
  const {items:cartItems,tempItems,totalPrice}=useSelector(state=>state.cart)
  const handleUpdateQuantity=(id,quantity)=>{
    dispatch(updateQuantity({id,quantity}))
    console.log(id,quantity);
    
  }

  const handleApplyUpdates=()=>{
    tempItems.forEach((product) => {
      dispatch(applyTempUpdate(product.id))
      console.log(product.id,"pro");
      
      
    });
  }

  return (
    <>
    <h1 className='m-4 text-gray-500'>Your Cart</h1>
    <div className='flex justify-center'>
      {cartItems.length===0?(<div><h1 className='font-bold text-gray-600'>Your Cart is empty</h1>
      <button className='bg-teal-500 hover:bg-teal-700 text-white font-bold rounded-xl px-4 py-1 my-7' onClick={()=>navigate("/")}>Back to home</button></div>):
    ( <div className='flex justify-center bg-amber-50'>
     <div className='font-bold grid grid-cols-1 text-white gap-7'>

    {cartItems.map((product)=>(
      <div className='m-4 text-gray-500' key={product.id}>
       <div className=''>
        <div className="max-w-sm rounded overflow-hidden shadow" >
        {/* <h1 className='m-3'>{product.id}</h1> */}
          <div className='text-black'>{product.title}</div>
    {/* <div className="font-bold text-xl mb-2 text-sky-800">Product :{product.title}</div> */}
<div className='flex justify-center m-2'>
  <img className="w-[9rem] h-[8rem] flex justify-center items-center mb-5 " src={product.image} alt="Sunset in the mountains"/>
</div>

  <div className="px-6 py-4 m-4 mb-4 overflow-y-auto max-h-32">
    {/* <p class="text-gray-500 text-base">Details : 
   {product.description}
    </p> */}
  </div>
  <div className=' text-teal-500'>MRP. {Math.round(product.price)}</div>
  <div className=' text-teal-500'>Category: {product.category}</div>
  
 
  {/* <br></br> */}
  <span className='flex items-center justify-between'>
  <input className='border-1 border-gray-400 rounded' type="number" min={1} value={tempItems.find((tempItems)=>tempItems.id===product.id)?.quantity || product.quantity} onChange={(e)=>handleUpdateQuantity(product.id,parseInt(e.target.value))}></input>

  <div className="m-2  border-0 mt-auto flex justify-center">
    <button className='bg-teal-500 hover:bg-teal-700 text-white px-2 font-bold rounded-full ' onClick={()=>handleApplyUpdates(product?.id)}>Update</button>
  </div>
  </span>
  <div className="m-2 p-2 border-0 mt-auto flex justify-center">

<button className='bg-red-500 px-2 hover:bg-red-700 text-white font-bold rounded-full ' onClick={()=>handleRemove(product?.id)}>Remove</button>
</div>

</div>
</div>
        </div>
    ))}
    <div className='m-2 p-2 flex justify-center'>
        <button className='bg-teal-500 hover:bg-teal-700 text-white font-bold rounded-xl px-4 py-4 mb-3' onClick={()=>navigate("/")}>Back to shoping</button>
        </div>
    </div>
    
    </div>)}

    <div className=''><p className='rounded shadow m-3 font-bold text-2xl text-gray-600 mx-4 px-3'>Total Price : {Math.round(totalPrice)} </p></div>
    </div>
    </>
  )
}

export default Cart
