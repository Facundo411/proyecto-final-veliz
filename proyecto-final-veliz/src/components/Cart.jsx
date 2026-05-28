import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import CheckOutForm from "./CheckOutForm"

function Cart() {

  const { cart, removeItem, clearCart } = useContext(CartContext)

  const total = cart.reduce((acc, product) => {
    return acc + (product.price * product.quantity)
  }, 0)

  if (cart.length === 0) {
    return <h2>Tu carrito esta vacio</h2>
  }

  return (
    <div>

      <h1>Carrito</h1>

      {
        cart.map(product => (
          <div key={product.id}>

            <h2>{product.title}</h2>

            <p>Cantidad: {product.quantity}</p>

            <p>Precio: {product.price?.toLocaleString()}</p>

            <button onClick={() => removeItem(product.id)}>Eliminar</button>

          </div>
        ))
      }

      <h2>Total: ${total.toLocaleString()}</h2>

      <button onClick={clearCart}>Vaciar carrito</button>

      <CheckOutForm cart={cart} total={total} />

    </div>
  )

}

export default Cart