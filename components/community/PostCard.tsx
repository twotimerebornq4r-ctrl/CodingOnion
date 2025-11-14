import { CommunityPost } from '@/types/community'
import { formatDistanceToNow } from 'date-fns'
import { ko } from 'date-fns/locale'

interface PostCardProps {
  post: CommunityPost
  onApplyMentor?: (id: string) => void
}

export default function PostCard({ post, onApplyMentor }: PostCardProps) {
  const timeAgo = formatDistanceToNow(new Date(post.createdAt), {
    addSuffix: true,
    locale: ko,
  })

  return (
    <article className="rounded-2xl border-2 border-violet-100 bg-white/80 p-6 shadow-lg shadow-violet-100/60 transition hover:-translate-y-1 hover:border-violet-300 hover:shadow-violet-200">
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-violet-100">
        <div className="flex items-center gap-3">
          {post.avatarUrl ? (
            <img src={post.avatarUrl} alt={post.author} className="h-10 w-10 rounded-full border border-violet-200" />
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-violet-200 bg-gradient-to-br from-violet-100 to-fuchsia-100 text-sm font-semibold text-violet-700">
              {post.author.charAt(0)}
            </div>
          )}
          <div>
            <p className="text-sm font-semibold text-violet-900">{post.author}</p>
            <p className="text-xs text-violet-500">{post.authorRole} · {timeAgo}</p>
          </div>
        </div>
        <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
          {post.category}
        </span>
      </div>

      <div className="space-y-3 py-4">
        <h3 className="text-lg font-bold text-gray-900">{post.title}</h3>
        <p className="text-sm text-gray-700">{post.excerpt}</p>
        <div className="flex flex-wrap gap-2">
          {post.tags.map(tag => (
            <span
              key={tag}
              className="rounded-full border border-violet-200 bg-violet-50 px-2.5 py-1 text-xs font-medium text-violet-700"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 text-sm text-violet-600">
        <div className="flex items-center gap-4">
          <span>❤️ {post.likes}</span>
          <span>💬 {post.replies}</span>
        </div>
        {post.authorRole === '멘토' && onApplyMentor ? (
          <button
            onClick={() => onApplyMentor(post.id)}
            className="rounded-full border border-violet-300 bg-gradient-to-r from-violet-500/90 to-fuchsia-500/90 px-4 py-1.5 text-xs font-semibold text-white shadow-md shadow-violet-200 transition hover:scale-105"
          >
            멘토에게 질문하기
          </button>
        ) : (
          <span className="rounded-full bg-violet-50 px-3 py-1 text-xs text-violet-600">
            토론 참여 가능
          </span>
        )}
      </div>
    </article>
  )
}

