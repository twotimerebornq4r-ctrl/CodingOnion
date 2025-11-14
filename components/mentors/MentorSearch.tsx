'use client'

import { useState } from 'react'

interface MentorSearchProps {
  onSearchChange: (query: string) => void
  onFilterChange: (skills: string[]) => void
  availableSkills: string[]
}

export default function MentorSearch({ onSearchChange, onFilterChange, availableSkills }: MentorSearchProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSkills, setSelectedSkills] = useState<string[]>([])

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value
    setSearchQuery(query)
    onSearchChange(query)
  }

  const handleSkillToggle = (skill: string) => {
    const newSkills = selectedSkills.includes(skill)
      ? selectedSkills.filter((s) => s !== skill)
      : [...selectedSkills, skill]
    setSelectedSkills(newSkills)
    onFilterChange(newSkills)
  }

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedSkills([])
    onSearchChange('')
    onFilterChange([])
  }

  return (
    <div className="space-y-4">
      <div className="relative">
        <input
          type="text"
          value={searchQuery}
          onChange={handleSearchChange}
          placeholder="멘토 이름, 기술 스택으로 검색..."
          className="w-full px-4 py-3 pl-10 border-2 border-violet-200 rounded-lg focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200"
        />
        <svg
          className="absolute left-3 top-3.5 w-5 h-5 text-violet-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-violet-900">기술 스택 필터</p>
          {(selectedSkills.length > 0 || searchQuery) && (
            <button
              onClick={clearFilters}
              className="text-xs text-violet-600 hover:text-violet-800 font-medium"
            >
              필터 초기화
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {availableSkills.map((skill) => (
            <button
              key={skill}
              onClick={() => handleSkillToggle(skill)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
                selectedSkills.includes(skill)
                  ? 'bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-md'
                  : 'bg-violet-50 text-violet-700 border border-violet-200 hover:bg-violet-100'
              }`}
            >
              {skill}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

