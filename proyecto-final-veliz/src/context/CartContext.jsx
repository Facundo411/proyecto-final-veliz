import { createContext, useState } from "react";

export const CartContext = createContext()

function CartProvider({ children }) {
    const [cart, setCart] = useState([])

    const removeItem = (id) => {
        const carritoFiltrado = cart.filter(product => product.id !== id)
        setCart(carritoFiltrado)
    }

    const clearCart = () => {
        setCart([])
    }
    
    return(
        <CartContext.Provider value={{cart, setCart, removeItem, clearCart}}>
            {children}
        </CartContext.Provider>
    )
}

export default CartProvider
