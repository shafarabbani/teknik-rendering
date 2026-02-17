"use client"
import React, { useState, useEffect, useCallback } from 'react'
import axios from 'axios'
import { Recipe, RecipesApiResponse } from '../types/recipe'
import { RecipeCard } from '../components/RecipeCard'
import { RecipeCardSkeleton } from '../components/RecipeCardSkeleton'

type SortOption = 'name-asc' | 'name-desc' | 'rating-desc' | 'time-asc' | 'calories-asc'

export default function RecipesListPage() {
    // State management (useState)
    const [recipes, setRecipes] = useState<Recipe[]>([])
    const [allTags, setAllTags] = useState<string[]>([])
    const [loading, setLoading] = useState(true)
    const [tagsLoading, setTagsLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [deletingId, setDeletingId] = useState<number | null>(null)

    // Search, filter, sort, pagination state
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedTag, setSelectedTag] = useState('')
    const [sortBy, setSortBy] = useState<SortOption>('name-asc')
    const [limit, setLimit] = useState(12)
    const [skip, setSkip] = useState(0)
    const [total, setTotal] = useState(0)

    // Read initial tag from URL on mount
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const params = new URLSearchParams(window.location.search)
            const tag = params.get('tag')
            if (tag) setSelectedTag(tag)
        }
    }, [])

    // Fetch tags (CSR)
    useEffect(() => {
        const fetchTags = async () => {
            try {
                setTagsLoading(true)
                const res = await axios.get<string[]>('https://dummyjson.com/recipes/tags')
                setAllTags(res.data)
            } catch {
                console.error('Failed to load tags')
            } finally {
                setTagsLoading(false)
            }
        }
        fetchTags()
    }, [])

    // Fetch recipes (CSR with search, filter, pagination)
    const fetchRecipes = useCallback(async () => {
        try {
            setLoading(true)
            setError(null)

            let url: string
            if (searchQuery.trim()) {
                url = `https://dummyjson.com/recipes/search?q=${encodeURIComponent(searchQuery)}&limit=${limit}&skip=${skip}`
            } else if (selectedTag) {
                url = `https://dummyjson.com/recipes/tag/${encodeURIComponent(selectedTag)}`
            } else {
                url = `https://dummyjson.com/recipes?limit=${limit}&skip=${skip}`
            }

            const res = await axios.get<RecipesApiResponse>(url)
            setRecipes(res.data.recipes)
            setTotal(res.data.total)
        } catch (err) {
            console.error('Error fetching recipes:', err)
            setError('Gagal memuat resep. Silakan coba lagi.')
            setRecipes([])
        } finally {
            setLoading(false)
        }
    }, [searchQuery, selectedTag, limit, skip])

    useEffect(() => {
        fetchRecipes()
    }, [fetchRecipes])

    // Delete recipe handler
    const handleDelete = async (id: number) => {
        if (!confirm('Apakah Anda yakin ingin menghapus resep ini?')) return
        try {
            setDeletingId(id)
            await axios.delete(`https://dummyjson.com/recipes/${id}`)
            setRecipes((prev) => prev.filter((r) => r.id !== id))
        } catch (err) {
            console.error('Error deleting recipe:', err)
            alert('Gagal menghapus resep. Silakan coba lagi.')
        } finally {
            setDeletingId(null)
        }
    }

    // Sort recipes on the client
    const sortedRecipes = [...recipes].sort((a, b) => {
        switch (sortBy) {
            case 'name-asc': return a.name.localeCompare(b.name)
            case 'name-desc': return b.name.localeCompare(a.name)
            case 'rating-desc': return b.rating - a.rating
            case 'time-asc': return (a.prepTimeMinutes + a.cookTimeMinutes) - (b.prepTimeMinutes + b.cookTimeMinutes)
            case 'calories-asc': return a.caloriesPerServing - b.caloriesPerServing
            default: return 0
        }
    })

    const totalPages = Math.ceil(total / limit)
    const currentPage = Math.floor(skip / limit) + 1

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault()
        setSkip(0)
        setSelectedTag('')
    }

    const handleTagSelect = (tag: string) => {
        setSelectedTag(tag === selectedTag ? '' : tag)
        setSearchQuery('')
        setSkip(0)
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fade-in-up">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight">
                    Semua Resep
                </h1>
                <p className="text-zinc-500 dark:text-zinc-400 mt-1 text-sm sm:text-base">
                    Temukan, cari, filter, dan kelola koleksi resep Anda
                </p>
            </div>

            {/* Search & Controls Bar */}
            <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-6 mb-8 shadow-sm">
                {/* Search */}
                <form onSubmit={handleSearch} className="flex gap-2 mb-4">
                    <div className="relative flex-1">
                        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Cari resep..."
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all"
                        />
                    </div>
                    <button
                        type="submit"
                        className="px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm cursor-pointer"
                    >
                        Cari
                    </button>
                </form>

                {/* Sort & Limit Controls */}
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex-1">
                        <label className="block text-[10px] font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1">Urutkan</label>
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value as SortOption)}
                            className="w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-orange-500/50"
                        >
                            <option value="name-asc">Nama (A-Z)</option>
                            <option value="name-desc">Nama (Z-A)</option>
                            <option value="rating-desc">Rating (Tinggi-Rendah)</option>
                            <option value="time-asc">Waktu (Cepat → Lama)</option>
                            <option value="calories-asc">Kalori (Rendah → Tinggi)</option>
                        </select>
                    </div>
                    <div className="w-full sm:w-32">
                        <label className="block text-[10px] font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1">Per Halaman</label>
                        <select
                            value={limit}
                            onChange={(e) => { setLimit(Number(e.target.value)); setSkip(0) }}
                            className="w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-orange-500/50"
                        >
                            <option value={6}>6</option>
                            <option value={12}>12</option>
                            <option value={24}>24</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Tags Filter */}
            <div className="mb-8">
                <h3 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-3">Filter berdasarkan Tag</h3>
                {tagsLoading ? (
                    <div className="flex gap-2 flex-wrap">
                        {Array.from({ length: 8 }).map((_, i) => (
                            <div key={i} className="h-8 w-20 bg-zinc-200 dark:bg-zinc-800 rounded-full animate-pulse" />
                        ))}
                    </div>
                ) : (
                    <div className="flex gap-2 flex-wrap">
                        {allTags.map((tag) => (
                            <button
                                key={tag}
                                onClick={() => handleTagSelect(tag)}
                                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 cursor-pointer ${selectedTag === tag
                                        ? 'bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-500/25'
                                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-700 hover:border-orange-300 dark:hover:border-orange-700 hover:text-orange-600 dark:hover:text-orange-400'
                                    }`}
                            >
                                #{tag}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* Error State */}
            {error && (
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4 mb-8 flex items-center gap-3">
                    <svg className="w-5 h-5 text-red-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><circle cx="12" cy="12" r="10" /><path d="M12 8v4m0 4h.01" /></svg>
                    <div>
                        <p className="text-sm font-medium text-red-800 dark:text-red-200">{error}</p>
                        <button onClick={fetchRecipes} className="text-xs text-red-600 dark:text-red-400 underline mt-1 cursor-pointer">Coba Lagi</button>
                    </div>
                </div>
            )}

            {/* Recipe Grid */}
            {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {Array.from({ length: limit }).map((_, i) => (
                        <RecipeCardSkeleton key={i} />
                    ))}
                </div>
            ) : sortedRecipes.length === 0 ? (
                <div className="text-center py-20">
                    <div className="text-5xl mb-4">🍽️</div>
                    <h3 className="text-lg font-semibold text-zinc-700 dark:text-zinc-300 mb-2">Resep tidak ditemukan</h3>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">Coba sesuaikan pencarian atau filter Anda.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 stagger-grid">
                    {sortedRecipes.map((recipe) => (
                        <RecipeCard
                            key={recipe.id}
                            recipe={recipe}
                            onDelete={handleDelete}
                            isDeleting={deletingId === recipe.id}
                        />
                    ))}
                </div>
            )}

            {/* Pagination */}
            {!loading && totalPages > 1 && !selectedTag && (
                <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                        Menampilkan {skip + 1}–{Math.min(skip + limit, total)} dari {total} resep
                    </p>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setSkip(Math.max(0, skip - limit))}
                            disabled={skip === 0}
                            className="px-4 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                        >
                            ← Sebelumnya
                        </button>
                        <span className="px-3 py-2 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                            {currentPage} / {totalPages}
                        </span>
                        <button
                            onClick={() => setSkip(skip + limit)}
                            disabled={skip + limit >= total}
                            className="px-4 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                        >
                            Selanjutnya →
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}
