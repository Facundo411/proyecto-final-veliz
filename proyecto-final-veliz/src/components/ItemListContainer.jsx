import { use, useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore"
import { db } from "../firebase/config"
import ItemList from "./ItemList";
import { useParams } from "react-router-dom";

function ItemListContainer() {

  const [loading, setLoading] = useState(true)
  const [products, setProducts] = useState([])

  useEffect(() => {
    const productsCollections = collection(db, "products")
    setLoading(true)

    getDocs(productsCollections)
    .then(snapshot => {
      const productsList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      setProducts(productsList)
      setLoading(false)
    })
  }, [])

  const { categoryId } = useParams()

  const filteredProducts = categoryId
    ? products.filter(product => product.category === categoryId)
    : products

    if(loading){
      return <h2>Cargando productos...</h2>
    }

  return (
    <div>
      <ItemList products={filteredProducts} />
    </div>
  )
}

export default ItemListContainer