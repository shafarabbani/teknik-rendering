import React from 'react'

export const RecipeCardSkeleton = () => {
    return (
        <div className="flex flex-col bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden shadow-sm border border-zinc-200 dark:border-zinc-800 animate-pulse h-full">
            <div className="aspect-[4/3] bg-zinc-200 dark:bg-zinc-800 w-full" />
            <div className="p-4 sm:p-5 flex flex-col flex-grow space-y-3">
                <div className="flex justify-between items-center">
                    <div className="h-4 bg-zinc-200 dark:bg-zinc-800 w-16 rounded" />
                    <div className="h-3 bg-zinc-200 dark:bg-zinc-800 w-14 rounded" />
                </div>
                <div className="h-5 bg-zinc-200 dark:bg-zinc-800 w-4/5 rounded" />
                <div className="h-4 bg-zinc-200 dark:bg-zinc-800 w-3/5 rounded" />
                <div className="flex gap-1.5">
                    <div className="h-4 w-14 bg-zinc-200 dark:bg-zinc-800 rounded-full" />
                    <div className="h-4 w-14 bg-zinc-200 dark:bg-zinc-800 rounded-full" />
                </div>
                <div className="mt-auto border-t border-zinc-100 dark:border-zinc-800 pt-3 flex justify-between">
                    <div className="h-3 w-10 bg-zinc-200 dark:bg-zinc-800 rounded" />
                    <div className="h-3 w-10 bg-zinc-200 dark:bg-zinc-800 rounded" />
                    <div className="h-3 w-12 bg-zinc-200 dark:bg-zinc-800 rounded-full" />
                </div>
            </div>
        </div>
    )
}
