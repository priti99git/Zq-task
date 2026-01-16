// import { useState } from 'react
// import { useState } from 'react';

import Music from './component/Music'
import NavBar from './component/NavBar';
import PaginationComp from './component/PaginationComp'
import Songs from './component/SongsApi'
import UseState from './component/Project2/UseState';
import UseEffect from './component/Project2/UseEffect';
import UseReducer from './component/Project2/UseReducer';
import Todo from './component/ProTODO./Todo';
import Temp from './component/ProjWeather/Temp';
import Loading from './component/Concepts/Loading';
import Product from './component/web/Product';
import Effect from './component/Concepts/Effect';
import Reducer from './component/Concepts/Reducer';
import Store from './component/web/Store';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import NavBarr from './component/web/NavBarr';
import RootLayout from './component/web/RootLayout';
import Cart from './component/web/Cart';
import Product1 from './component/newWeb/Product1';
import Home from './component/newWeb/Home';
import Cart1 from './component/newWeb/Cart1';
import RootLayout1 from './component/newWeb/RootLayout1';
// import { useState } from 'react';
import NotFound from './component/web/NotFound';
import TaskM from './TaskMang/TaskM';
import Prev from './prevInReact/Prev';
import UsePrevValue from './prevInReact/usePrevValue';


function App() {
  // const [selectedProduct,setSelectedProduct]=useState(null)
  // const itemsPerPage = 5;
  // const [songs, setSongs] = useState(Songs)
//21bea2bcbd05551a5ec8ab6e29d4463f
// 9d3cce69053907070b5f74cc0f1c7778

//https://api.openweathermap.org/data/2.5/weather?q=indore&appid=21bea2bcbd05551a5ec8ab6e29d4463f


// https://api.openweathermap.org/data/2.5/weather?q=pune&appid=9d3cce69053907070b5f74cc0f1c7778

  return (
    <>
      {/* <Music Songs={Songs}/> */}
     
      {/* <PaginationComp Songs={Songs} itemsPerPage={itemsPerPage}/> */}
      {/* <NavBar Songs = {Songs} /> */}

      {/* <UseState/> */}
      {/* <UseEffect/> */}
      {/* <UseReducer/> */}
      {/* <Todo/> */}
{/* <Temp/> */}
{/* <Loading/> */}
{/* <Product/> */}
{/* <Effect/> */}
{/* <Reducer/>  */}
{/* <NavBarr/> */}

{/* <BrowserRouter>
<Routes>

  <Route path='/' element={<RootLayout/>}>
  <Route index element={<Store selectedProduct={selectedProduct} setSelectedProduct={setSelectedProduct}/>}/>

  <Route path='/product/:id' element={<Product selectedProduct={selectedProduct} />}/>
  <Route path='/cart' element={<Cart/>}/>
  <Route path='*' element={<NotFound/>}/>
  
  </Route>
</Routes>
</BrowserRouter> */}
{/* <TaskM/> */}
{/* <Prev/> */}
<UsePrevValue/>
{/* <Store /> */}
    </>
  )
}

export default App
