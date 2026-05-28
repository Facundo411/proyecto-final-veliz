import { useContext } from "react"
import { CartContext } from "../context/CartContext"

function CartWidget() {

  const { cart } = useContext(CartContext)

  const totalQuantity = cart.reduce((acc, product) => {
    return acc + product.quantity
  }, 0)

  return(
    <div>
      🛒 {totalQuantity}
    </div>
  )

}

export default CartWidget