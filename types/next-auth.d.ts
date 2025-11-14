import 'next-auth'

declare module 'next-auth' {
  interface Session {
    user: {
      id: string
      email: string
      name: string
      image: string | null
      role: '멘토' | '멘티'
    }
  }

  interface User {
    id: string
    email: string
    name: string
    image: string | null
    role: '멘토' | '멘티'
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string
    email: string
    name: string
    image: string | null
    role: '멘토' | '멘티'
  }
}

