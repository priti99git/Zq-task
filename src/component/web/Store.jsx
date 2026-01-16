
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getProducts } from "./store/productSlice";
import Search from "./Search";

const Store = ({ setSelectedProduct }) => {
  // const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchVal, setSearchVal] = useState("");
  const { data: products } = useSelector((state) => state.product);

  const [filterr, setFilterr] = useState("All");
// console.log(selectedProduct,"selected products");
// console.log(products,"selected");
  const api = async () => {
    try {
      dispatch(getProducts());
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    api();
  }, []);

  const handleClick = (id) => {
    setSelectedProduct(id);
    navigate(`/product/${id}`);
  };

  const handleSearch = (term) => {
    setSearchVal(term);
  };
// search
  // const searchProduct = products.filter((product) =>
  //   product.title.toLowerCase().includes(searchVal.toLowerCase())
  // );

  const handleCategory = (cat) => {
    console.log(cat);
     setFilterr(cat) 
      // console.log(filterCategory, "its filter");  
    }
//filtering category
  // const filterCategory =filterr!=="All" ? products.filter((product) => filterr === product.category  
  // ):products


const filteredProducts=products.filter((product)=>product.title.toLowerCase().includes(searchVal.toLowerCase())).filter((product)=>filterr==="All"?true:product.category===filterr)
  // const setFilteredData=()=>{
  //   if(filterr==="All"){
  //     setFilteredData(filterr)
  //   }else{
  //     const filterCategory =filterr!=="All" ? products.filter((product) => filterr === product.category  
  //   ):products
  //   }
  // }
  // const category=()={
  //   if (filter ==="All"){
  //     setFilterr()
  //   }
  // }

  // function all(cat,term){
  //   handleCategory(cat);
  //   handleSearch(term);
  // console.log();
  // }
  // console.log(all);
  

  return (
    <>
      {/* category search */}

      <div className="">
      <h1 className="text-center text-xl font-bold text-white py-2 bg-gradient-to-r from-teal-400 to-teal-500">
        Product Dashboard
      </h1>
        <h1 className="text-gray-400 flex justify-center">Category</h1>
        <span className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 px-4 pb-2">
          <button
            className=" bg-teal-400/70 text-white text-xl text-bold rounded border-2"
            onClick={() => handleCategory("All")}
          >
            All
          </button>
          <button
            className=" bg-teal-400/70 text-white text-xl text-bold rounded border-2 "
            onClick={() => handleCategory("men's clothing")}
          >
            Men
          </button>
          <button
            className=" bg-teal-400/70 text-white text-xl text-bold rounded border-2 "
            onClick={() => handleCategory("women's clothing")}
          >
            Women
          </button>
          <button
            className=" bg-teal-400/70 text-white text-xl text-bold rounded border-2"
            onClick={() => handleCategory("electronics")}
          >
            Electornic
          </button>
          <button
            className="bg-teal-400/70 text-white text-xl text-bold rounded border-2"
            onClick={() => handleCategory("jewelery")}
          >
            Jewerely
          </button>
        </span>
      </div>
      <Search handleSearch={handleSearch} />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4 pb-8">

{/* {all.map((product)=>( */}
         {filteredProducts.map((product) => (
          // {searchProduct.map((product) => (
          <div
            className="max-w-sm  bg-white rounded-lg overflow-hidden shadow-lg hover:scale-105 hover:shadow-2xl"
            key={product.id}
          >
            <div className="h-20px">
            <img
              className="w-full h-[14rem] object-cover"
              src={product.image}
              alt={product.title}
            />
            </div>
            <div className="p-6">
              <h2 className="text-lg font-semibold text-gray-800 truncate">
                {product.title}
              </h2>
              <p className="text-teal-600 mt-2 font-semibold text-lg">
                MRP: ₹{Math.round(product.price)}
              </p>
              <p className="text-gray-500 mt-1">Category: {product.category}</p>
              <div className="flex justify-center mt-4">
                <button
                  className="bg-teal-500 hover:bg-teal-600 text-white font-bold py-2 px-2 m-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-300 transition-all duration-300"
                  onClick={() => handleClick(product.id)}
                >
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Store;
