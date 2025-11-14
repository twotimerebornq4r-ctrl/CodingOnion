'use client'

import { CommunityCategory } from '@/types/community'
import { useState } from 'react'

interface FilterProps {
  categories: CommunityCategory[]
  onCategoryChange: (category: CommunityCategory) => void
  onSearchChange: (value: string) => void
}

export default function CommunityFilter({ categories, onCategoryChange, onSearchChange }: FilterProps) {
  const [selectedCategory, setSelectedCategory] = useState<CommunityCategory>('전체')
  const [search, setSearch] = useState('')

  const handleCategory = (category: CommunityCategory) => {
    setSelectedCategory(category)
    onCategoryChange(category)
  }

  const handleSearch = (value: string) => {
    setSearch(value)
    onSearchChange(value)
  }

  return (
    <div className="space-y-4 rounded-2xl border-2 border-violet-100 bg-white/70 p-6 shadow-md shadow-violet-100">
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => handleCategory(category)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              selectedCategory === category
                ? 'bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow'
                : 'border border-violet-200 bg-violet-50 text-violet-700 hover:bg-violet-100'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="relative">
        <input
          type="text"
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="키워드, 태그, 작성자로 검색..."
          className="w-full rounded-xl border-2 border-violet-100 bg-white px-4 py-3 pl-11 text-sm text-violet-900 shadow-inner shadow-violet-50 focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-200"
        />
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-violet-400">🔍</span>
      </div>
    </div>
  )
}

