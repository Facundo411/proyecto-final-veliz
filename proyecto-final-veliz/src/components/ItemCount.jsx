import { useState } from "react"

function ItemCount({ stock, quantity, setQuantity }) {

  const sumar = () => {
    if(quantity < stock){
      setQuantity(quantity + 1)
    }

  }

  const restar = () => {
    if(quantity > 1){
      setQuantity(quantity - 1)
    }
  }

  return(
    <div>
      <button onClick={restar}>-</button>

      <span>{quantity}</span>

      <button onClick={sumar}>+</button>
    </div>
  )

}

export default ItemCount