import React from 'react'
import useFetch from '../hooks/useFetch.js'
import { useFavorites } from '../context/FavoritesContext.jsx'

function RecipeDetail({ recipeId, onBackClick }) {
  const url = `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${recipeId}`
  const { data, loading, error } = useFetch(url)
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites()

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        padding: '50px' 
      }}>
        <div>Loading recipe...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column',
        justifyContent: 'center', 
        alignItems: 'center', 
        padding: '50px' 
      }}>
        <div style={{ color: 'red', marginBottom: '10px' }}>❌ Error: {error}</div>
        <button onClick={onBackClick}>Go Back</button>
      </div>
    )
  }

  const recipe = data?.meals?.[0]
  if (!recipe) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <div>Recipe not found</div>
        <button onClick={onBackClick}>Go Back</button>
      </div>
    )
  }

  // Get ingredients list
  const ingredients = []
  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`]
    const measure = recipe[`strMeasure${i}`]
    if (ingredient && ingredient.trim()) {
      ingredients.push(`${measure ? measure.trim() : ''} ${ingredient.trim()}`)
    }
  }

  const isRecipeFavorite = isFavorite(recipeId)

  function toggleFavorite() {
    if (isRecipeFavorite) {
      removeFromFavorites(recipeId)
    } else {
      addToFavorites(recipeId)
    }
  }

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '30px 20px' }}>
      {/* Header with Back Button and Favorite Button */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '30px' 
      }}>
        <button
          onClick={onBackClick}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            padding: '8px 16px',
            backgroundColor: '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer'
          }}
        >
          <span>←</span>
          <span>Back</span>
        </button>
        
        <button
          onClick={toggleFavorite}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            padding: '8px 16px',
            backgroundColor: isRecipeFavorite ? '#dc2626' : '#6b7280',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer'
          }}
        >
          <span>{isRecipeFavorite ? '❤️' : '🤍'}</span>
          <span>{isRecipeFavorite ? 'Remove from Favorites' : 'Add to Favorites'}</span>
        </button>
      </div>

      {/* Recipe Card */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        overflow: 'hidden'
      }}>
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          style={{
            width: '100%',
            height: '300px',
            objectFit: 'cover'
          }}
        />
        
        <div style={{ padding: '30px' }}>
          {/* Title and Tags */}
          <div style={{ marginBottom: '30px' }}>
            <h1 style={{ 
              fontSize: '28px', 
              fontWeight: 'bold', 
              color: '#1f2937',
              marginBottom: '15px'
            }}>
              {recipe.strMeal}
            </h1>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {recipe.strCategory && (
                <span style={{
                  backgroundColor: '#dbeafe',
                  color: '#1d4ed8',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  fontSize: '14px'
                }}>
                  {recipe.strCategory}
                </span>
              )}
              {recipe.strArea && (
                <span style={{
                  backgroundColor: '#dcfce7',
                  color: '#16a34a',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  fontSize: '14px'
                }}>
                  {recipe.strArea}
                </span>
              )}
            </div>
          </div>

          {/* Ingredients and Instructions */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
            {/* Ingredients */}
            <div>
              <h2 style={{ 
                fontSize: '20px', 
                fontWeight: 'bold', 
                marginBottom: '15px',
                color: '#1f2937'
              }}>
                Ingredients
              </h2>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {ingredients.map((ingredient, index) => (
                  <li key={index} style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    marginBottom: '8px' 
                  }}>
                    <span style={{
                      width: '8px',
                      height: '8px',
                      backgroundColor: '#3b82f6',
                      borderRadius: '50%',
                      marginRight: '10px'
                    }}></span>
                    <span style={{ color: '#374151' }}>{ingredient}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Instructions */}
            <div>
              <h2 style={{ 
                fontSize: '20px', 
                fontWeight: 'bold', 
                marginBottom: '15px',
                color: '#1f2937'
              }}>
                Instructions
              </h2>
              <div style={{ color: '#374151', lineHeight: '1.6' }}>
                {recipe.strInstructions.split('\n').map((paragraph, index) => (
                  paragraph.trim() && (
                    <p key={index} style={{ marginBottom: '12px' }}>
                      {paragraph.trim()}
                    </p>
                  )
                ))}
              </div>
            </div>
          </div>

         


export default RecipeDetail