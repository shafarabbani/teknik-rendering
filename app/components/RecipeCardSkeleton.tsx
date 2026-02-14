import React from 'react'

export const RecipeCardSkeleton = () => {
    return (
        <div className="flex flex-col bg-white dark:bg-neutral-900 rounded-xl overflow-hidden shadow-sm border border-neutral-200 dark:border-neutral-800 animate-pulse h-full">
            <div className="h-48 bg-gray-200 dark:bg-neutral-800 w-full" />
            <div className="p-5 flex flex-col flex-grow space-y-4">
                <div className="flex justify-between items-center">
                    <div className="h-5 bg-gray-200 dark:bg-neutral-800 w-20 rounded" />
                    <div className="h-4 bg-gray-200 dark:bg-neutral-800 w-16 rounded" />
                </div>
                <div className="h-6 bg-gray-200 dark:bg-neutral-800 w-3/4 rounded" />
                <div className="flex gap-2">
                    <div className="h-5 w-16 bg-gray-200 dark:bg-neutral-800 rounded-full" />
                    <div className="h-5 w-16 bg-gray-200 dark:bg-neutral-800 rounded-full" />
                </div>
                <div className="mt-auto border-t border-gray-100 dark:border-neutral-800 pt-4 flex justify-between">
                    <div className="h-4 w-12 bg-gray-200 dark:bg-neutral-800 rounded" />
                    <div className="h-4 w-12 bg-gray-200 dark:bg-neutral-800 rounded" />
                    <div className="h-4 w-12 bg-gray-200 dark:bg-neutral-800 rounded" />
                </div>
            </div>
        </div>
    )
}
