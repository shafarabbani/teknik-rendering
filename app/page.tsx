import Link from 'next/link'
import Image from 'next/image'
import axios from 'axios'
import { Recipe, RecipesApiResponse } from './types/recipe'

// SSG: This page is statically generated at build time
export default async function HomePage() {
  let featuredRecipes: Recipe[] = []
  let tags: string[] = []

  try {
    const [recipesRes, tagsRes] = await Promise.all([
      axios.get<RecipesApiResponse>('https://dummyjson.com/recipes?limit=6'),
      axios.get<string[]>('https://dummyjson.com/recipes/tags'),
    ])
    featuredRecipes = recipesRes.data.recipes
    tags = tagsRes.data
  } catch (error) {
    console.error('Error fetching homepage data:', error)
  }

  return (
    <div className="animate-fade-in-up">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-white to-red-50 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(251,146,60,0.1),transparent_50%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32 relative">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 text-xs font-semibold mb-6">
              <span>🍳</span>
              <span>Temukan Resep Luar Biasa</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-zinc-900 dark:text-zinc-50 leading-tight tracking-tight mb-6">
              Masak Sesuatu{' '}
              <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                yang Lezat
              </span>{' '}
              Hari Ini
            </h1>
            <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8 max-w-2xl">
              Jelajahi koleksi resep pilihan dari seluruh dunia. Cari, filter, dan buat kreasi kuliner Anda sendiri.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/recipes"
                className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-semibold text-sm shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-105 transition-all duration-200"
              >
                Lihat Semua Resep
                <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
              </Link>
              <Link
                href="/recipes/create"
                className="inline-flex items-center justify-center px-6 py-3 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 rounded-xl font-semibold text-sm hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-all duration-200"
              >
                <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
                Tambah Resep Anda
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Recipes (SSG) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-zinc-50">Resep Pilihan</h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">Favorit terpilih untuk menginspirasi hidangan Anda berikutnya</p>
          </div>
          <Link
            href="/recipes"
            className="hidden sm:inline-flex items-center text-sm font-medium text-orange-600 dark:text-orange-400 hover:text-orange-700 transition-colors"
          >
            Lihat semua
            <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
          </Link>
        </div>

        {featuredRecipes.length === 0 ? (
          <div className="text-center py-16 bg-zinc-50 dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800">
            <p className="text-zinc-500 dark:text-zinc-400 text-lg">Tidak dapat memuat resep pilihan saat ini.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger-grid">
            {featuredRecipes.map((recipe) => (
              <Link href={`/recipes/${recipe.id}`} key={recipe.id} className="group block">
                <div className="relative bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-zinc-200 dark:border-zinc-800 transition-all duration-300 hover:-translate-y-1">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={recipe.image} alt={recipe.name} fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <span className="px-2 py-0.5 bg-white/20 backdrop-blur-md rounded text-[10px] font-bold text-white uppercase tracking-wider">{recipe.cuisine}</span>
                      <h3 className="text-white font-bold text-base sm:text-lg mt-2 leading-snug">{recipe.name}</h3>
                    </div>
                    <div className="absolute top-3 right-3 bg-white/90 dark:bg-black/70 backdrop-blur-md px-2 py-1 rounded-lg">
                      <span className="text-xs font-bold text-zinc-900 dark:text-white flex items-center gap-1">
                        <span className="text-amber-500">★</span> {recipe.rating}
                      </span>
                    </div>
                  </div>
                  <div className="p-4 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                    <span>⏱️ {recipe.prepTimeMinutes + recipe.cookTimeMinutes}m</span>
                    <span>🍽️ {recipe.servings} porsi</span>
                    <span className={`px-2 py-0.5 rounded-full font-bold border ${recipe.difficulty === 'Easy' ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800' : recipe.difficulty === 'Medium' ? 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800' : 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-900/30 dark:text-rose-400 dark:border-rose-800'}`}>
                      {recipe.difficulty}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Tags Section (SSG) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
        <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-6">Jelajahi berdasarkan Tag</h2>
        {tags.length === 0 ? (
          <p className="text-zinc-500 dark:text-zinc-400">Tag tidak tersedia.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Link
                key={tag}
                href={`/recipes?tag=${encodeURIComponent(tag)}`}
                className="px-4 py-2 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-sm font-medium hover:bg-orange-50 hover:text-orange-600 dark:hover:bg-orange-900/30 dark:hover:text-orange-400 border border-transparent hover:border-orange-200 dark:hover:border-orange-800 transition-all duration-200"
              >
                #{tag}
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
