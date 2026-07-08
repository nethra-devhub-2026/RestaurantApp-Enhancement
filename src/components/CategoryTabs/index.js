import './index.css'

const CategoryTabs = props => {
  const {categories, activeTab, changeTab} = props

  return (
    <div className="tabs-container">
      {categories.map(category => (
        <button
          type="button"
          key={category.menu_category_id}
          className={
            activeTab === category.menu_category
              ? 'tab-button active-tab'
              : 'tab-button'
          }
          onClick={() => changeTab(category.menu_category)}
        >
          {category.menu_category}
        </button>
      ))}
    </div>
  )
}

export default CategoryTabs
