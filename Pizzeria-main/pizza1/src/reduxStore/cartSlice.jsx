import {createSlice} from '@reduxjs/toolkit';

const cartSlice = createSlice({
    name : 'cart',
    initialState : {
        cartItems : [],
        totalPrice : 0,
        totalQuantity : 0,
    },
    reducers : {
        addToCart : (state,action)=>{
            const index = state.cartItems.findIndex((item)=>item.id === action.payload.id);
            if(index>=0){
                state.cartItems[index].quantity+=1;
            }else{
                const newItem = {...action.payload,quantity:1};
                state.cartItems.push(newItem);
            }
            state.totalPrice += parseInt(action.payload.price);
        },
        removeFromCart : (state,action)=>{
            const index = state.cartItems.findIndex((item)=>item.id===action.payload.id);
            if(index>=0){
                const item = state.cartItems[index];
                state.totalPrice -= (item.quantity*item.price);
                state.totalQuantity -= item.quantity;
                state.cartItems.splice(index,1);
            }
        },
        increaseQuantity : (state,action)=>{
            const index = state.cartItems.findIndex((item)=>item.id===action.payload.id);
            if(index>=0){
                state.cartItems[index].quantity+=1;
                state.totalPrice += parseInt(state.cartItems[index].price);
                state.totalQuantity+=1;
            }
        },
        decreaseQuantity : (state,action)=>{
            const index = state.cartItems.findIndex((item)=>item.id===action.payload.id);
            if(index>=0 && state.cartItems[index].quantity>1){
                state.cartItems[index].quantity-=1;
                state.totalQuantity-=1;
                state.totalPrice -= parseInt(state.cartItems[index].price);
            }
        },
        clearCart : (state)=>{
            state.cartItems=[];
            state.totalPrice=0;
            state.totalQuantity=0;
        }
    }
});

export const {addToCart,removeFromCart,increaseQuantity,decreaseQuantity,clearCart} = cartSlice.actions;
export default cartSlice.reducer;