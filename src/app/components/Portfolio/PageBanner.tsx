import Image from 'next/image'
import { getImgPath } from '@/app/utils/paths'

const PageBanner = ({ title, desc }: { title: string; desc: string }) => {
  return (
    <section className='relative overflow-hidden bg-secondary dark:bg-darklight pt-32 pb-12 md:pt-36 md:pb-16'>
      <div className='container relative z-20 text-center'>
        <h1 className='mb-4'>{title}</h1>
        <p className='text-lg max-w-2xl mx-auto leading-8'>{desc}</p>
      </div>
      <div className='absolute top-24 -left-10 dark:opacity-10 hidden md:block'>
        <Image src={getImgPath('/images/banner/pattern1.svg')} alt='' width={141} height={141} />
      </div>
      <div className='absolute -bottom-6 -right-6 dark:opacity-10 hidden md:block'>
        <Image src={getImgPath('/images/banner/pattern2.svg')} alt='' width={141} height={141} />
      </div>
    </section>
  )
}

export default PageBanner
