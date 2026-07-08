import DishItem from '../DishItem'

const DishList = props => {
  const {dishes, dishCounts, increaseCount, decreaseCount} = props

  return (
    <ul>
      {dishes.map(dish => (
        <DishItem
          key={dish.dish_id}
          dish={dish}
          count={dishCounts[dish.dish_id] || 0}
          increaseCount={increaseCount}
          decreaseCount={decreaseCount}
        />
      ))}
    </ul>
  )
}

export default DishList
