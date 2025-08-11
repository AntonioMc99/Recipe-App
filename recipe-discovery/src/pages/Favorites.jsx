import React, { useState, useEffect } from 'react'
import { useFavorites } from '../context/FavoritesContext.jsx'

function Favorites({ onRecipeClick }) {
  const { favorites } = useFavorites()
  const [favoriteRecipes, setFavoriteRecipes] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadFavoriteRecipes() {
      if (favorites.length === 0) {
        setFavoriteRecipes([])
        return
      }

      setLoading(true)
      setError(null)

      try {
        const recipePromises = favorites.map(async (id) => {
          const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
          const data = await response.json()
          return data.meals?.[0]
        })

        const recipes = await Promise.all(recipePromises)
        const validRecipes = recipes.filter(recipe => recipe !== null && recipe !== undefined)
        setFavoriteRecipes(validRecipes)
      } catch (err) {
        setError('Failed to load favorite recipes')
      } finally {
        setLoading(false)
      }
    }

    loadFavoriteRecipes()
  }, [favorites])

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        padding: '50px' 
      }}>
        <div>Loading favorite recipes...</div>
      </div>
    )
  }