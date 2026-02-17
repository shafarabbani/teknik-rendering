import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Recipe } from '../types/recipe'

interface RecipeCardProps {
    recipe: Recipe
    onDelete?: (id: number) => void
    isDeleting?: boolean
}

export const RecipeCard = ({ recipe, onDelete, isDeleting }: RecipeCardProps) => {
    const difficultyColor =
        recipe.difficulty === 'Easy'
            ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:border-emerald-800 dark:text-emerald-400'
            : recipe.difficulty === 'Medium'
                ? 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:border-amber-800 dark:text-amber-400'
                : 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-900/30 dark:border-rose-800 dark:text-rose-400'

    return (
        <div className={`group relative flex flex-col bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-zinc-200 dark:border-zinc-800 h-full hover:-translate-y-1 ${isDeleting ? 'opacity-50 pointer-events-none' : ''}`}>
            {/* Delete Button */}
            {onDelete && (
                <button
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); onDelete(recipe.id); }}
                    disabled={isDeleting}
                    className="absolute top-3 left-3 z-20 bg-red-500 hover:bg-red-600 text-white p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-lg cursor-pointer"
                    title="Hapus resep"
                >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                </button>
            )}

            {/* Image */}
            <Link href={`/recipes/${recipe.id}`} className="relative aspect-[4/3] overflow-hidden bg-zinc-100 dark:bg-zinc-800 block">
                <Image
                    src={recipe.image}
                    alt={recipe.name}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-3 right-3 bg-white/90 dark:bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-lg shadow-sm z-10">
                    <div className="flex items-center gap-1 text-xs font-bold text-zinc-900 dark:text-white">
                        <span className="text-amber-500">★</span>
                        <span>{recipe.rating}</span>
                        <span className="text-zinc-400 font-normal text-[10px]">({recipe.reviewCount})</span>
                    </div>
                </div>
            </Link>

            {/* Content */}
            <div className="p-4 sm:p-5 flex flex-col flex-grow">
                <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded bg-orange-50 text-orange-600 border border-orange-200 dark:bg-orange-900/30 dark:border-orange-800 dark:text-orange-400">
                        {recipe.cuisine}
                    </span>
                    <span className="text-[10px] text-zinc-500 dark:text-zinc-400 font-medium flex items-center gap-1">
                        🔥 {recipe.caloriesPerServing} kcal
                    </span>
                </div>

                <Link href={`/recipes/${recipe.id}`}>
                    <h3 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-2 leading-snug line-clamp-2 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors cursor-pointer">
                        {recipe.name}
                    </h3>
                </Link>

                <div className="flex flex-wrap gap-1 mb-4">
                    {recipe.tags.slice(0, 3).map((tag) => (
                        <span
                            key={tag}
                            className="px-2 py-0.5 text-[10px] font-medium bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400 rounded-full"
                        >
                            #{tag}
                        </span>
                    ))}
                </div>

                <div className="mt-auto pt-3 border-t border-dashed border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
                    <div className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
                        <span className="font-medium">{recipe.prepTimeMinutes + recipe.cookTimeMinutes}m</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2" /><circle cx="9" cy="7" r="4" /></svg>
                        <span className="font-medium">{recipe.servings} porsi</span>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border ${difficultyColor}`}>
                        {recipe.difficulty}
                    </span>
                </div>
            </div>
        </div>
    )
}
