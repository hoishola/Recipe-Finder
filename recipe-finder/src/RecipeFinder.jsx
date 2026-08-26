import { useState, useEffect } from 'react'
import styles from './RecipeFinder.module.css'

export const RecipeFinder = () => {
  const [query, setQuery] = useState('')
  const [meals, setMeals] = useState([])
  const [selectedMeal, setSelectedMeal] = useState(null)

  useEffect(() => {
  const loadInitialMeals = async () => {
    const response = await fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=')
    const data = await response.json()
    setMeals(data.meals || [])
  }
  loadInitialMeals()
}, [])

  const handleSearch = async () => {
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
    const data = await response.json()
    setMeals(data.meals || [])
  }

  const handleSelectMeal = async (id) => {
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
    const data = await response.json()
    setSelectedMeal(data.meals[0])
  }

  const getIngredients = (meal) => {
    const ingredients = []
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`]
      const measure = meal[`strMeasure${i}`]
      if (ingredient && ingredient.trim() !== '') {
        ingredients.push(`${measure} ${ingredient}`)
      }
    }
    return ingredients
  }

  return (
    <div className={styles.container}>
      <h1>Recipe Finder</h1>

      {selectedMeal ? (
        <div className={styles.detail}>
          <button className={styles.backButton} onClick={() => setSelectedMeal(null)}>
            ← Back to results
          </button>
          <h2>{selectedMeal.strMeal}</h2>
          <img className={styles.detailImage} src={selectedMeal.strMealThumb} alt={selectedMeal.strMeal} />

          <h3>Ingredients</h3>
          <ul className={styles.ingredientsList}>
            {getIngredients(selectedMeal).map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

          <h3>Instructions</h3>
          <p className={styles.instructions}>{selectedMeal.strInstructions}</p>
        </div>
      ) : (
        <div>
          <div className={styles.searchRow}>
            <input
              className={styles.input}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for a meal..."
            />
            <button className={styles.searchButton} onClick={handleSearch}>Search</button>
          </div>

          <ul className={styles.grid}>
            {meals.map((meal) => (
              <li className={styles.card} key={meal.idMeal} onClick={() => handleSelectMeal(meal.idMeal)}>
                <img src={meal.strMealThumb} alt={meal.strMeal} />
                <p>{meal.strMeal}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}