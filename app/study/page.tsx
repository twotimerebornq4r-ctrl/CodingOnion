'use client'

import { useState } from 'react'
import JitsiCall from '@/components/jitsi/JitsiCall'
import DailyCall from '@/components/daily/DailyCall'
import LocalCvPreview from '@/components/analysis/LocalCvPreview'
import ProtectedRoute from '@/components/auth/ProtectedRoute'

type Provider = 'jitsi' | 'daily'

export default function StudyRoomPage() {
  const [provider, setProvider] = useState<Provider>('jitsi')
  const [roomName, setRoomName] = useState('study-connect-demo')
  const [roomUrl, setRoomUrl] = useState('')
  const [participantStreams, setParticipantStreams] = useState<MediaStream[]>([])
  const [role, setRole] = useState<'mentor' | 'mentee'>('mentor')
  const [statusMessage, setStatusMessage] = useState('')

  const isMentor = role === 'mentor'

  const handleShareLink = () => {
    setStatusMessage(
      isMentor
        ? '멘토링 링크가 멘티에게 전송되었습니다. (실제 기능은 추후 구현)'
        : '멘토에게 참여 요청을 보냈습니다. 일정이 확정되면 알림이 옵니다.'
    )
    setTimeout(() => setStatusMessage(''), 4000)
  }

  return (
    <ProtectedRoute>
      <div className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-2xl font-semibold">스터디룸</h1>
          <div className="rounded-2xl border border-violet-200 bg-white px-3 py-1 text-xs text-violet-600">
            {isMentor ? '멘토 모드: 방 생성 및 리소스 공유가 가능합니다.' : '멘티 모드: 멘토가 공유한 링크로 참여하세요.'}
          </div>
        </div>

        <div className="grid gap-4 rounded-2xl border-2 border-violet-100 bg-white/80 p-4 sm:grid-cols-2">
          {(['mentor', 'mentee'] as const).map(option => (
            <button
              key={option}
              onClick={() => setRole(option)}
              className={`rounded-2xl border-2 px-4 py-3 text-left text-sm font-semibold transition ${
                role === option
                  ? 'border-violet-500 bg-gradient-to-r from-violet-100 to-fuchsia-100 text-violet-900'
                  : 'border-violet-100 text-violet-500 hover:border-violet-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <span>{option === 'mentor' ? '멘토 모드' : '멘티 모드'}</span>
                <span className="text-xs text-violet-400">{role === option ? '선택됨' : '선택'}</span>
              </div>
              <p className="mt-1 text-xs text-violet-600">
                {option === 'mentor' ? '방을 생성하고 멘티에게 링크를 공유' : '멘토에게 참여 요청을 보내고 일정 확인'}
              </p>
            </button>
          ))}
        </div>

        {statusMessage && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            {statusMessage}
          </div>
        )}

        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="provider"
              checked={provider === 'jitsi'}
              onChange={() => setProvider('jitsi')}
            />
            Jitsi
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="provider"
              checked={provider === 'daily'}
              onChange={() => setProvider('daily')}
            />
            Daily
          </label>
        </div>

        <div className="rounded-2xl border border-violet-100 bg-white p-4 shadow">
          {provider === 'jitsi' ? (
            <>
              <p className="text-sm text-gray-600">
                {isMentor ? 'Jitsi 방 이름을 정해 멘티에게 공유하세요.' : '멘토가 전달한 방 이름을 입력하면 바로 참여할 수 있어요.'}
              </p>
              <div className="flex gap-2">
                <input
                  value={roomName}
                  onChange={e => setRoomName(e.target.value)}
                  placeholder="Jitsi 방 이름"
                  className="flex-1 rounded-md border px-3 py-2"
                  disabled={!isMentor}
                />
                {!isMentor && (
                  <button
                    onClick={() => handleShareLink()}
                    className="rounded-lg border border-violet-300 px-3 py-2 text-sm text-violet-600"
                  >
                    멘토에게 요청
                  </button>
                )}
              </div>
              <div className={`${isMentor ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-60'}`}>
                <JitsiCall roomName={roomName} />
              </div>
            </>
          ) : (
            <>
              <p className="text-sm text-gray-600">
                {isMentor ? 'Daily 방 URL을 생성해 멘티에게 전달하세요.' : '공유받은 Daily 링크를 붙여넣고 참여하세요.'}
              </p>
              <div className="flex gap-2">
                <input
                  value={roomUrl}
                  onChange={e => setRoomUrl(e.target.value)}
                  placeholder="Daily 방 URL"
                  className="flex-1 rounded-md border px-3 py-2"
                  disabled={!isMentor}
                />
                {!isMentor && (
                  <button
                    onClick={() => handleShareLink()}
                    className="rounded-lg border border-violet-300 px-3 py-2 text-sm text-violet-600"
                  >
                    링크 요청
                  </button>
                )}
              </div>
              <div className={`${isMentor ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-60'}`}>
                <DailyCall roomUrl={roomUrl} />
              </div>
            </>
          )}
        </div>

        {isMentor ? (
          <div className="rounded-2xl border border-violet-100 bg-violet-50/70 p-4 text-sm text-violet-700">
            <p className="font-semibold">멘토 체크리스트</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>세션 전에 자료(코드, 링크)를 정리하고 멘티에게 공유하세요.</li>
              <li>Daily 사용 시 카메라/마이크 권한을 미리 테스트하세요.</li>
              <li>멘티 요청이 오면 “멘토에게 요청됨” 알림이 표시됩니다.</li>
            </ul>
          </div>
        ) : (
          <div className="rounded-2xl border border-fuchsia-100 bg-fuchsia-50/70 p-4 text-sm text-fuchsia-700">
            <p className="font-semibold">멘티 체크리스트</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>멘토에게 원하는 주제와 자료를 먼저 전달하세요.</li>
              <li>요청 버튼을 누르면 멘토에게 참여 알림이 전송됩니다.</li>
              <li>공유받은 링크를 입력하면 바로 참여할 수 있어요.</li>
            </ul>
          </div>
        )}

        <div className="mt-8 space-y-2">
          <h2 className="text-xl font-semibold">로컬 영상 분석(OpenCV.js)</h2>
          <p className="text-sm text-gray-600">브라우저에서 OpenCV.js로 별도 카메라 스트림을 받아 엣지 검출을 수행합니다.</p>
          <LocalCvPreview participantStreams={participantStreams} />
        </div>

        <button
          onClick={handleShareLink}
          className="w-full rounded-2xl border-2 border-violet-300 bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 py-3 text-white shadow-lg shadow-violet-200 transition hover:scale-[1.01]"
        >
          {isMentor ? '멘토링 링크 멘티에게 전송' : '멘토에게 세션 요청 보내기'}
        </button>
      </div>
    </ProtectedRoute>
  )
}
