import {Component} from 'react'
import Navbar from './components/Navbar'
import CategoryTabs from './components/CategoryTabs'
import DishList from './components/DishList'
import './App.css'

class App extends Component {
  state = {
    restaurantName: '',
    categories: [],
    activeTab: '',
    cartCount: 0,
    dishCounts: {},
    isLoading: true,
  }

  componentDidMount() {
    this.getRestaurantData()
  }

  getRestaurantData = async () => {
    const url =
      'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details'

    const response = await fetch(url)
    const data = await response.json()

    const restaurant = data[0]

    const categories = restaurant.table_menu_list

    this.setState({
      restaurantName: restaurant.restaurant_name,
      categories,
      activeTab: categories[0].menu_category,
      isLoading: false,
    })
  }

  changeTab = tabName => {
    this.setState({
      activeTab: tabName,
    })
  }

  increaseCount = dishId => {
    this.setState(prevState => {
      const previousCount = prevState.dishCounts[dishId] || 0

      return {
        dishCounts: {
          ...prevState.dishCounts,
          [dishId]: previousCount + 1,
        },
        cartCount: prevState.cartCount + 1,
      }
    })
  }

  decreaseCount = dishId => {
    this.setState(prevState => {
      const previousCount = prevState.dishCounts[dishId] || 0

      if (previousCount === 0) {
        return null
      }

      return {
        dishCounts: {
          ...prevState.dishCounts,
          [dishId]: previousCount - 1,
        },
        cartCount: prevState.cartCount - 1,
      }
    })
  }

  render() {
    const {
      restaurantName,
      categories,
      activeTab,
      cartCount,
      dishCounts,
      isLoading,
    } = this.state

    if (isLoading) {
      return <h1>Loading...</h1>
    }

    const activeCategory = categories.find(
      each => each.menu_category === activeTab,
    )

    return (
      <div className="app-container">
        <Navbar restaurantName={restaurantName} cartCount={cartCount} />

        <CategoryTabs
          categories={categories}
          activeTab={activeTab}
          changeTab={this.changeTab}
        />

        <DishList
          dishes={activeCategory.category_dishes}
          dishCounts={dishCounts}
          increaseCount={this.increaseCount}
          decreaseCount={this.decreaseCount}
        />
      </div>
    )
  }
}

export default App
