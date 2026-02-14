import React from 'react'
import Image from 'next/image'

export interface Recipe {
    id: string
    name: string
    ingredients: string[]
    instructions: string[]
    prepTimeMinutes: number
    cookTimeMinutes: number
    servings: number
    difficulty: string
    cuisine: string
    caloriesPerServing: number
    tags: string[]
    userId: number
    image: string
    rating: number
    reviewCount: number
    mealType: string[]
}

interface RecipeCardProps {
    recipe: Recipe
    theme?: 'orange' | 'blue' | 'green'
}

export const RecipeCard = ({ recipe, theme = 'orange' }: RecipeCardProps) => {
    const themeColors = {
        orange: {
            badge: 'bg-orange-50 text-orange-600 border-orange-100 dark:bg-orange-900/30 dark:border-orange-800',
            hoverText: 'group-hover:text-orange-600 dark:group-hover:text-orange-400',
        },
        blue: {
            badge: 'bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-900/30 dark:border-blue-800',
            hoverText: 'group-hover:text-blue-600 dark:group-hover:text-blue-400',
        },
        green: {
            badge: 'bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-900/30 dark:border-emerald-800',
            hoverText: 'group-hover:text-emerald-600 dark:group-hover:text-emerald-400',
        },
    }

    const currentTheme = themeColors[theme]

    const difficultyColor =
        recipe.difficulty === 'Easy' ? 'bg-green-50 text-green-700 border-green-100 dark:bg-green-900/20 dark:border-green-800 dark:text-green-400' :
            recipe.difficulty === 'Medium' ? 'bg-yellow-50 text-yellow-700 border-yellow-100 dark:bg-yellow-900/20 dark:border-yellow-800 dark:text-yellow-400' :
                'bg-red-50 text-red-700 border-red-100 dark:bg-red-900/20 dark:border-red-800 dark:text-red-400'

    return (
        <div className="group flex flex-col bg-white dark:bg-neutral-900 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-neutral-200 dark:border-neutral-800 h-full hover:-translate-y-1 hover:scale-[1.01]">
            {/* Image Section */}
            <div className="relative aspect-[4/3] overflow-hidden bg-gray-100 dark:bg-neutral-800">
                <Image
                    src={recipe.image}
                    alt={recipe.name}
                    fill
                    className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-3 right-3 bg-white/95 dark:bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-lg shadow-sm border border-black/5 dark:border-white/10 z-10">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-neutral-900 dark:text-white">
                        <span className="text-yellow-500 text-sm">★</span>
                        <span>{recipe.rating}</span>
                        <span className="text-neutral-400 font-normal">({recipe.reviewCount})</span>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="p-5 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-3">
                    <span className={`text-[10px] font-bold tracking-wider uppercase px-2 py-1 rounded border ${currentTheme.badge}`}>
                        {recipe.cuisine}
                    </span>
                    <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400 flex items-center gap-1">
                        🔥 {recipe.caloriesPerServing} kcal
                    </span>
                </div>

                <h2 className={`text-lg font-bold text-neutral-900 dark:text-neutral-100 mb-3 leading-tight transition-colors ${currentTheme.hoverText}`}>
                    {recipe.name}
                </h2>

                <div className="flex flex-wrap gap-1.5 mb-6">
                    {recipe.tags.slice(0, 3).map((tag) => (
                        <span
                            key={tag}
                            className="px-2.5 py-0.5 text-[11px] font-medium bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400 rounded-full border border-neutral-200 dark:border-neutral-700"
                        >
                            #{tag}
                        </span>
                    ))}
                </div>

                <div className="mt-auto pt-4 border-t border-dashed border-neutral-200 dark:border-neutral-800 flex justify-between items-center text-xs text-neutral-500 dark:text-neutral-400">
                    <div className="flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
                        <span className="font-medium">{recipe.prepTimeMinutes + recipe.cookTimeMinutes} min</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a2 2 0 0 0-2-2h-3" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                        <span className="font-medium">{recipe.servings} ppl</span>
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide border ${difficultyColor}`}>
                        {recipe.difficulty}
                    </span>
                </div>
            </div>
        </div>
    )
}
