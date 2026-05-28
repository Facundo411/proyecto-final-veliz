import { useParams } from "react-router-dom"
import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore"
import { db } from "../firebase/config"
import ItemDetail from "./ItemDetail"

function ItemDetailContainer() {
  const [loading, setLoading] = useState(true)
  const [product, setProduct] = useState(null)
  const { itemId } = useParams()
  useEffect(() => {
    const productRef = doc(db, "products", itemId)
    setLoading(true)
    getDoc(productRef)
    .then(snapshot => {
    
      const productData = {
        id: snapshot.id,
        ...snapshot.data()
      }
      setProduct(productData)
      setLoading(false)
    })
  }, [itemId])

  if(!product){
    return<h2>Cargando...</h2>
  }

  if(loading){
    return <h2>Cargando producto...</h2>
  }

  return (
    <ItemDetail product={product} />
  )

}

export default ItemDetailContainer