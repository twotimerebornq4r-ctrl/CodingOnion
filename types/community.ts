export type CommunityCategory = '전체' | '프로젝트' | '커리어' | '질문답변' | '스터디'

export interface CommunityPost {
  id: string
  title: string
  excerpt: string
  author: string
  authorRole: '멘토' | '멘티'
  avatarUrl: string | null
  tags: string[]
  category: CommunityCategory
  likes: number
  replies: number
  createdAt: string // ISO string
}

