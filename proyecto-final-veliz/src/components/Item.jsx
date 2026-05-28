import { Link } from "react-router-dom";

function Item({ product }) {
    return(
        <div>

            <Link to={`/item/${product.id}`}>
            <h2 className="product-title">{product.title}</h2>
            </Link>

            <p>Precio ${product.price?.toLocaleString()}</p>

            <img src={product.image} alt={product.title} width="400" height="250" />
        </div>
    )
}

export default Item