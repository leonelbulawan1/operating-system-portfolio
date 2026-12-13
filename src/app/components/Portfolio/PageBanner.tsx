import Image from 'next/image'
import Link from 'next/link'
import { getImgPath } from '@/app/utils/paths'

const PageBanner = ({ title, desc }: { title: string; desc: string }) => {
  return (
    <section className='relative overflow-hidden bg-secondary dark:bg-darklight pt-36 pb-16'>
      <div className='container relative z-20 text-center'>
        <p className='text-sm font-medium normal-case mb-3'>
          <Link href='/' className='hover:text-primary'>
            Home
          </Link>{' '}
          / <span className='text-primary'>{title}</span>
        </p>
        <h1 className='mb-4'>{title}</h1>
        <p className='text-lg normal-case max-w-2xl mx-auto'>{desc}</p>
      </div>
      <div className='absolute top-24 -left-10 dark:opacity-10'>
        <Image src={getImgPath('/images/banner/pattern1.svg')} alt='' width={141} height={141} />
      </div>
      <div className='absolute -bottom-6 -right-6 dark:opacity-10'>
        <Image src={getImgPath('/images/banner/pattern2.svg')} alt='' width={141} height={141} />
      </div>
    </section>
  )
}

export default PageBanner
