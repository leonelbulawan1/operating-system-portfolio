'use client'
import Link from 'next/link'
import Image from 'next/image'
import { getImgPath } from '@/app/utils/paths'

const Logo = () => {
  return (
    <Link href='/' className='flex items-center shrink-0' aria-label='Leonel Bulawan, home'>
      <span className='shrink-0 flex items-center justify-center w-12 h-12 rounded-lg dark:bg-white'>
        <Image
          src={getImgPath('/images/logo/lb-logo.png')}
          alt='LB logo'
          width={256}
          height={215}
          priority
          className='w-11 h-auto dark:w-9'
        />
      </span>
    </Link>
  )
}

export default Logo
