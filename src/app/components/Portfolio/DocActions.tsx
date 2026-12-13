'use client'
import { useEffect, useState } from 'react'
import { Icon } from '@iconify/react'
import { getImgPath } from '@/app/utils/paths'

// "View" opens the PDF in an in-page viewer; "Download" saves the file.
const DocActions = ({ file, title }: { file: string; title: string }) => {
  const [open, setOpen] = useState(false)
  const url = getImgPath(file)
  const name = file.split('/').pop()

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <div className='grid grid-cols-2 sm:flex gap-3'>
        <button
          onClick={() => setOpen(true)}
          className='flex items-center justify-center gap-2 px-6 py-2.5 text-[15px] font-medium text-white border rounded-lg border-primary bg-primary hover:bg-transparent hover:text-primary hover:cursor-pointer duration-300'>
          <Icon icon='solar:document-text-linear' width={20} height={20} />
          View
        </button>
        <a
          href={url}
          download={name}
          className='flex items-center justify-center gap-2 px-6 py-2.5 text-[15px] font-medium text-primary border rounded-lg border-primary hover:bg-primary hover:text-white duration-300'>
          <Icon icon='solar:download-minimalistic-linear' width={20} height={20} />
          Download
        </a>
      </div>

      {open && (
        <div
          className='fixed inset-0 z-[60] bg-black/70 flex items-center justify-center p-3 sm:p-6'
          onClick={() => setOpen(false)}>
          <div
            className='bg-white dark:bg-darklight rounded-xl w-full max-w-5xl h-[90vh] flex flex-col overflow-hidden'
            onClick={(e) => e.stopPropagation()}
            role='dialog'
            aria-label={title}>
            <div className='flex items-center justify-between gap-4 px-5 py-3 border-b border-darkblue/10 dark:border-white/10'>
              <p className='font-medium text-darkblue dark:text-white normal-case truncate'>{title}</p>
              <div className='flex items-center gap-3 shrink-0'>
                <a
                  href={url}
                  target='_blank'
                  rel='noreferrer'
                  className='text-sm text-primary hover:underline'>
                  New tab
                </a>
                <button
                  onClick={() => setOpen(false)}
                  aria-label='Close'
                  className='text-darkblue dark:text-white hover:text-primary hover:cursor-pointer'>
                  <Icon icon='solar:close-circle-linear' width={28} height={28} />
                </button>
              </div>
            </div>
            <iframe src={url} title={title} className='w-full flex-1 bg-neutral-100' />
          </div>
        </div>
      )}
    </>
  )
}

export default DocActions
