import {useState, useEffect} from 'react'
import Header from './components/Header'
import CategoryTabs from './components/CategoryTabs'
import DishItem from './components/DishItem'
import './App.css'

const App = () => {
  const [restaurantName, setRestaurantName] = useState('')
  const [menuList, setMenuList] = useState([])
  const [activeTab, setActiveTab] = useState(0)
  const [cartCount, setCartCount] = useState(0)
  const [dishCounts, setDishCounts] = useState({})

  useEffect(() => {
    getRestaurantData()
  }, [])

  const getRestaurantData = async () => {
    const response = await fetch(
      'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details',
    )
    const data = await response.json()

    setRestaurantName(data[0].restaurant_name)
    setMenuList(data[0].table_menu_list)
  }

  const increaseCount = id => {
    const updated = {
      ...dishCounts,
      [id]: (dishCounts[id] || 0) + 1,
    }
    setDishCounts(updated)
    setCartCount(Object.values(updated).reduce((a, b) => a + b, 0))
  }

  const decreaseCount = id => {
    if (!dishCounts[id]) {
      return
    }

    const updated = {
      ...dishCounts,
      [id]: dishCounts[id] - 1,
    }

    setDishCounts(updated)
    setCartCount(Object.values(updated).reduce((a, b) => a + b, 0))
  }

  return (
    <div className="app-container">
      <Header restaurantName={restaurantName} cartCount={cartCount} />

      <CategoryTabs
        categories={menuList}
        activeTab={activeTab}
        changeTab={setActiveTab}
      />

      <div className="dishes-list">
        {menuList.length > 0 &&
          menuList[activeTab].category_dishes.map(eachDish => (
            <DishItem
              key={eachDish.dish_id}
              dish={eachDish}
              count={dishCounts[eachDish.dish_id] || 0}
              increaseCount={increaseCount}
              decreaseCount={decreaseCount}
            />
          ))}
      </div>
    </div>
  )
}

export default App