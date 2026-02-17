import axios from 'axios'
import Image from 'next/image'
import Link from 'next/link'
import { Recipe } from '../../types/recipe'
import { DeleteButton } from './DeleteButton'

// SSR: This page is dynamically rendered on every request
export const dynamic = 'force-dynamic'

export default async function RecipeDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    let recipe: Recipe | null = null
    let error: string | null = null

    try {
        const res = await axios.get<Recipe>(`https://dummyjson.com/recipes/${id}`)
        recipe = res.data
    } catch (err) {
        console.error('Error fetching recipe:', err)
        error = 'Gagal memuat resep. Resep mungkin tidak ada atau server sedang tidak tersedia.'
    }

    if (error || !recipe) {
        return (
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in-up">
                <div className="text-center py-20 bg-red-50 dark:bg-red-900/20 rounded-2xl border border-red-200 dark:border-red-800">
                    <div className="text-5xl mb-4">😔</div>
                    <h1 className="text-2xl font-bold text-red-800 dark:text-red-200 mb-2">Resep Tidak Ditemukan</h1>
                    <p className="text-red-600 dark:text-red-400 mb-6">{error}</p>
                    <Link href="/recipes" className="inline-flex items-center px-5 py-2.5 bg-red-500 text-white rounded-xl font-semibold text-sm hover:bg-red-600 transition-colors">
                        ← Kembali ke Resep
                    </Link>
                </div>
            </div>
        )
    }

    const difficultyColor =
        recipe.difficulty === 'Easy' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300' :
            recipe.difficulty === 'Medium' ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300' :
                'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300'

    return (
        <div className="animate-fade-in-up">
            {/* Hero Image */}
            <div className="relative w-full h-64 sm:h-80 lg:h-96 overflow-hidden bg-zinc-100 dark:bg-zinc-900">
                <Image
                    src={recipe.image}
                    alt={recipe.name}
                    fill
                    className="object-cover"
                    sizes="100vw"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 lg:p-12 max-w-5xl mx-auto">
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold text-white uppercase tracking-wider">
                            {recipe.cuisine}
                        </span>
                        {recipe.mealType.map((meal) => (
                            <span key={meal} className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs text-white/80">
                                {meal}
                            </span>
                        ))}
                    </div>
                    <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
                        {recipe.name}
                    </h1>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
                {/* Back button + Actions */}
                <div className="flex items-center justify-between mb-8">
                    <Link href="/recipes" className="inline-flex items-center text-sm font-medium text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200 transition-colors">
                        <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
                        Kembali ke Resep
                    </Link>
                    <DeleteButton recipeId={recipe.id} />
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
                    <div className="bg-white dark:bg-zinc-900 rounded-xl p-4 border border-zinc-200 dark:border-zinc-800 text-center">
                        <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">⏱️</p>
                        <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 mt-1">{recipe.prepTimeMinutes}m persiapan</p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">{recipe.cookTimeMinutes}m memasak</p>
                    </div>
                    <div className="bg-white dark:bg-zinc-900 rounded-xl p-4 border border-zinc-200 dark:border-zinc-800 text-center">
                        <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">🍽️</p>
                        <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 mt-1">{recipe.servings} porsi</p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">{recipe.caloriesPerServing} kkal/porsi</p>
                    </div>
                    <div className="bg-white dark:bg-zinc-900 rounded-xl p-4 border border-zinc-200 dark:border-zinc-800 text-center">
                        <p className="text-2xl font-bold">⭐</p>
                        <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 mt-1">{recipe.rating} / 5</p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">{recipe.reviewCount} ulasan</p>
                    </div>
                    <div className="bg-white dark:bg-zinc-900 rounded-xl p-4 border border-zinc-200 dark:border-zinc-800 text-center">
                        <div className={`inline-block text-sm font-bold px-3 py-1 rounded-full ${difficultyColor}`}>{recipe.difficulty}</div>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2">Kesulitan</p>
                    </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-10">
                    {recipe.tags.map((tag) => (
                        <Link href={`/recipes?tag=${encodeURIComponent(tag)}`} key={tag} className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 text-xs font-medium hover:bg-orange-50 hover:text-orange-600 dark:hover:bg-orange-900/30 dark:hover:text-orange-400 transition-colors">
                            #{tag}
                        </Link>
                    ))}
                </div>

                {/* Two columns on desktop */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
                    {/* Ingredients */}
                    <div>
                        <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-5 flex items-center gap-2">
                            <span className="w-8 h-8 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-sm">🥕</span>
                            Bahan-Bahan
                        </h2>
                        <ul className="space-y-2">
                            {recipe.ingredients.map((ingredient, i) => (
                                <li key={i} className="flex items-start gap-3 p-3 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800">
                                    <span className="w-5 h-5 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">
                                        {i + 1}
                                    </span>
                                    <span className="text-sm text-zinc-700 dark:text-zinc-300">{ingredient}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Instructions */}
                    <div>
                        <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-5 flex items-center gap-2">
                            <span className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-sm">📝</span>
                            Langkah-Langkah
                        </h2>
                        <ol className="space-y-3">
                            {recipe.instructions.map((step, i) => (
                                <li key={i} className="flex gap-4 p-4 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800">
                                    <span className="w-7 h-7 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                                        {i + 1}
                                    </span>
                                    <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">{step}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            </div>
        </div>
    )
}
