import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import CartWidget from "./CartWidget";

function NavBar() {

  const { cart } = useContext(CartContext)

return (
  <nav className="navbar">

    <Link to="/">
      <h2>Yamaha Store</h2>
    </Link>

    <div className="nav-links">

      <Link to="/category/deportivas">
        Deportivas
      </Link>

      <Link to="/category/naked">
        Naked
      </Link>

      <Link to="/category/street">
        Street
      </Link>

    </div>

    <Link to="/cart">
      <CartWidget />
    </Link>

  </nav>
)
}

export default NavBar