import { useEffect ,useState} from "react"
import React from 'react'


const Product1 = () => {
  const [products,setProducts]=useState([])
  useEffect(()=>{
    fetch('https://fakestoreapi.com/products')
    .then(res=>res.json())
    .then(data=>setProducts(data))
  },[])
  
  return (
    <>
    <div className="bg-gray-100 min-h-screen m-4 p-4">
    <h1 className="text-5xl text-green font-bold text-center m-4" >Product DashBoard</h1>
    <div className="grid grid-cols-4 gap-4">
      {products.map((product)=>(
        <div className="border rounded p-4 m-3 text-center" key={product.id}>
          <img src={product.image} alt={product.title} className="w-full h-59 object-cover mb-2 mt-4 p-3" />
          <h2 className="text-lg font-semibold mb-2 p-3">{product.title}</h2>
          <p className="text-gray-600 mb-2 p-3">${product.price}</p>
          <button className="bg-blue-500 text-white px-4 py-4 m-4 rounded hover:bg-blue-600">Add to Cart</button>
        </div>
      ))}
      </div>
      </div>
    </>
  )
}

export default Product1
