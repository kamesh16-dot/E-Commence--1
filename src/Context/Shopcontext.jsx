import React, { createContext, useState } from 'react';
import './Shopcontext.css';
import all_products from '../Components/Assets/all_product';


export const Shopcontext = createContext(null);
 const getDefaultCart = () => {
        let cart = {};
        for (let i = 1; i <= all_products.length+1; i++) {
            cart[i] = 0;
        }
        return cart;

    }
const Shopcontextprovider = (props) => {
   
    const [cartItems, setCartItems] = useState(getDefaultCart());
     const addToCart = (itemId) => {
        setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
        console.log(cartItems);

    }
    const removeFromCart = (itemId) => {
        setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
    }
    const ContextValue = { all_products, cartItems, setCartItems, addToCart, removeFromCart };

    

    return (
        <Shopcontext.Provider value={ContextValue}>
            {props.children}
        </Shopcontext.Provider>
    );
}

export default Shopcontextprovider;
