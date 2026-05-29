import { use, useState } from "react"
import { collection, addDoc } from "firebase/firestore"
import { db } from "../firebase/config"
import { useContext } from "react"
import { CartContext } from "../context/CartContext"

function CheckOutForm({ cart, total }) {

  const {clearCart} = useContext(CartContext)
  const [orderId, setOrderId] = useState("")
  const [userData, setUserdata] = useState({ name: "", phone: "", email: "" })
  const handleChange = (event) => {
    setUserdata({
      ...userData,
      [event.target.name]: event.target.value
    })
  }
  const handleSubmit = async (event) => {
    event.preventDefault()
    const order = { buyer: userData, items: cart, total: total, date: new Date().toLocaleDateString() }
    const ordersCollection = collection(db, "orders")
    const response = await addDoc(ordersCollection, order)
    setOrderId(response.id)
    setTimeout(() =>{
      clearCart()
    }, 3000)
  }

return (
  <div>
    <h2>Checkout</h2>

    {
      orderId ? (

        <div>
          <h2>¡Compra realizada con éxito!</h2>
          <p>Tu numero de orden es:</p>
          <strong>{orderId}</strong>
        </div>

      ) : (

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Nombre"
            name="name"
            value={userData.name}
            onChange={handleChange}
          />

          <input
            type="number"
            placeholder="Telefono"
            name="phone"
            value={userData.phone}
            onChange={handleChange}
          />

          <input
            type="email"
            placeholder="Email"
            name="email"
            value={userData.email}
            onChange={handleChange}
          />

          <button type="submit">Comprar</button>

        </form>

      )
    }

  </div>
)

}

export default CheckOutForm