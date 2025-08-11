import React from 'react'
import useFetch from '../hooks/useFetch.js'

function Category({ categoryName, onRecipeClick, onBackClick }) {
  const url = `https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoryName}`
  const { data, loading, error } = useFetch(url)

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        padding: '50px' 
      }}>
        <div>Loading recipes...</div>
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

  const recipes = data?.meals || []

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '30px 20px' }}>
      {/* Back Button */}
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
          cursor: 'pointer',
          marginBottom: '30px'
        }}
      >
        <span>←</span>
        <span>Back to Categories</span>
      </button>
      
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1f2937', marginBottom: '10px' }}>
          {categoryName} Recipes
        </h2>
        <p style={{ fontSize: '16px', color: '#6b7280' }}>
          {recipes.length} recipes found
        </p>
      </div>
      
      {/* Recipes Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '20px'
      }}>
        {recipes.map((recipe) => (
          <div
            key={recipe.idMeal}
            onClick={() => onRecipeClick(recipe.idMeal)}
            style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              overflow: 'hidden',
              cursor: 'pointer',
              transition: 'transform 0.2s'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'scale(1.05)'
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'scale(1)'
            }}
          >
            <img
              src={recipe.strMealThumb}
              alt={recipe.strMeal}
              style={{
                width: '100%',
                height: '180px',
                objectFit: 'cover'
              }}
            />
            <div style={{ padding: '15px' }}>
              <h3 style={{ 
                fontSize: '16px', 
                fontWeight: 'bold',
                color: '#1f2937',
                margin: 0
              }}>
                {recipe.strMeal}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Category