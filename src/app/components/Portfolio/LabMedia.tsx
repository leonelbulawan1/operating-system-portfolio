'use client'
import '@/app/utils/icons'
import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { Icon } from '@iconify/react'
import { getImgPath } from '@/app/utils/paths'

type Media =
  | { kind: 'video'; src: string; poster: string; caption: string }
  | { kind: 'image'; src: string; caption: string }

// Main stage + thumbnails; images open in a full-screen viewer.
const LabMedia = ({ items, title }: { items: Media[]; title: string }) => {
  const [current, setCurrent] = useState(0)
  const [viewer, setViewer] = useState<number | null>(null)
  const images = items.map((m, i) => ({ ...m, i })).filter((m) => m.kind === 'image')
  const item = items[current]

  const step = useCallback(
    (dir: number) => {
      if (viewer === null) return
      const pos = images.findIndex((m) => m.i === viewer)
      const next = images[(pos + dir + images.length) % images.length]
      setViewer(next.i)
    },
    [viewer, images]
  )

  useEffect(() => {
    if (viewer === null) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setViewer(null)
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [viewer, step])

  return (
    <div className='flex flex-col gap-3'>
      {/* Stage */}
      <div className='relative rounded-xl overflow-hidden bg-darkmode aspect-video'>
        {item.kind === 'video' ? (
          <video
            key={item.src}
            controls
            preload='metadata'
            poster={getImgPath(item.poster)}
            className='w-full h-full object-contain bg-black'>
            <source src={getImgPath(item.src)} type='video/mp4' />
          </video>
        ) : (
          <button
            onClick={() => setViewer(current)}
            className='group block w-full h-full hover:cursor-zoom-in'
            aria-label={`Enlarge: ${item.caption}`}>
            <Image
              src={getImgPath(item.src)}
              alt={item.caption}
              width={1280}
              height={720}
              className='w-full h-full object-cover'
            />
            <span className='absolute right-3 top-3 flex items-center gap-1.5 rounded-lg bg-darkmode/70 text-white text-xs px-2.5 py-1.5 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 duration-300'>
              <Icon icon='solar:maximize-square-minimalistic-linear' width={16} height={16} />
              Enlarge
            </span>
          </button>
        )}
      </div>
      <p className='text-sm text-lightgrey dark:text-white/60 min-h-5'>{item.caption}</p>

      {/* Thumbnails */}
      <div className='grid grid-cols-3 gap-3'>
        {items.map((m, i) => (
          <button
            key={m.src}
            onClick={() => setCurrent(i)}
            aria-label={`Show ${m.caption}`}
            aria-pressed={current === i}
            className={`relative rounded-lg overflow-hidden aspect-video ring-2 ring-offset-2 ring-offset-white dark:ring-offset-darkmode duration-300 hover:cursor-pointer ${
              current === i ? 'ring-primary' : 'ring-transparent opacity-70 hover:opacity-100'
            }`}>
            <Image
              src={getImgPath(m.kind === 'video' ? m.poster : m.src)}
              alt=''
              width={320}
              height={180}
              className='w-full h-full object-cover'
            />
            {m.kind === 'video' && (
              <span className='absolute inset-0 flex items-center justify-center bg-darkmode/40 text-white'>
                <Icon icon='solar:play-circle-bold' width={30} height={30} />
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Full-screen viewer */}
      {viewer !== null && items[viewer].kind === 'image' && createPortal(
        <div
          className='fixed inset-0 z-[1000] bg-[#050b1a]/95 backdrop-blur-sm flex flex-col'
          role='dialog'
          aria-label={title}
          onClick={() => setViewer(null)}>
          <div className='flex items-center justify-between gap-4 px-4 sm:px-6 py-4 text-white'>
            <p className='text-sm text-white/80 truncate'>{items[viewer].caption}</p>
            <button
              onClick={() => setViewer(null)}
              aria-label='Close'
              className='shrink-0 hover:text-primary hover:cursor-pointer'>
              <Icon icon='solar:close-circle-linear' width={30} height={30} />
            </button>
          </div>
          <div className='relative flex-1 flex items-center justify-center px-4 pb-24 sm:pb-6 sm:px-20 min-h-0'>
            <Image
              src={getImgPath(items[viewer].src)}
              alt={items[viewer].caption}
              width={1280}
              height={960}
              className='max-w-full max-h-full w-auto h-auto object-contain rounded-lg'
              onClick={(e) => e.stopPropagation()}
            />
            {images.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    step(-1)
                  }}
                  aria-label='Previous image'
                  className='absolute bottom-6 sm:bottom-auto left-[calc(50%-56px)] sm:left-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center hover:cursor-pointer'>
                  <Icon icon='solar:alt-arrow-left-linear' width={24} height={24} />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    step(1)
                  }}
                  aria-label='Next image'
                  className='absolute bottom-6 sm:bottom-auto right-[calc(50%-56px)] sm:right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center hover:cursor-pointer'>
                  <Icon icon='solar:alt-arrow-right-linear' width={24} height={24} />
                </button>
              </>
            )}
          </div>
        </div>,
        document.body
      )}
    </div>
  )
}

export type { Media }
export default LabMedia
