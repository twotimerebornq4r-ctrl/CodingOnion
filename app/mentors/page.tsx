'use client'

import { useState, useMemo } from 'react'
import MentorCard from '@/components/mentors/MentorCard'
import MentorSearch from '@/components/mentors/MentorSearch'
import { Mentor } from '@/types/mentor'
import mentorsData from '@/data/mentors.json'

export default function MentorsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSkills, setSelectedSkills] = useState<string[]>([])

  // 모든 기술 스택 추출
  const availableSkills = useMemo(() => {
    const skillsSet = new Set<string>()
    mentorsData.forEach((mentor) => {
      mentor.skills.forEach((skill) => skillsSet.add(skill))
    })
    return Array.from(skillsSet).sort()
  }, [])

  // 필터링된 멘토 목록
  const filteredMentors = useMemo(() => {
    return mentorsData.filter((mentor: Mentor) => {
      // 검색어 필터
      const matchesSearch =
        searchQuery === '' ||
        mentor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        mentor.bio.toLowerCase().includes(searchQuery.toLowerCase()) ||
        mentor.skills.some((skill) => skill.toLowerCase().includes(searchQuery.toLowerCase()))

      // 기술 스택 필터
      const matchesSkills =
        selectedSkills.length === 0 ||
        selectedSkills.every((skill) => mentor.skills.includes(skill))

      return matchesSearch && matchesSkills
    })
  }, [searchQuery, selectedSkills])

  const handleApply = (mentorId: string) => {
    // 실제로는 API 호출로 멘토 신청 처리
    alert(`멘토 신청 기능은 추후 구현 예정입니다. (멘토 ID: ${mentorId})`)
  }

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
          멘토 찾기
        </h1>
        <p className="text-purple-600">나에게 맞는 멘토를 찾아보세요</p>
      </div>

      <div className="bg-white rounded-xl border-2 border-violet-200 p-6 shadow-lg">
        <MentorSearch
          onSearchChange={setSearchQuery}
          onFilterChange={setSelectedSkills}
          availableSkills={availableSkills}
        />
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <p className="text-violet-700 font-medium">
            {filteredMentors.length}명의 멘토를 찾았습니다
          </p>
        </div>

        {filteredMentors.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border-2 border-violet-200">
            <p className="text-violet-600 font-medium">검색 결과가 없습니다</p>
            <p className="text-sm text-violet-500 mt-2">다른 검색어나 필터를 시도해보세요</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMentors.map((mentor) => (
              <MentorCard key={mentor.id} mentor={mentor} onApply={handleApply} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

