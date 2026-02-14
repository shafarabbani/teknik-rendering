"use client"
import React, { useState, useEffect } from "react"
import axios from "axios"
import { RecipeCard, Recipe } from "../../components/RecipeCard"
import { RecipeCardSkeleton } from "../../components/RecipeCardSkeleton"

export default function RecipesPageCSR() {
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        setLoading(true)
        const response = await axios.get('https://dummyjson.com/recipes')
        setRecipes(response.data.recipes)
        setError(null)
      } catch (error) {
        console.error("Error fetching recipes:", error)
        setError("Failed to load recipes. Please try again later.")
      } finally {
        setLoading(false)
      }
    }

    fetchRecipes()
  }, [])

  return (
    <div className="container mx-auto p-4 md:p-8">
      <h1 className="mb-8 text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600 text-center tracking-tight">
        Mengambil Data Resep dengan Metode Client Side Rendering (CSR)
      </h1>

      {error ? (
        <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-200 px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">Error!</strong>
          <span className="block sm:inline"> {error}</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {loading
            ? Array.from({ length: 8 }).map((_, index) => (
              <RecipeCardSkeleton key={index} />
            ))
            : recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} theme="blue" />
            ))}
        </div>
      )}
    </div>
  )
}