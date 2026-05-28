import ItemCount from "./ItemCount"
import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import { useState } from "react"
import { Link } from "react-router-dom"

function ItemDetail({ product }) {

  const { cart, setCart } = useContext(CartContext)

  const isInCart = cart.some(
    item => item.id === product.id
  )

  const [quantity, setQuantity] = useState(1)

  const addToCart = () => {

    const productAdded = {
      ...product,
      quantity
    }

    setCart([...cart, productAdded])
  }

  return (
    <div>
      <h2 className="product-title">{product.title}</h2>
      <img src={product.image} alt={product.title} width="400" />
      <p>{product.description}</p>
      <p>{product.price?.toLocaleString()}</p>

      {
        isInCart ? (
          <Link to={'/cart'}>
            <button>Ir al carrito</button>
          </Link>
        ) : (

          <>
            {
              product.stock > 0 ? (
                <>

                  <button onClick={addToCart}>
                    Agregar al carrito
                  </button>

                  <ItemCount
                    stock={product.stock}
                    quantity={quantity}
                    setQuantity={setQuantity}
                  />

                </>
              ) : (
                <h3 className="sin-stock">Sin stock</h3>
              )
            }

          </>
        )
      }
    </div>
  )
}

export default ItemDetail