# 인증 설정 가이드

이 프로젝트는 NextAuth를 기본 인증 솔루션으로 사용합니다. Clerk로 전환하는 방법도 아래에 안내되어 있습니다.

## NextAuth 설정 (기본)

### 1. 환경 변수 설정

`.env.local` 파일을 생성하고 다음 변수를 설정하세요:

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here-change-in-production
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
```

### 2. NEXTAUTH_SECRET 생성

터미널에서 다음 명령어로 시크릿 키를 생성할 수 있습니다:

```bash
openssl rand -base64 32
```

### 3. GitHub OAuth 설정 (선택사항)

1. GitHub에 로그인하고 [Developer Settings](https://github.com/settings/developers)로 이동
2. "New OAuth App" 클릭
3. Application name, Homepage URL, Authorization callback URL 설정
   - Authorization callback URL: `http://localhost:3000/api/auth/callback/github`
4. 생성된 Client ID와 Client Secret을 `.env.local`에 추가

### 4. 테스트 계정

기본적으로 다음 테스트 계정을 사용할 수 있습니다:
- 이메일: `test@example.com`
- 비밀번호: `test123`

## Clerk로 전환하기 (선택사항)

Clerk를 사용하려면 다음 단계를 따르세요:

### 1. Clerk 설치

```bash
npm install @clerk/nextjs
```

### 2. 환경 변수 설정

`.env.local`에 Clerk 키 추가:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your-publishable-key
CLERK_SECRET_KEY=your-secret-key
```

### 3. 코드 변경

- `app/api/auth/[...nextauth]/` 폴더를 삭제하고 Clerk 미들웨어로 대체
- `components/auth/` 컴포넌트들을 Clerk의 `useUser()`, `useAuth()` 훅으로 변경
- `app/layout.tsx`에서 `SessionProvider` 대신 Clerk의 `ClerkProvider` 사용

자세한 내용은 [Clerk 문서](https://clerk.com/docs)를 참조하세요.

