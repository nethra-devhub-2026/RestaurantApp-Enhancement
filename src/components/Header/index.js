import './index.css'
import {AiOutlineShoppingCart} from 'react-icons/ai'
const Header = props => {
  const {restaurantName, cartCount} = props

  return (
    <nav className="header">
      <h1 className="restaurant-name">{restaurantName}</h1>

      <div className="orders-container">
        <p className="orders-text">My Orders</p>

        <div className="cart-container">
        <AiOutlineShoppingCart size={28} />
          <span className="cart-count">{cartCount}</span>
        </div>
      </div>
    </nav>
  )
}

export default Header
