"use client"
import React, { useState } from 'react'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import { Recipe } from '../../types/recipe'

interface FormData {
    name: string
    ingredients: string
    instructions: string
    prepTimeMinutes: number
    cookTimeMinutes: number
    servings: number
    difficulty: string
    cuisine: string
    caloriesPerServing: number
    tags: string
    image: string
    mealType: string
}

const initialFormData: FormData = {
    name: '',
    ingredients: '',
    instructions: '',
    prepTimeMinutes: 20,
    cookTimeMinutes: 15,
    servings: 4,
    difficulty: 'Easy',
    cuisine: '',
    caloriesPerServing: 300,
    tags: '',
    image: 'https://cdn.dummyjson.com/recipe-images/1.webp',
    mealType: 'Dinner',
}

export default function CreateRecipePage() {
    const router = useRouter()
    const [formData, setFormData] = useState<FormData>(initialFormData)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [success, setSuccess] = useState<Recipe | null>(null)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'number' ? Number(value) : value,
        }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)
        setSuccess(null)

        // Validation
        if (!formData.name.trim()) { setError('Nama resep wajib diisi.'); return }
        if (!formData.ingredients.trim()) { setError('Minimal satu bahan diperlukan.'); return }
        if (!formData.instructions.trim()) { setError('Minimal satu langkah diperlukan.'); return }
        if (!formData.cuisine.trim()) { setError('Jenis masakan wajib diisi.'); return }

        try {
            setLoading(true)
            const payload = {
                name: formData.name,
                ingredients: formData.ingredients.split('\n').filter(Boolean),
                instructions: formData.instructions.split('\n').filter(Boolean),
                prepTimeMinutes: formData.prepTimeMinutes,
                cookTimeMinutes: formData.cookTimeMinutes,
                servings: formData.servings,
                difficulty: formData.difficulty,
                cuisine: formData.cuisine,
                caloriesPerServing: formData.caloriesPerServing,
                tags: formData.tags.split(',').map((t) => t.trim()).filter(Boolean),
                userId: 45,
                image: formData.image,
                rating: 4.5,
                reviewCount: 0,
                mealType: formData.mealType.split(',').map((m) => m.trim()).filter(Boolean),
            }

            const res = await axios.post<Recipe>('https://dummyjson.com/recipes/add', payload, {
                headers: { 'Content-Type': 'application/json' }
            })

            setSuccess(res.data)
            setFormData(initialFormData)
        } catch (err) {
            console.error('Error creating recipe:', err)
            setError('Gagal membuat resep. Silakan coba lagi.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fade-in-up">
            {/* Header */}
            <div className="mb-8">
                <button onClick={() => router.back()} className="inline-flex items-center text-sm font-medium text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200 transition-colors mb-4 cursor-pointer">
                    <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
                    Kembali
                </button>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight">
                    Tambah Resep Baru
                </h1>
                <p className="text-zinc-500 dark:text-zinc-400 mt-1 text-sm">Bagikan kreasi kuliner Anda dengan komunitas</p>
            </div>

            {/* Success */}
            {success && (
                <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl p-5 mb-8">
                    <div className="flex items-center gap-3 mb-2">
                        <span className="text-emerald-500 text-xl">✅</span>
                        <h3 className="font-bold text-emerald-800 dark:text-emerald-200">Resep Berhasil Dibuat!</h3>
                    </div>
                    <p className="text-sm text-emerald-700 dark:text-emerald-300">
                        &quot;{success.name}&quot; telah ditambahkan dengan ID #{success.id}.
                    </p>
                    <button onClick={() => setSuccess(null)} className="mt-3 text-xs text-emerald-600 dark:text-emerald-400 underline cursor-pointer">
                        Buat resep lainnya
                    </button>
                </div>
            )}

            {/* Error */}
            {error && (
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4 mb-8 flex items-center gap-3">
                    <svg className="w-5 h-5 text-red-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><circle cx="12" cy="12" r="10" /><path d="M12 8v4m0 4h.01" /></svg>
                    <p className="text-sm font-medium text-red-800 dark:text-red-200">{error}</p>
                </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 sm:p-8 shadow-sm space-y-6">
                {/* Name */}
                <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">Nama Resep *</label>
                    <input id="name" name="name" type="text" value={formData.name} onChange={handleChange} placeholder="contoh: Pizza Margherita Klasik" className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all" />
                </div>

                {/* Two columns */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="cuisine" className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">Masakan *</label>
                        <input id="cuisine" name="cuisine" type="text" value={formData.cuisine} onChange={handleChange} placeholder="contoh: Italia" className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all" />
                    </div>
                    <div>
                        <label htmlFor="difficulty" className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">Kesulitan</label>
                        <select id="difficulty" name="difficulty" value={formData.difficulty} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500">
                            <option value="Easy">Mudah</option>
                            <option value="Medium">Sedang</option>
                            <option value="Hard">Sulit</option>
                        </select>
                    </div>
                </div>

                {/* Time & Servings */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div>
                        <label htmlFor="prepTimeMinutes" className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">Persiapan (menit)</label>
                        <input id="prepTimeMinutes" name="prepTimeMinutes" type="number" min={0} value={formData.prepTimeMinutes} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500" />
                    </div>
                    <div>
                        <label htmlFor="cookTimeMinutes" className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">Memasak (menit)</label>
                        <input id="cookTimeMinutes" name="cookTimeMinutes" type="number" min={0} value={formData.cookTimeMinutes} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500" />
                    </div>
                    <div>
                        <label htmlFor="servings" className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">Porsi</label>
                        <input id="servings" name="servings" type="number" min={1} value={formData.servings} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500" />
                    </div>
                    <div>
                        <label htmlFor="caloriesPerServing" className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">Kalori</label>
                        <input id="caloriesPerServing" name="caloriesPerServing" type="number" min={0} value={formData.caloriesPerServing} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500" />
                    </div>
                </div>

                {/* Ingredients */}
                <div>
                    <label htmlFor="ingredients" className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">Bahan-Bahan * <span className="font-normal text-zinc-400">(satu per baris)</span></label>
                    <textarea id="ingredients" name="ingredients" rows={5} value={formData.ingredients} onChange={handleChange} placeholder={`Adonan pizza\nSaus tomat\nKeju mozzarella segar`} className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all resize-none" />
                </div>

                {/* Instructions */}
                <div>
                    <label htmlFor="instructions" className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">Langkah-Langkah * <span className="font-normal text-zinc-400">(satu langkah per baris)</span></label>
                    <textarea id="instructions" name="instructions" rows={6} value={formData.instructions} onChange={handleChange} placeholder={`Panaskan oven hingga 250°C.\nGilas adonan pizza dan olesi saus tomat secara merata.\nPanggang selama 12-15 menit.`} className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all resize-none" />
                </div>

                {/* Tags & Meal Type */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="tags" className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">Tag <span className="font-normal text-zinc-400">(pisahkan dengan koma)</span></label>
                        <input id="tags" name="tags" type="text" value={formData.tags} onChange={handleChange} placeholder="Pizza, Italia" className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all" />
                    </div>
                    <div>
                        <label htmlFor="mealType" className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">Jenis Makanan <span className="font-normal text-zinc-400">(pisahkan dengan koma)</span></label>
                        <input id="mealType" name="mealType" type="text" value={formData.mealType} onChange={handleChange} placeholder="Makan Malam, Makan Siang" className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all" />
                    </div>
                </div>

                {/* Image URL */}
                <div>
                    <label htmlFor="image" className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">URL Gambar</label>
                    <input id="image" name="image" type="url" value={formData.image} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all" />
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-semibold text-sm shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 cursor-pointer"
                >
                    {loading ? (
                        <span className="inline-flex items-center gap-2">
                            <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                            Membuat Resep...
                        </span>
                    ) : (
                        'Buat Resep'
                    )}
                </button>
            </form>
        </div>
    )
}
