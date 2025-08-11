import React from 'react'

function Navbar({ currentPage, onHomeClick, onFavoritesClick, searchQuery, onSearchChange, onSearch }) {
  
  function handleKeyPress(event) {
    if (event.key === 'Enter' && searchQuery.trim()) {
      onSearch(searchQuery)
    }
  }

  return (
    <nav style={{
      backgroundColor: 'white',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      borderBottom: '1px solid #e5e7eb'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: '64px'
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '24px' }}>🍳</span>
          <h1 style={{ 
            fontSize: '20px', 
            fontWeight: 'bold', 
            color: '#1f2937',
            margin: 0
          }}>
            Recipe Discovery
          </h1>
        </div>
        
        {/* Search Bar */}
        <div style={{ flex: 1, maxWidth: '400px', margin: '0 30px' }}>
          <div style={{ position: 'relative' }}>
            <span style={{
              position: 'absolute',
              left: '10px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#9ca3af'
            }}>
              🔍
            </span>
            <input
              type="text"
              placeholder="Search recipes..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onKeyDown={handleKeyPress}
              style={{
                width: '100%',
                paddingLeft: '35px',
                paddingRight: '15px',
                paddingTop: '8px',
                paddingBottom: '8px',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                fontSize: '14px'
              }}
            />
          </div>
        </div>

        {/* Navigation Buttons */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={onHomeClick}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              padding: '8px 12px',
              borderRadius: '6px',
              border: 'none',
              backgroundColor: currentPage === 'home' ? '#dbeafe' : 'transparent',
              color: currentPage === 'home' ? '#1d4ed8' : '#6b7280',
              cursor: 'pointer'
            }}
          >
            <span>🏠</span>
            <span>Home</span>
          </button>
          
          <button
            onClick={onFavoritesClick}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              padding: '8px 12px',
              borderRadius: '6px',
              border: 'none',
              backgroundColor: currentPage === 'favorites' ? '#dbeafe' : 'transparent',
              color: currentPage === 'favorites' ? '#1d4ed8' : '#6b7280',
              cursor: 'pointer'
            }}
          >
            <span>❤️</span>
            <span>Favorites</span>
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar