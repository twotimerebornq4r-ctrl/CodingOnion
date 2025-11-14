'use client'

import { signIn } from 'next-auth/react'
import { Suspense, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'

type AuthMode = 'signin' | 'signup'

function SignInContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const callbackUrl = searchParams.get('callbackUrl') || '/'

  const [mode, setMode] = useState<AuthMode>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [signupName, setSignupName] = useState('')
  const [signupEmail, setSignupEmail] = useState('')
  const [signupPassword, setSignupPassword] = useState('')
  const [signupConfirm, setSignupConfirm] = useState('')
  const [signupRole, setSignupRole] = useState<'멘토' | '멘티'>('멘티')
  const [error, setError] = useState('')
  const [infoMessage, setInfoMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const resetAlerts = () => {
    setError('')
    setInfoMessage('')
  }

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    resetAlerts()
    setLoading(true)

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      })

      if (result?.error) {
        setError('이메일 또는 비밀번호가 올바르지 않습니다.')
        setLoading(false)
      } else {
        router.push(callbackUrl)
        router.refresh()
      }
    } catch (err) {
      setError('로그인 중 오류가 발생했습니다.')
      setLoading(false)
    }
  }

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    resetAlerts()

    if (signupPassword !== signupConfirm) {
      setError('비밀번호가 일치하지 않습니다.')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: signupName.trim(),
          email: signupEmail.trim(),
          password: signupPassword,
          role: signupRole,
        }),
      })
      const data = await response.json()

      if (!response.ok) {
        setError(data?.message || '회원가입에 실패했습니다.')
        return
      }

      setInfoMessage('회원가입이 완료되었습니다. 이제 로그인해 주세요.')
      setMode('signin')
      setSignupName('')
      setSignupEmail('')
      setSignupPassword('')
      setSignupConfirm('')
    } catch (err) {
      console.error(err)
      setError('회원가입 처리 중 문제가 발생했습니다.')
    } finally {
      setLoading(false)
    }
  }

  const handleGitHubSignIn = async () => {
    resetAlerts()
    setLoading(true)
    await signIn('github', { callbackUrl })
  }

  return (
    <div className="mx-auto max-w-md space-y-8 py-12">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold text-transparent bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text">
          로그인 / 회원가입
        </h1>
        <p className="text-purple-600">Study Connect에 오신 것을 환영합니다</p>
      </div>

      <div className="space-y-6 rounded-xl border-2 border-violet-200 bg-white p-6 shadow-lg">
        <div className="grid grid-cols-2 gap-3">
          {(['signin', 'signup'] as AuthMode[]).map(item => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setMode(item)
                resetAlerts()
              }}
              className={`rounded-xl border-2 px-4 py-2 text-sm font-semibold transition ${
                mode === item
                  ? 'border-violet-500 bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white'
                  : 'border-violet-200 text-violet-700 hover:bg-violet-50'
              }`}
            >
              {item === 'signin' ? '로그인' : '회원가입'}
            </button>
          ))}
        </div>

        {mode === 'signin' ? (
          <form onSubmit={handleEmailSignIn} className="space-y-4">
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-violet-900">
                이메일
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-lg border-2 border-violet-200 px-4 py-2 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200"
                placeholder="test@example.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-medium text-violet-900">
                비밀번호
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-lg border-2 border-violet-200 px-4 py-2 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200"
                placeholder="test123"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 py-3 text-white font-semibold shadow-md transition hover:from-violet-600 hover:to-fuchsia-600 disabled:opacity-50"
            >
              {loading ? '로그인 중...' : '이메일로 로그인'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleSignUp} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-violet-900">이름</label>
                <input
                  type="text"
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                  required
                  placeholder="홍길동"
                  className="w-full rounded-lg border-2 border-violet-200 px-4 py-2 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-violet-900">이메일</label>
                <input
                  type="email"
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  required
                  placeholder="newuser@example.com"
                  className="w-full rounded-lg border-2 border-violet-200 px-4 py-2 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-violet-900">비밀번호</label>
                <input
                  type="password"
                  value={signupPassword}
                  onChange={(e) => setSignupPassword(e.target.value)}
                  required
                  className="w-full rounded-lg border-2 border-violet-200 px-4 py-2 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-violet-900">비밀번호 확인</label>
                <input
                  type="password"
                  value={signupConfirm}
                  onChange={(e) => setSignupConfirm(e.target.value)}
                  required
                  className="w-full rounded-lg border-2 border-violet-200 px-4 py-2 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200"
                />
              </div>
            </div>

            <div>
              <p className="mb-2 text-sm font-medium text-violet-900">역할 선택</p>
              <div className="flex gap-3">
                {(['멘토', '멘티'] as const).map(role => (
                  <label
                    key={role}
                    className={`flex flex-1 items-center justify-between rounded-xl border-2 px-4 py-3 text-sm font-semibold ${
                      signupRole === role ? 'border-violet-500 bg-violet-50 text-violet-700' : 'border-violet-100 text-violet-500'
                    }`}
                  >
                    <span>{role}</span>
                    <input
                      type="radio"
                      name="signupRole"
                      checked={signupRole === role}
                      onChange={() => setSignupRole(role)}
                      className="text-violet-500 focus:ring-violet-500"
                    />
                  </label>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 py-3 text-white font-semibold shadow-md transition hover:from-violet-600 hover:to-fuchsia-600 disabled:opacity-50"
            >
              {loading ? '신청 중...' : '회원가입 신청'}
            </button>
          </form>
        )}

        {(error || infoMessage) && (
          <div
            className={`rounded-lg border px-4 py-3 text-sm ${
              error ? 'border-red-200 bg-red-50 text-red-700' : 'border-emerald-200 bg-emerald-50 text-emerald-700'
            }`}
          >
            {error || infoMessage}
          </div>
        )}

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-violet-200"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-white px-2 text-violet-600">또는</span>
          </div>
        </div>

        <button
          onClick={handleGitHubSignIn}
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-violet-400 px-4 py-3 font-semibold text-violet-600 transition hover:bg-violet-50 hover:border-violet-500 disabled:opacity-50"
        >
          <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
          </svg>
          GitHub로 로그인
        </button>
      </div>

      <div className="text-center">
        <Link href="/" className="font-medium text-violet-600 hover:text-violet-800">
          ← 홈으로 돌아가기
        </Link>
      </div>
    </div>
  )
}

export default function SignInPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[400px] items-center justify-center text-violet-600">
          페이지를 불러오는 중입니다...
        </div>
      }
    >
      <SignInContent />
    </Suspense>
  )
}

