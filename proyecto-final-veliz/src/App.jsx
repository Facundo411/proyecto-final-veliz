import NavBar from './components/NavBar'
import ItemListContainer from './components/ItemListContainer'
import CheckOutForm from './components/CheckOutForm'
import Cart from './components/Cart'
import ItemDetailContainer from './components/ItemDetailContainer'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import CartProvider from './context/CartContext'

function App() {

  return (
    <>
      <NavBar />

      <Routes>
        <Route path='/' element={<ItemListContainer />} />
        <Route path="/category/:categoryId" element={<ItemListContainer />} />
        <Route path="/item/:itemId" element={<ItemDetailContainer />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/checkout' element={<CheckOutForm />} />
      </Routes>
    </>
  )
}

export default App
