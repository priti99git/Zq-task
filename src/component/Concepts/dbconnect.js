// import React from 'react'

// import { connect } from "react-redux"

function dbconnect()  {
  return {
   connect: ()=>{
    console.log("db connected")
   },
   disconnect: ()=>{
    console.log("db connection over");
    
   }
  }
}

export default dbconnect
