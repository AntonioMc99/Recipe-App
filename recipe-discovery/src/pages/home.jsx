import React from 'react'
import useFetch from '../hooks/useFetch.js'

function Home({ onCategoryClick }) {
  const { data, loading, error } = useFetch('https://www.themealdb.com/api/json/v1/1/categories.php')

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        padding: '50px' 
      }}>
        <div>Loading...</div>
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
        <button onClick={() => window.location.reload()}>Try Again</button>
      </div>
    )
  }

  const categories = data?.categories || []

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '30px 20px' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1f2937', marginBottom: '10px' }}>
          Discover Amazing Recipes
        </h2>
        <p style={{ fontSize: '16px', color: '#6b7280' }}>
          Browse by category to find your next favorite meal
        </p>
      </div>
      
      {/* Categories Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '20px'
      }}>
        {categories.map((category) => (
          <div
            key={category.idCategory}
            onClick={() => onCategoryClick(category.strCategory)}
            style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              overflow: 'hidden',
              cursor: 'pointer',
              transition: 'transform 0.2s',
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'scale(1.05)'
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'scale(1)'
            }}
          >
            <img
              src={category.strCategoryThumb}
              alt={category.strCategory}
              style={{
                width: '100%',
                height: '200px',
                objectFit: 'cover'
              }}
            />
            <div style={{ padding: '20px' }}>
              <h3 style={{ 
                fontSize: '18px', 
                fontWeight: 'bold', 
                marginBottom: '8px',
                color: '#1f2937'
              }}>
                {category.strCategory}
              </h3>
              <p style={{ 
                fontSize: '14px', 
                color: '#6b7280',
                lineHeight: '1.4'
              }}>
                {category.strCategoryDescription.substring(0, 100)}...
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home