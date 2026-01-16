import React from 'react'
import { Outlet } from 'react-router-dom'

const RootLayout1 = () => {
  return (
   <>
   dvds
   <h1>navigation</h1>
   
   <main>
    <Outlet/>
   </main>
   </>
  )
}

export default RootLayout1
