import { createSlice } from "@reduxjs/toolkit";
const initialState={
  items:[],
  tempItems:[],
  totalPrice:0,
}
const cartSlice=createSlice({
  name:"cart",
  initialState,
  reducers:{
    add(state,action){
      const existingProduct=state.items.find(item=>item.id===action.payload.id)
      if(existingProduct){
        existingProduct.quantity+=1
      }else{
        state.items.push({...action.payload,quantity:1})
      }
      state.tempItems=[...state.items];
      state.totalPrice=state.items.reduce((sum,item)=>sum+item.price*item.quantity,0)

    },
    remove(state,action){
      state.items= state.items.filter(item=>item.id !== action.payload);
      state.tempItems=[...state.items]
      state.totalPrice=state.items.reduce((sum,item)=>sum+item.price*item.quantity,0)


    },
    updateQuantity(state,action){
      const tempItems=state.tempItems.find(item=>item.id===action.payload.id)
        if(tempItems){
          tempItems.quantity=action.payload.quantity
        }
    },
    applyTempUpdate(state,action){
      const tempItems=state.tempItems.find((item)=>item.id===action.payload)
      const cartItem=state.items.find((item)=>item.id===action.payload)
      if(cartItem && tempItems){
        cartItem.quantity=tempItems.quantity;
      // state.totalPrice=state.items.reduce((sum,item)=>sum+item.price*item.quantity,0)
    }
      state.totalPrice=state.items.reduce((sum,item)=>sum+item.price*item.quantity,0)
    }
  }
})
export const {add,remove,action,updateQuantity,applyTempUpdate}=cartSlice.actions;
export default cartSlice.reducer