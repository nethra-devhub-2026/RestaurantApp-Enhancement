import {FaShoppingCart} from 'react-icons/fa'
import './index.css'

const Navbar = props => {
  const {restaurantName, cartCount} = props

  return (
    <nav className="navbar">
      <h1 className="restaurant-name">{restaurantName}</h1>

      <div className="orders-container">
        <p className="orders-text">My Orders</p>

        <div className="cart-container">
          <FaShoppingCart className="cart-icon" />
          <p className="cart-count">{cartCount}</p>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
