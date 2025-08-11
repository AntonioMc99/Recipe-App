import React, { useState } from 'react'
import { FavoritesProvider } from './context/FavoritesContext.jsx'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import Category from './pages/Category.jsx'
import RecipeDetail from './pages/RecipeDetail.jsx'
import Favorites from './pages/Favorites.jsx'
import SearchResults from './pages/SearchResults.jsx'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [pageData, setPageData] = useState({})
  const [searchQuery, setSearchQuery] = useState('')

  function goToPage(page, data = {}) {
    setCurrentPage(page)
    setPageData(data)
  }

  function handleSearch(query) {
    setSearchQuery(query)
    goToPage('search', { query: query })
  }

  function goHome() {
    goToPage('home')
  }

  function goToCategory(categoryName) {
    goToPage('category', { categoryName: categoryName })
  }

  function goToRecipe(recipeId) {
    goToPage('recipe', { recipeId: recipeId })
  }

  function goToFavorites() {
    goToPage('favorites')
  }

  // Choose which page to show
  let pageToShow
  if (currentPage === 'home') {
    pageToShow = <Home onCategoryClick={goToCategory} />
  } else if (currentPage === 'category') {
    pageToShow = <Category 
      categoryName={pageData.categoryName} 
      onRecipeClick={goToRecipe}
      onBackClick={goHome}
    />
  } else if (currentPage === 'recipe') {
    pageToShow = <RecipeDetail 
      recipeId={pageData.recipeId}
      onBackClick={goHome}
    />
  } else if (currentPage === 'favorites') {
    pageToShow = <Favorites onRecipeClick={goToRecipe} />
  } else if (currentPage === 'search') {
    pageToShow = <SearchResults 
      query={pageData.query}
      onRecipeClick={goToRecipe}
      onBackClick={goHome}
    />
  } else {
    pageToShow = <Home onCategoryClick={goToCategory} />
  }

  return (
    <FavoritesProvider>
      <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb' }}>
        <Navbar 
          currentPage={currentPage}
          onHomeClick={goHome}
          onFavoritesClick={goToFavorites}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSearch={handleSearch}
        />
        <main>
          {pageToShow}
        </main>
      </div>
    </FavoritesProvider>
  )
}

export default App



