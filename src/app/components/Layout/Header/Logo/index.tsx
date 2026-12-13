'use client'
import Link from 'next/link'
import Image from 'next/image'
import { getImgPath } from '@/app/utils/paths'

const Logo = () => {
  return (
    <Link href='/' className='flex items-center gap-3 min-w-0' aria-label='Leonel Bulawan, home'>
      <span className='shrink-0 flex items-center justify-center w-11 h-11 rounded-lg dark:bg-white'>
        <Image
          src={getImgPath('/images/logo/lb-logo.png')}
          alt='LB logo'
          width={256}
          height={215}
          priority
          className='w-10 h-auto dark:w-8'
        />
      </span>
      <span className='leading-tight'>
        <span className='block text-lg font-bold text-darkblue dark:text-white'>Leonel Bulawan</span>
        <span className='block text-xs font-medium text-lightgrey dark:text-white/60'>
          Operating Systems Portfolio
        </span>
      </span>
    </Link>
  )
}

export default Logo
