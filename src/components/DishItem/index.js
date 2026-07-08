import './index.css'

const DishItem = props => {
  const {dish, count, increaseCount, decreaseCount} = props

  const {
    dish_id: dishId,
    dish_name: dishName,
    dish_price: dishPrice,
    dish_currency: dishCurrency,
    dish_description: dishDescription,
    dish_calories: dishCalories,
    dish_image: dishImage,
    dish_Availability: dishAvailability,
    addonCat,
    dish_Type: dishType,
  } = dish

  const hasCustomization = addonCat && addonCat.length > 0

  return (
    <li className="dish-item">
      <div className="dish-info">
        <div className="dish-header">
          <div
            className={dishType === 2 ? 'veg-indicator' : 'nonveg-indicator'}
          />
          <h2>{dishName}</h2>
        </div>

        <p className="price">
          {dishCurrency} {dishPrice}
        </p>

        <p className="description">{dishDescription}</p>

        {dishAvailability ? (
          <div className="quantity-container">
            <button type="button" onClick={() => decreaseCount(dishId)}>
              -
            </button>

            <p>{count}</p>

            <button type="button" onClick={() => increaseCount(dishId)}>
              +
            </button>
          </div>
        ) : (
          <p className="not-available">Not Available</p>
        )}

        {hasCustomization && (
          <p className="customization">Customizations available</p>
        )}
      </div>

      <div className="dish-right">
        <p className="calories">{dishCalories} calories</p>

        <img src={dishImage} alt={dishName} className="dish-image" />
      </div>
    </li>
  )
}

export default DishItem
