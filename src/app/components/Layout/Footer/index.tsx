'use client'
import '@/app/utils/icons'
import Link from 'next/link'
import { Icon } from '@iconify/react'
import Logo from '../Header/Logo'
import { navLinks, student } from '@/app/data/portfolio'

const Footer = () => {
  return (
    <footer className='bg-secondary dark:bg-darklight'>
      <div className='container py-14'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12'>
          <div className='lg:col-span-5 flex flex-col gap-5'>
            <div className='w-fit'>
              <Logo />
            </div>
            <p className='normal-case max-w-sm'>
              A collection of my progress assessments, assignments and laboratory
              activities in {student.course}.
            </p>
          </div>
          <div className='lg:col-span-3'>
            <p className='text-xl font-semibold mb-6 text-darkblue dark:text-white'>Portfolio</p>
            <ul>
              {navLinks.map((item) => (
                <li key={item.href} className='mb-3'>
                  <Link
                    href={item.href}
                    className='text-darkblue/60 dark:text-white/60 hover:text-primary dark:hover:text-primary'>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className='lg:col-span-4 flex flex-col gap-6'>
            <div className='flex gap-2'>
              <Icon icon='tabler:user' width={22} height={22} className='text-primary shrink-0' />
              <p className='normal-case'>
                {student.name} · {student.section}
              </p>
            </div>
            <div className='flex gap-2'>
              <Icon icon='tabler:school' width={22} height={22} className='text-primary shrink-0' />
              <p className='normal-case'>
                {student.school} – {student.campus}
              </p>
            </div>
            <div className='flex gap-2'>
              <Icon icon='tabler:map-pin' width={22} height={22} className='text-primary shrink-0' />
              <p className='normal-case'>Zone-8, Bulan, Sorsogon</p>
            </div>
          </div>
        </div>
      </div>
      <div className='py-4 border-t border-darkblue/10 dark:border-white/10'>
        <p className='text-center text-sm normal-case'>
          © {new Date().getFullYear()} {student.name} · Template by{' '}
          <Link
            href='https://getnextjstemplates.com/'
            target='_blank'
            className='hover:text-primary'>
            GetNextJs Templates
          </Link>
          , distributed by{' '}
          <Link href='https://themewagon.com' target='_blank' className='hover:text-primary'>
            ThemeWagon
          </Link>
        </p>
      </div>
    </footer>
  )
}

export default Footer
