// API URLs for TheMealDB
export const API_URLS = {
  categories: 'https://www.themealdb.com/api/json/v1/1/categories.php',
  recipesByCategory: (category) => `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`,
  recipeById: (id) => `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`,
  searchByName: (name) => `https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`,
  recipesByIngredient: (ingredient) => `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
}

// Helper function to fetch data
export async function fetchMealData(url) {
  try {
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error('Failed to fetch data')
    }
    const data = await response.json()
    return data
  } catch (error) {
    console.error('API Error:', error)
    throw error
  }
}

// Get all categories
export async function getCategories() {
  return fetchMealData(API_URLS.categories)
}

// Get recipes by category
export async function getRecipesByCategory(category) {
  return fetchMealData(API_URLS.recipesByCategory(category))
}

// Get recipe details by ID
export async function getRecipeById(id) {
  return fetchMealData(API_URLS.recipeById(id))
}

// Search recipes by name
export async function searchRecipes(name) {
  return fetchMealData(API_URLS.searchByName(name))
}