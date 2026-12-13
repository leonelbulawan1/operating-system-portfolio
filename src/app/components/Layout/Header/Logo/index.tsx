'use client'
import Link from 'next/link'
import { Icon } from '@iconify/react'

const Logo = () => {
  return (
    <Link href='/' className='flex items-center gap-2.5 shrink-0'>
      <span className='flex items-center justify-center w-11 h-11 rounded-lg bg-primary text-white'>
        <Icon icon='solar:cpu-bold' width={26} height={26} />
      </span>
      <span className='leading-tight'>
        <span className='block text-lg font-bold text-darkblue dark:text-white'>
          OS Portfolio
        </span>
        <span className='block text-xs font-medium text-lightgrey dark:text-white/60'>
          Leonel C. Bulawan
        </span>
      </span>
    </Link>
  )
}

export default Logo
