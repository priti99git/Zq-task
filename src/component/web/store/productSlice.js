import {  createSlice } from "@reduxjs/toolkit";

const initialState={
  data:[],
  status:"idle"
}
const productSlice=createSlice({
  name:"product",
  initialState,
  reducers:{
    fetchProducts(state,action){
    state.data=action.payload;
  },
  extraReducers:(builder)=>{
    builder.addCase(getProducts.fulfilled,(state,action)=>{
      state.status="Succeeded"
      state.data=action.payload;
    })
    .addCase(getProducts.pending,(state)=>{
      state.status="Loading..."
    })
    .addCase(getProducts.rejected,(state)=>{
      state.status="Failed..."
    }) 
  }
  }
});

export const {fetchProducts}=productSlice.actions;
export default productSlice.reducer;

// export const getProducts=createAsyncThunk('products/get',async()=>{
//   const url = 'https://fakestoreapi.com/products';
//   let data = await fetch(url);
//   let result = await data.json();
//   return result;
// })

export function getProducts(){
  return async function getProductsThunk(dispatch,getState){
    const url = 'https://fakestoreapi.com/products';
    let data = await fetch(url);
    let result = await data.json();
  dispatch(fetchProducts(result))
  }
}