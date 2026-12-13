'use client'
import '@/app/utils/icons'
import { Icon } from '@iconify/react'
import { socials } from '@/app/data/portfolio'

const Footer = () => {
  const links = socials.filter((s) => s.href)

  return (
    <footer className='border-t border-darkblue/10 dark:border-white/10'>
      <div className='container py-6 flex items-center justify-between gap-4'>
        <p className='text-sm whitespace-nowrap'>Built by Leonel Bulawan</p>
        {links.length > 0 && (
          <ul className='flex items-center gap-2 sm:gap-3'>
            {links.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label={s.label}
                  title={s.label}
                  className='flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-darkblue/5 dark:bg-white/10 text-darkblue dark:text-white hover:bg-primary hover:text-white dark:hover:bg-primary duration-300'>
                  <Icon icon={s.icon} width={20} height={20} />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </footer>
  )
}

export default Footer
