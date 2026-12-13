'use client'
import '@/app/utils/icons'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Icon } from '@iconify/react'
import type { NavItem } from '@/app/data/portfolio'

const normalize = (p: string) => (p.endsWith('/') ? p : p + '/')

const HeaderLink: React.FC<{ item: NavItem; mobile?: boolean; onClick?: () => void }> = ({
  item,
  mobile,
  onClick,
}) => {
  const path = usePathname() || '/'
  const active =
    item.href === '/' ? normalize(path) === '/' : normalize(path).startsWith(item.href)
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLLIElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Close the desktop dropdown on outside click or Escape
  useEffect(() => {
    if (!open || mobile) return
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open, mobile])

  /* ---------- Mobile ---------- */
  if (mobile) {
    const base = `flex-1 py-3 px-2 rounded-lg text-base font-medium ${
      active ? 'text-primary' : 'text-darkblue dark:text-white hover:text-primary'
    }`
    if (!item.submenu) {
      return (
        <Link
          href={item.href}
          onClick={onClick}
          className={`w-full ${base} ${active ? 'bg-primary/10' : ''}`}>
          {item.label}
        </Link>
      )
    }
    return (
      <div className='w-full'>
        <button
          type='button'
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className={`w-full flex items-center justify-between rounded-lg hover:cursor-pointer ${active ? 'bg-primary/10' : ''}`}>
          <span className={`${base} text-left`}>{item.label}</span>
          <Icon
            icon='solar:alt-arrow-down-linear'
            width={20}
            height={20}
            className={`mr-3 duration-300 ${open ? 'rotate-180 text-primary' : 'text-darkblue dark:text-white'}`}
          />
        </button>
        {open && (
          <ul className='mt-1 mb-2 ml-2 pl-3 border-l-2 border-primary/20 flex flex-col'>
            {item.submenu.map((s) => (
              <li key={s.href}>
                <Link
                  href={s.href}
                  onClick={onClick}
                  className='block py-2 px-2 rounded-md hover:bg-primary/5 group'>
                  <span className='block text-sm font-medium text-darkblue dark:text-white group-hover:text-primary'>
                    {s.label}
                  </span>
                  <span className='block text-xs text-lightgrey dark:text-white/60'>{s.desc}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={item.href}
                onClick={onClick}
                className='flex items-center gap-1 py-2 px-2 text-sm font-medium text-primary'>
                View all
                <Icon icon='solar:arrow-right-linear' width={16} height={16} />
              </Link>
            </li>
          </ul>
        )}
      </div>
    )
  }

  /* ---------- Desktop ---------- */
  const linkClass = `relative text-base font-medium py-2 duration-300 ${
    active
      ? 'text-primary after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:w-full after:bg-primary after:rounded-full'
      : 'text-darkblue dark:text-white hover:text-primary dark:hover:text-primary'
  }`

  if (!item.submenu) {
    return (
      <li>
        <Link href={item.href} className={linkClass}>
          {item.label}
        </Link>
      </li>
    )
  }

  return (
    <li
      ref={ref}
      className='relative flex items-center'
      onMouseEnter={() => {
        if (closeTimer.current) clearTimeout(closeTimer.current)
        setOpen(true)
      }}
      onMouseLeave={() => {
        closeTimer.current = setTimeout(() => setOpen(false), 150)
      }}>
      <button
        type='button'
        aria-expanded={open}
        aria-haspopup='true'
        onClick={() => setOpen(true)}
        onFocus={() => setOpen(true)}
        className={`${linkClass} flex items-center gap-1 hover:cursor-default`}>
        {item.label}
        <Icon
          icon='solar:alt-arrow-down-linear'
          width={18}
          height={18}
          className={`duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className='absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50'>
          <ul className='w-96 p-2 rounded-xl bg-white dark:bg-lightdarkblue shadow-[0_16px_48px_rgba(8,23,56,0.16)] border border-darkblue/10 dark:border-white/10'>
            {item.submenu.map((s) => {
              const n = s.label.replace(/\D/g, '')
              return (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    onClick={() => setOpen(false)}
                    className='flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-primary/5 dark:hover:bg-white/5 group'>
                    <span className='shrink-0 w-8 h-8 rounded-lg bg-primary/10 text-primary text-sm font-semibold flex items-center justify-center group-hover:bg-primary group-hover:text-white duration-300'>
                      {n}
                    </span>
                    <span className='min-w-0'>
                      <span className='block text-sm font-medium text-darkblue dark:text-white group-hover:text-primary'>
                        {s.label}
                      </span>
                      <span className='block text-xs text-lightgrey dark:text-white/60 truncate'>
                        {s.desc}
                      </span>
                    </span>
                  </Link>
                </li>
              )
            })}
            <li className='mt-1 pt-1 border-t border-darkblue/10 dark:border-white/10'>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className='flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-primary hover:bg-primary/5 dark:hover:bg-white/5'>
                View all
                <Icon icon='solar:arrow-right-linear' width={16} height={16} />
              </Link>
            </li>
          </ul>
        </div>
      )}
    </li>
  )
}

export default HeaderLink
