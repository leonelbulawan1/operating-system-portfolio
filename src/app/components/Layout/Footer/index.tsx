'use client'
import '@/app/utils/icons'
import Link from 'next/link'
import Logo from '../Header/Logo'
import { navLinks, student } from '@/app/data/portfolio'

const Footer = () => {
  return (
    <footer className='border-t border-darkblue/10 dark:border-white/10'>
      <div className='container py-10 md:py-12 flex flex-col md:flex-row md:items-center justify-between gap-8'>
        <div className='flex flex-col gap-3'>
          <Logo />
          <p className='text-sm'>
            {student.course} · {student.school} – {student.campus}
          </p>
        </div>
        <nav>
          <ul className='flex flex-wrap gap-x-6 gap-y-3'>
            {navLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className='text-[15px] text-darkblue/70 dark:text-white/70 hover:text-primary dark:hover:text-primary'>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className='container pb-8'>
        <p className='text-xs text-center md:text-start'>
          © {new Date().getFullYear()} {student.name}. Built on the Pixelize template by GetNextJs
          Templates.
        </p>
      </div>
    </footer>
  )
}

export default Footer
