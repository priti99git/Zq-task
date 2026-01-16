
import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux';
import { add } from "./store/cartSlice";
import { useParams } from 'react-router-dom';
const Product = ({ selectedProduct }) => {
  const dispatch = useDispatch()
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // const id = selectedProduct

const {id}=useParams()
console.log(id),"id";
  const app=async()=>{
    try{
      let url=`https://fakestoreapi.com/products/${id}`
      let res=await fetch(url)
      let data=await res.json()
      setProduct(data)
      console.log(data);
      
      setLoading(false)

    }catch(err){
      console.log(err);
      setError("failed to load product")
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!selectedProduct) {
      console.log("its having error");
      setError("invalid error")
      setLoading(false)
      return
    }
app();
    // fetch(`https://fakestoreapi.com/products/${id}`)
    //   .then((res) => {
    //     return res.json()
    //   })
    //   .then((data)=>{
    //     setProduct(data)
    //     setLoading(false)
    //   })
    //   .catch((error) => {
    //     console.error(`Not able to get Product details`, error)
    //     setError("failed to load product")
    //     setLoading(false)
    //   })
        },[id]);
          function addToCart(product){
            console.log("added to cart");
            dispatch(add(product))
          }

console.log('ProductId:', selectedProduct);

if (loading) {
  return <div>Loading...</div>;
}
if (error) {
  return <div>{error}</div>;
}
if (product) {

  return (
    <>
    <div className='m-3 p-3  bg-amber-50'>

      <ul className='border-2 rounded-2xl border-b-gray-300 text-amber-50 m-3 p-4'>
        <li key={product?.id}>Product Id :- {product?.id}</li>
        <h2 className="text-gray-400">Product Name</h2>
        <h1 className='text-gray-600 font-bold'>{product?.title}</h1>
<div className='flex justify-center'>
        <img className="w-[12rem] h-[12rem] flex" src={product?.image} alt='product image'/>
        </div>
        <h2 className="text-gray-400 m-3">Product Name</h2>

        <h2 className='text-gray-500 font-bold m-3'>{product?.description}</h2>
        
        <p className="text-teal-600 mt-2 m-3 font-semibold text-lg">
                MRP: ₹{Math.round(product.price)}
              </p>

<div className='m-2 p-2 flex justify-center'>
        <button className='bg-teal-500 hover:bg-teal-700 text-white font-bold rounded-xl px-4 py-4 mb-3' onClick={()=>addToCart(product)}>Add to Cart</button>
        
        </div>
      </ul>

    </div>
    </>
  )
}
}

export default Product
