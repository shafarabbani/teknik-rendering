import axios from "axios"
import { RecipeCard, Recipe } from "../../components/RecipeCard"

export default async function RecipesPage() {
  const getAllRecipes = async (): Promise<Recipe[]> => {
    try {
      const response = await axios({
        method: 'GET',
        url: 'https://dummyjson.com/recipes',
      })

      return response.data.recipes
    } catch (error) {
      console.error("Error fetching recipes:", error)
      return []
    }
  }

  const recipes = await getAllRecipes()
  const error = recipes.length === 0

  return (
    <div className="container mx-auto p-4 md:p-8">
      <h1 className="mb-8 text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-600 text-center tracking-tight">
        Mengambil Data Resep dengan Metode Server Side Rendering (SSR)
      </h1>

      {error ? (
        <div className="bg-orange-50 dark:bg-orange-900/30 border border-orange-200 dark:border-orange-800 text-orange-800 dark:text-orange-200 px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">Warning!</strong>
          <span className="block sm:inline"> Failed to load recipes. Please try refreshing the page.</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} theme="orange" />
          ))}
        </div>
      )}
    </div>
  )
}