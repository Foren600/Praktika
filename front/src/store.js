import React, { createContext, useReducer } from 'react';

export const store = createContext();

const initialState = {
   cart:{
        cartItems: localStorage.getItem('cartItems') ? JSON.parse(localStorage.getItem('cartItems')) : [],
   }
};

function reducer(state, action) {
    switch (action.type) {
        case 'CART_ADD_ITEM':
            const newItem = action.payload;
            const existItem = state.cart.cartItems.find((x) => x._id === newItem._id);
            const cartItems = existItem
                ? state.cart.cartItems.map((item) => item._id === existItem._id ? newItem : item)
                : [...state.cart.cartItems, newItem];
            localStorage.setItem('cartItems', JSON.stringify(cartItems));
            return { ...state, cart: { ...state.cart, cartItems } };

    }
}
        

export function StoreProvider(props) {
    const [state, dispatch] = useReducer(reducer, initialState);
    const value = { state, dispatch };

    return (
        <store.Provider value={value}>
            {props.children}
        </store.Provider>
    );
}