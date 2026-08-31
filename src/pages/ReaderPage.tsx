import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { getBookById } from '../data/books'
import { DustField } from '../components/ui/DustField'
import { PixelIcon } from '../components/ui/PixelIcon'
import { Button } from '../components/ui/Button'
import { useSettings, type TextSize } from '../context/SettingsContext'
import { useProgress } from '../context/ProgressContext'
import { MiniGameStage } from '../games/MiniGameStage'

const SCENE_THEMES = [
  'radial-gradient(ellipse at 50% 20%, #3a2a4a, #1b1330 70%)',
  'radial-gradient(ellipse at 50% 20%, #4a3a1f, #241a0d 70%)',
  'radial-gradient(ellipse at 50% 20%, #22323a, #101b20 70%)',
  'radial-gradient(ellipse at 50% 20%, #4a241f, #260f0c 70%)',
  'radial-gradient(ellipse at 50% 20%, #4a3512, #24190a 70%)',
]

const TEXT_SIZES: TextSize[] = ['sm', 'md', 'lg', 'xl']

export function ReaderPage() {
  const { chapterId } = useParams()
  return <ReaderView key={chapterId} />
}

function ReaderView() {
  const { bookId, chapterId } = useParams()
  const navigate = useNavigate()
  const book = getBookById(bookId)
  const settings = useSettings()
  const progress = useProgress()
  const readerRef = useRef<HTMLDivElement>(null)
  const [isFullscreen, setIsFullscreen] = useState(false)

  const chapterIndex = book?.chapters.findIndex((c) => c.id === chapterId) ?? -1
  const chapter = chapterIndex >= 0 ? book?.chapters[chapterIndex] : undefined

  const bookProgress = book ? progress.getBookProgress(book.id) : undefined

  const [sectionIndex, setSectionIndex] = useState(() => {
    if (!chapter) return 0
    const resumeIndex = chapter.sections.findIndex((s) => s.id === bookProgress?.currentSectionId)
    return resumeIndex >= 0 ? resumeIndex : 0
  })
  const [momentStageOpen, setMomentStageOpen] = useState(false)
  const modalRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!momentStageOpen) return
    modalRef.current?.focus()
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMomentStageOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [momentStageOpen])

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onFsChange)
    return () => document.removeEventListener('fullscreenchange', onFsChange)
  }, [])

  const section = chapter?.sections[sectionIndex]
  const nextChapter = book && chapterIndex >= 0 ? book.chapters[chapterIndex + 1] : undefined

  useEffect(() => {
    if (book && chapter && section) {
      progress.visitSection(book.id, chapter.id, section.id)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [book?.id, chapter?.id, section?.id])

  const momentDone = section?.interactiveMoment
    ? (bookProgress?.completedMomentIds.includes(section.interactiveMoment.id) ?? false)
    : true
  const isLastSection = chapter ? sectionIndex === chapter.sections.length - 1 : false

  const sceneBackground = SCENE_THEMES[((chapter?.number ?? 1) - 1) % SCENE_THEMES.length]

  if (!book) return <Navigate to="/library" replace />
  if (!chapter || !section) return <Navigate to={`/library/${book.id}`} replace />

  const cycleTextSize = () => {
    const i = TEXT_SIZES.indexOf(settings.textSize)
    settings.setTextSize(TEXT_SIZES[(i + 1) % TEXT_SIZES.length])
  }

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      readerRef.current?.requestFullscreen().catch(() => {})
    } else {
      document.exitFullscreen().catch(() => {})
    }
  }

  const completeMoment = () => {
    if (section.interactiveMoment) {
      progress.completeMoment(book.id, section.interactiveMoment.id)
    }
    setMomentStageOpen(false)
  }

  const goNext = () => {
    if (!momentDone) return
    if (!isLastSection) {
      setSectionIndex((i) => i + 1)
      return
    }
    progress.completeChapter(book.id, chapter.id)
    if (nextChapter) {
      navigate(`/read/${book.id}/${nextChapter.id}`)
      return
    }
    progress.completeBook(book.id)
    navigate(`/library/${book.id}`)
  }

  const totalChapters = book.chapters.length

  return (
    <div ref={readerRef} className="min-h-screen bg-paper">
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-paper/95 px-5 py-3.5 backdrop-blur-sm sm:px-8">
        <Link
          to={`/library/${book.id}`}
          className="flex items-center gap-2 font-pixel text-[0.7rem] tracking-wide text-ink-dim hover:text-amber-deep"
        >
          &larr; Library
        </Link>
        <div className="hidden text-center sm:block">
          <p className="font-story text-sm italic text-ink-dim">{book.title}</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-hud text-lg tabular-nums text-ink-dim">
            {String(chapter.number).padStart(2, '0')} / {String(totalChapters).padStart(2, '0')}
          </span>
          <div className="flex items-center gap-1 border-l border-border pl-3">
            <button
              onClick={cycleTextSize}
              title="Text size"
              className="notch-sm px-2 py-1.5 font-pixel text-[0.62rem] text-ink-dim hover:bg-surface hover:text-amber-deep"
            >
              Aa
            </button>
            <button
              onClick={() => settings.setSoundEnabled(!settings.soundEnabled)}
              title="Sound"
              className="notch-sm p-1.5 text-ink-dim hover:bg-surface hover:text-amber-deep"
            >
              <PixelIcon name={settings.soundEnabled ? 'sound-on' : 'sound-off'} />
            </button>
            <button
              onClick={() => settings.setReduceMotion(!settings.reduceMotion)}
              title="Animation"
              className={`notch-sm p-1.5 hover:bg-surface hover:text-amber-deep ${
                settings.reduceMotion ? 'text-amber-deep' : 'text-ink-dim'
              }`}
            >
              <PixelIcon name="sparkle" />
            </button>
            <button
              onClick={toggleFullscreen}
              title="Fullscreen"
              className={`notch-sm p-1.5 hover:bg-surface hover:text-amber-deep ${isFullscreen ? 'text-amber-deep' : 'text-ink-dim'}`}
            >
              <PixelIcon name="expand" />
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-5 pb-28 pt-8 sm:px-8">
        <p className="mb-1 font-pixel text-[0.65rem] uppercase tracking-[0.28em] text-amber-deep">
          Chapter {chapter.number}
        </p>
        <h1 className="mb-6 font-story text-3xl font-medium italic text-ink">{chapter.title}</h1>

        <div
          className="notch-lg relative mb-8 flex h-56 items-center justify-center overflow-hidden sm:h-72"
          style={{ background: sceneBackground }}
        >
          <DustField count={14} />
          <PixelIcon
            name="lantern"
            className="relative z-10 h-16 w-12 text-[#f2b25e] drop-shadow-[0_0_18px_rgba(242,178,94,0.55)]"
            style={settings.reduceMotion ? undefined : { animation: 'flicker 3.4s ease-in-out infinite' }}
          />
        </div>

        <div
          className="flex flex-col gap-5 font-read leading-[1.75] text-ink"
          style={{ fontSize: 'calc(1.05rem * var(--reader-scale))' }}
        >
          {section.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}

          {section.interactiveMoment && momentDone && (
            <p className="notch-sm border border-moss-deep/30 bg-moss-deep/[0.06] px-5 py-4 font-read italic text-moss-deep">
              {section.interactiveMoment.completionText}
            </p>
          )}
        </div>

        {section.interactiveMoment && !momentDone && (
          <div className="notch-lg mt-9 flex flex-col items-center gap-3 border border-amber-deep/40 bg-surface px-6 py-8 text-center">
            <p className="font-story italic text-ink-dim">&ldquo;{section.interactiveMoment.prompt}&rdquo;</p>
            <p className="font-pixel text-[0.68rem] uppercase tracking-[0.28em] text-amber-deep">
              Interactive Moment
            </p>
            <h3 className="font-story text-2xl font-semibold text-ink">{section.interactiveMoment.title}</h3>
            <Button onClick={() => setMomentStageOpen(true)}>Enter</Button>
          </div>
        )}

        <div className="mt-12 flex justify-end">
          {momentDone && (
            <Button onClick={goNext}>
              {!isLastSection || nextChapter ? 'Next' : 'Finish'} <span>&rarr;</span>
            </Button>
          )}
        </div>
      </div>

      {momentStageOpen && section.interactiveMoment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 px-5 backdrop-blur-sm">
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="moment-stage-title"
            tabIndex={-1}
            className="notch-lg w-full max-w-lg bg-surface p-8 text-center shadow-2xl outline-none"
          >
            <p className="mb-2 font-pixel text-[0.65rem] uppercase tracking-[0.28em] text-amber-deep">
              {section.interactiveMoment.type} Mini-Game
            </p>
            <h3 id="moment-stage-title" className="mb-3 font-story text-2xl font-semibold text-ink">
              {section.interactiveMoment.title}
            </h3>
            <p className="mb-6 font-read text-ink-dim">{section.interactiveMoment.instructions}</p>
            <div className="notch-sm mb-6 min-h-64 bg-paper-deep p-4">
              <MiniGameStage moment={section.interactiveMoment} onComplete={completeMoment} />
            </div>
            <button
              onClick={() => setMomentStageOpen(false)}
              className="font-pixel text-[0.65rem] tracking-wide text-ink-dim hover:text-amber-deep"
            >
              Step away for now
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
