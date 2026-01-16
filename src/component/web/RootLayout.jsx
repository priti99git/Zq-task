import React from 'react'
import { Outlet } from 'react-router-dom'
import NavBarr from './NavBarr'
import { Provider } from 'react-redux'
import store from './store/store'
const RootLayout = () => {
  return (
  <>
<Provider store={store}>

  {/* <h1>nav</h1> */}
  <NavBarr/>
  <main>
    <Outlet context={{hello:"world"}}/>
  </main>
  </Provider>
  </>
  )
}

export default RootLayout
