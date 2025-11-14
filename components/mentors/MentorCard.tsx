import { Mentor } from '@/types/mentor'
import Link from 'next/link'

interface MentorCardProps {
  mentor: Mentor
  onApply: (mentorId: string) => void
}

export default function MentorCard({ mentor, onApply }: MentorCardProps) {
  return (
    <div className="bg-white rounded-xl border-2 border-violet-200 p-6 shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
      <div className="flex items-start gap-4 mb-4">
        {mentor.image ? (
          <img
            src={mentor.image}
            alt={mentor.name}
            className="w-16 h-16 rounded-full border-2 border-violet-200"
          />
        ) : (
          <div className="w-16 h-16 rounded-full border-2 border-violet-200 bg-gradient-to-br from-violet-200 to-fuchsia-200 flex items-center justify-center text-2xl font-bold text-violet-600">
            {mentor.name.charAt(0)}
          </div>
        )}
        <div className="flex-1">
          <h3 className="text-xl font-bold text-violet-900 mb-1">{mentor.name}</h3>
          <p className="text-sm text-violet-600 mb-2">{mentor.experience}년 경력</p>
          <p className="text-sm text-gray-700 line-clamp-2">{mentor.bio}</p>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-xs font-semibold text-violet-900 mb-2">기술 스택</p>
        <div className="flex flex-wrap gap-2">
          {mentor.skills.map((skill) => (
            <span
              key={skill}
              className="px-3 py-1 rounded-full bg-gradient-to-r from-violet-100 to-fuchsia-100 text-violet-700 text-xs font-medium border border-violet-200"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <button
        onClick={() => onApply(mentor.id)}
        className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white font-semibold hover:from-violet-600 hover:to-fuchsia-600 shadow-md hover:shadow-lg transition-all duration-200"
      >
        멘토 신청하기
      </button>
    </div>
  )
}

