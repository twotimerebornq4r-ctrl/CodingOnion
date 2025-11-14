'use client'

import { useSession } from 'next-auth/react'
import { useState } from 'react'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import Link from 'next/link'

export default function ProfilePage() {
  const { data: session } = useSession()
  const [name, setName] = useState(session?.user?.name || '')
  const [email, setEmail] = useState(session?.user?.email || '')
  const [isEditing, setIsEditing] = useState(false)
  const [message, setMessage] = useState('')

  const handleSave = () => {
    // TODO: API 연동 시 실제 저장 로직 추가
    setMessage('프로필 정보가 업데이트되었습니다.')
    setIsEditing(false)
    setTimeout(() => setMessage(''), 3000)
  }

  if (!session) {
    return null
  }

  return (
    <ProtectedRoute>
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
            프로필
          </h1>
          <p className="text-purple-600">내 정보를 확인하고 수정하세요</p>
        </div>

        <div className="bg-white rounded-xl border-2 border-violet-200 p-8 shadow-lg space-y-6">
          <div className="flex items-center justify-center">
            <div className="relative">
              {session.user?.image ? (
                <img
                  src={session.user.image}
                  alt="Profile"
                  className="w-32 h-32 rounded-full border-4 border-violet-200"
                />
              ) : (
                <div className="w-32 h-32 rounded-full border-4 border-violet-200 bg-gradient-to-br from-violet-200 to-fuchsia-200 flex items-center justify-center text-4xl font-bold text-violet-600">
                  {session.user?.name?.charAt(0) || 'U'}
                </div>
              )}
              {isEditing && (
                <button className="absolute bottom-0 right-0 w-10 h-10 rounded-full bg-violet-500 text-white flex items-center justify-center hover:bg-violet-600 transition-colors shadow-lg">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          {message && (
            <div className="p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm text-center">
              {message}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-violet-900 mb-2">
                이름
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-violet-200 rounded-lg focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200"
                />
              ) : (
                <div className="px-4 py-2 bg-violet-50 rounded-lg text-violet-900">
                  {session.user?.name || '이름 없음'}
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-violet-900 mb-2">
                이메일
              </label>
              {isEditing ? (
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-violet-200 rounded-lg focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-200"
                />
              ) : (
                <div className="px-4 py-2 bg-violet-50 rounded-lg text-violet-900">
                  {session.user?.email || '이메일 없음'}
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-violet-900 mb-2">
                역할
              </label>
              <div className="px-4 py-2 bg-violet-50 rounded-lg text-violet-900">
                {session.user?.role}
              </div>
            </div>

            {isEditing && (
              <div className="pt-2">
                <p className="text-sm text-violet-600 mb-2">프로필 이미지 업로드</p>
                <div className="p-4 border-2 border-dashed border-violet-200 rounded-lg text-center text-violet-600">
                  <p className="text-sm">이미지 업로드 기능은 추후 구현 예정입니다</p>
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-3 pt-4">
            {isEditing ? (
              <>
                <button
                  onClick={handleSave}
                  className="flex-1 px-4 py-3 rounded-lg bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white font-semibold hover:from-violet-600 hover:to-fuchsia-600 shadow-md hover:shadow-lg transition-all duration-200"
                >
                  저장
                </button>
                <button
                  onClick={() => {
                    setIsEditing(false)
                    setName(session.user?.name || '')
                    setEmail(session.user?.email || '')
                  }}
                  className="flex-1 px-4 py-3 rounded-lg border-2 border-violet-400 text-violet-600 font-semibold hover:bg-violet-50 hover:border-violet-500 transition-all duration-200"
                >
                  취소
                </button>
              </>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="flex-1 px-4 py-3 rounded-lg bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white font-semibold hover:from-violet-600 hover:to-fuchsia-600 shadow-md hover:shadow-lg transition-all duration-200"
              >
                프로필 수정
              </button>
            )}
          </div>
        </div>

        <div className="text-center">
          <Link href="/" className="text-violet-600 hover:text-violet-800 font-medium">
            ← 홈으로 돌아가기
          </Link>
        </div>
      </div>
    </ProtectedRoute>
  )
}

