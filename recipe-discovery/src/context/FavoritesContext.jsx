import React, { createContext, useContext } from 'react'
import useLocalStorage from '../hooks/useLocalStorage.js'

// Create the context
const FavoritesContext = createContext()

// Provider component
export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage('recipeFavorites', [])

  function addToFavorites(recipeId) {
    const newFavorites = [...favorites, recipeId]
    setFavorites(newFavorites)
  }

  function removeFromFavorites(recipeId) {
    const newFavorites = favorites.filter(id => id !== recipeId)
    setFavorites(newFavorites)
  }

  function isFavorite(recipeId) {
    return favorites.includes(recipeId)
  }

  const value = {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite
  }

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  )
}

// Hook to use the context
export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider')
  }
  return context
}