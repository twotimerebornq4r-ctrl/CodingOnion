import { NextResponse } from 'next/server'
import { hash } from 'bcryptjs'
import { randomUUID } from 'crypto'
import { findUserByEmail, saveUser, StoredUser } from '@/lib/userStore'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, password, role } = body as {
      name?: string
      email?: string
      password?: string
      role?: '멘토' | '멘티'
    }

    if (!name || !email || !password || !role) {
      return NextResponse.json({ message: '모든 필드를 입력해 주세요.' }, { status: 400 })
    }

    const existing = await findUserByEmail(email)
    if (existing) {
      return NextResponse.json({ message: '이미 가입된 이메일입니다.' }, { status: 409 })
    }

    const passwordHash = await hash(password, 10)
    const newUser: StoredUser = {
      id: randomUUID(),
      name,
      email: email.toLowerCase(),
      passwordHash,
      role,
      image: null,
      createdAt: new Date().toISOString(),
    }

    await saveUser(newUser)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('register error', error)
    return NextResponse.json({ message: '회원가입 처리 중 오류가 발생했습니다.' }, { status: 500 })
  }
}

