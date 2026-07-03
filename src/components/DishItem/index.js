import './index.css'

const DishItem = props => {
  const {dish, count, increaseCount, decreaseCount} = props

  const {
    dish_id,
    dish_name,
    dish_price,
    dish_currency,
    dish_description,
    dish_calories,
    dish_image,
    dish_Availability,
    dish_Type,
    addonCat,
  } = dish

  return (
    <div className="dish-card">
      <div className="dish-details">
        <div className={dish_Type === 2 ? 'non-veg' : 'veg'} />

        <h2 className="dish-name">{dish_name}</h2>

        <p className="dish-price">
          {dish_currency} {dish_price}
        </p>

        <p className="dish-description">{dish_description}</p>

        {dish_Availability ? (
          <div className="quantity-container">
            <button
              type="button"
              className="quantity-btn"
              onClick={() => decreaseCount(dish_id)}
            >
              -
            </button>

            <p className="count">{count}</p>

            <button
              type="button"
              className="quantity-btn"
              onClick={() => increaseCount(dish_id)}
            >
              +
            </button>
          </div>
        ) : (
          <p className="not-available">Not available</p>
        )}

        <p className="calories">{dish_calories} Calories</p>

        {addonCat.length > 0 && (
          <p className="customization">Customizations available</p>
        )}
      </div>

      <img
        src={dish_image}
        alt={dish_name}
        className="dish-image"
      />
    </div>
  )
}

export default DishItem