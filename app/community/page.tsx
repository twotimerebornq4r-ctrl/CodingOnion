'use client'

import { useMemo, useState } from 'react'
import CommunityFilter from '@/components/community/CommunityFilter'
import PostCard from '@/components/community/PostCard'
import { communityPosts } from '@/data/communityPosts'
import { CommunityCategory, CommunityPost } from '@/types/community'

const categories: CommunityCategory[] = ['전체', '프로젝트', '커리어', '질문답변', '스터디']

export default function CommunityPage() {
  const [category, setCategory] = useState<CommunityCategory>('전체')
  const [search, setSearch] = useState('')

  const filteredPosts = useMemo(() => {
    return communityPosts.filter((post) => {
      const matchCategory = category === '전체' ? true : post.category === category
      const lower = search.toLowerCase()
      const matchSearch =
        lower.length === 0 ||
        post.title.toLowerCase().includes(lower) ||
        post.excerpt.toLowerCase().includes(lower) ||
        post.author.toLowerCase().includes(lower) ||
        post.tags.some((tag) => tag.toLowerCase().includes(lower))
      return matchCategory && matchSearch
    })
  }, [category, search])

  const stats = useMemo(() => {
    return {
      mentors: communityPosts.filter((post) => post.authorRole === '멘토').length,
      mentees: communityPosts.filter((post) => post.authorRole === '멘티').length,
      totalReplies: communityPosts.reduce((sum, post) => sum + post.replies, 0),
    }
  }, [])

  const handleMentorApply = (postId: string) => {
    const post = communityPosts.find((p) => p.id === postId)
    if (!post) return
    alert(`${post.author} 멘토에게 질문 신청이 전송되었습니다.`)
  }

  const handleCreatePost = () => {
    alert('커뮤니티 글 작성 도구가 곧 제공될 예정입니다.')
  }

  return (
    <div className="space-y-10">
      <section className="space-y-4 rounded-3xl border-2 border-violet-100 bg-gradient-to-br from-violet-100/70 via-white to-fuchsia-100/70 p-8 shadow-xl shadow-violet-100">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-500">Community</p>
        <h1 className="text-3xl font-extrabold text-violet-900 sm:text-4xl">
          스터디 커뮤니티에서 멘토·멘티와{" "}
          <span className="bg-gradient-to-r from-violet-500 to-fuchsia-500 bg-clip-text text-transparent">실시간 소통</span>
          하세요
        </h1>
        <p className="text-base text-violet-700 sm:text-lg">
          프로젝트 피드백, 커리어 상담, 스터디 노하우를 한 곳에서 공유하고 도움을 요청할 수 있습니다.
        </p>
        <div className="flex flex-wrap gap-4 pt-4">
          <button
            onClick={handleCreatePost}
            className="rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-300 transition hover:scale-105"
          >
            새 글 작성하기
          </button>
          <a
            href="#popular"
            className="rounded-xl border-2 border-violet-200 px-5 py-3 text-sm font-semibold text-violet-700 transition hover:bg-white/70"
          >
            인기 글 보기
          </a>
        </div>
        <div className="grid gap-4 pt-6 sm:grid-cols-3">
          <div className="rounded-2xl border border-violet-200 bg-white/70 p-4 text-center">
            <p className="text-sm text-violet-500">활동 중인 멘토</p>
            <p className="text-3xl font-bold text-violet-900">{stats.mentors}명</p>
          </div>
          <div className="rounded-2xl border border-violet-200 bg-white/70 p-4 text-center">
            <p className="text-sm text-violet-500">질문 등록 멘티</p>
            <p className="text-3xl font-bold text-violet-900">{stats.mentees}명</p>
          </div>
          <div className="rounded-2xl border border-violet-200 bg-white/70 p-4 text-center">
            <p className="text-sm text-violet-500">누적 답변</p>
            <p className="text-3xl font-bold text-violet-900">{stats.totalReplies}개</p>
          </div>
        </div>
      </section>

      <CommunityFilter
        categories={categories}
        onCategoryChange={setCategory}
        onSearchChange={setSearch}
      />

      <section id="popular" className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-violet-900">커뮤니티 최신 글</h2>
          <p className="text-sm text-violet-500">{filteredPosts.length}개의 글이 검색되었습니다</p>
        </div>
        {filteredPosts.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-violet-200 bg-white/70 px-6 py-12 text-center text-violet-600">
            조건에 맞는 글이 없습니다. 다른 키워드나 카테고리를 선택해 보세요.
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filteredPosts.map((post: CommunityPost) => (
              <PostCard key={post.id} post={post} onApplyMentor={handleMentorApply} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

