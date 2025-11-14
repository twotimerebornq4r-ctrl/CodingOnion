'use client'

import { useSession, signOut } from 'next-auth/react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function AuthButton() {
  const { data: session, status } = useSession()
  const router = useRouter()

  if (status === 'loading') {
    return (
      <div className="px-4 py-2 text-violet-700 animate-pulse">로딩 중...</div>
    )
  }

  if (session) {
    return (
      <div className="flex items-center gap-3">
        <Link
          href="/profile"
          className="px-4 py-2 rounded-lg bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white font-semibold hover:from-violet-600 hover:to-fuchsia-600 shadow-md hover:shadow-lg transition-all duration-200"
        >
          프로필
        </Link>
        <button
          onClick={() => {
            signOut({ redirect: false }).then(() => {
              router.push('/')
              router.refresh()
            })
          }}
          className="px-4 py-2 rounded-lg border-2 border-violet-400 text-violet-600 font-semibold hover:bg-violet-50 hover:border-violet-500 transition-all duration-200"
        >
          로그아웃
        </button>
      </div>
    )
  }

  return (
    <Link
      href="/auth/signin"
      className="px-4 py-2 rounded-lg bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white font-semibold hover:from-violet-600 hover:to-fuchsia-600 shadow-md hover:shadow-lg transition-all duration-200"
    >
      로그인
    </Link>
  )
}

