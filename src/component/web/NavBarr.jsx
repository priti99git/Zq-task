import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const NavBarr = () => {
  const {items:cartItems} = useSelector((state) => state.cart);
  console.log(cartItems, "k");
  return (
    <div>
      <nav className="flex items-center justify-between flex-wrap bg-teal-500 ">
        <div className="flex items-center text-white mr-6 px-3">
          <Link to="/">
            <span className="font-semibold tracking-tight text-2xl">
              Products
            </span>
          </Link>
        </div>
       
        {/* <div className="w-full block flex-grow lg:flex lg:items-center lg:w-auto"> */}
          <div className="text-xl lg:flex-grow"></div>
          <div className="flex items-center justify-end font-bold px-3">
            <Link to="/cart">
              <button className="inline-block text-2xl leading-none border rounded text-white border-white hover:border-transparent hover:text-teal-500 hover:bg-white mt-4  font-bold my-3">
                My cart : {cartItems.length}
              </button>
            </Link>
          </div>
        {/* </div> */}
      </nav>
    </div>
  );
};

export default NavBarr;
