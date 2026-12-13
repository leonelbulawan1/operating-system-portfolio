'use client'
import { useEffect, useRef, useState } from 'react'

type Item = { number: number; short: string }

// Sticky switcher that highlights the lab currently on screen.
const LabNav = ({ items }: { items: Item[] }) => {
  const [active, setActive] = useState(items[0]?.number ?? 1)
  const listRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const sections = items
      .map((i) => document.getElementById(`lab-${i.number}`))
      .filter(Boolean) as HTMLElement[]
    const labObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (visible) setActive(Number(visible.target.id.replace('lab-', '')))
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    sections.forEach((s) => labObserver.observe(s))
    return () => labObserver.disconnect()
  }, [items])

  // Keep the active pill visible on narrow screens
  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-lab='${active}']`)
    el?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' })
  }, [active])

  const go = (n: number) => {
    document.getElementById(`lab-${n}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className='sticky top-[80px] z-40 bg-white/90 dark:bg-darkmode/90 backdrop-blur border-b border-darkblue/10 dark:border-white/10'>
      <div className='container'>
        <ul ref={listRef} className='flex gap-2 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'>
          {items.map((i) => {
            const on = active === i.number
            return (
              <li key={i.number} className='shrink-0'>
                <button
                  data-lab={i.number}
                  onClick={() => go(i.number)}
                  aria-current={on ? 'true' : undefined}
                  className={`flex items-center gap-2 rounded-full pl-1.5 pr-4 py-1.5 text-sm font-medium border duration-300 hover:cursor-pointer ${
                    on
                      ? 'bg-primary border-primary text-white'
                      : 'border-darkblue/15 dark:border-white/15 text-darkblue dark:text-white hover:border-primary hover:text-primary'
                  }`}>
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                      on ? 'bg-white text-primary' : 'bg-primary/10 text-primary'
                    }`}>
                    {i.number}
                  </span>
                  {i.short}
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

export default LabNav
