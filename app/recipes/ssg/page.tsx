import axios from "axios"
import { RecipeCard, Recipe } from "../../components/RecipeCard"

export default async function RecipesPageSSG() {
  const getRecipes = async () => {
    try {
      const response = await axios.get('https://dummyjson.com/recipes')
      return response.data.recipes as Recipe[]
    } catch (error) {
      console.error("Error fetching recipes:", error)
      return []
    }
  }

  const recipes = await getRecipes()
  const error = recipes.length === 0

  return (
    <div className="container mx-auto p-4 md:p-8">
      <h1 className="mb-8 text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-600 text-center tracking-tight">
        Mengambil Data Resep dengan Metode Static Site Generation (SSG)
      </h1>

      {error ? (
        <div className="bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">Notice:</strong>
          <span className="block sm:inline"> Unable to generate static recipes at this time.</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} theme="green" />
          ))}
        </div>
      )}
    </div>
  )
}