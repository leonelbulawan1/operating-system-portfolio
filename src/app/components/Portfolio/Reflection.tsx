'use client'
import '@/app/utils/icons'
import { useState } from 'react'
import { Icon } from '@iconify/react'

// Shows "My Reflection". collapsible=true hides it behind a toggle (used on module cards).
const Reflection = ({ paragraphs, collapsible }: { paragraphs?: string[]; collapsible?: boolean }) => {
  const [open, setOpen] = useState(!collapsible)
  if (!paragraphs?.length) return null

  return (
    <div className='rounded-lg bg-primary/5 dark:bg-white/5 border border-primary/15 dark:border-white/10'>
      {collapsible ? (
        <button
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className='w-full flex items-center justify-between gap-3 px-4 py-3 text-left hover:cursor-pointer'>
          <span className='flex items-center gap-2 font-medium text-darkblue dark:text-white'>
            <Icon icon='solar:pen-new-square-linear' width={20} height={20} className='text-primary' />
            Reflection
          </span>
          <Icon
            icon='solar:alt-arrow-down-linear'
            width={20}
            height={20}
            className={`text-primary duration-300 ${open ? 'rotate-180' : ''}`}
          />
        </button>
      ) : (
        <p className='flex items-center gap-2 px-5 pt-4 font-medium text-darkblue dark:text-white'>
          <Icon icon='solar:pen-new-square-linear' width={20} height={20} className='text-primary' />
          Reflection
        </p>
      )}
      {open && (
        <div className={`flex flex-col gap-3 ${collapsible ? 'px-4 pb-4' : 'px-5 pb-5 pt-2'}`}>
          {paragraphs.map((t, i) => (
            <p key={i} className='text-[15px] leading-7 md:text-justify text-darkblue/80 dark:text-white/80'>
              {t}
            </p>
          ))}
        </div>
      )}
    </div>
  )
}

export default Reflection
