import './index.css'

const CategoryTabs = props => {
  const {categories, activeTab, changeTab} = props

  return (
    <div className="tabs-container">
      {categories.map((category, index) => (
        <button
          key={category.menu_category_id}
          type="button"
          className={`tab-button ${
            activeTab === index ? 'active-tab' : ''
          }`}
          onClick={() => changeTab(index)}
        >
          {category.menu_category}
        </button>
      ))}
    </div>
  )
}

export default CategoryTabs