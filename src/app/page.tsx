'use client'
import '@/app/utils/icons'
import Image from 'next/image'
import Link from 'next/link'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { Icon } from '@iconify/react'
import { getImgPath } from './utils/paths'
import { heroSlides, student, modules, assignments, labs, finalProject } from './data/portfolio'
import DocActions from './components/Portfolio/DocActions'
import SectionCards from './components/Portfolio/SectionCards'

const stats = [
  { icon: 'solar:clipboard-check-bold-duotone', value: modules.length, label: 'Progress assessments' },
  { icon: 'solar:notebook-bold-duotone', value: assignments.length, label: 'Assignment' },
  { icon: 'solar:monitor-smartphone-bold-duotone', value: labs.length, label: 'Laboratory activities' },
  { icon: 'solar:videocamera-record-bold-duotone', value: labs.filter((l) => l.video).length, label: 'Video documentation' },
]

export default function Home() {
  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    speed: 500,
    cssEase: 'linear',
  }

  return (
    <main>
      {/* Hero */}
      <section>
        <div className='overflow-hidden'>
          <div className='container relative z-20 pt-28'>
            <div className='relative z-20 grid lg:grid-cols-12 grid-cols-1 items-center lg:justify-items-normal justify-items-center gap-16 pb-10'>
              <div className='lg:col-span-6 col-span-1'>
                <div className='flex flex-col lg:items-start items-center gap-8'>
                  <span className='px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium'>
                    {student.course} · {student.section}
                  </span>
                  <h1 className='lg:text-start text-center'>Operating Systems Portfolio</h1>
                  <p className='text-xl lg:text-start text-center max-w-xl'>
                    Progress assessments, assignments and hands-on laboratory work by{' '}
                    <span className='font-semibold text-darkblue dark:text-white'>{student.name}</span>,{' '}
                    {student.school} – {student.campus}.
                  </p>
                  <div className='flex flex-wrap justify-center item-center gap-4'>
                    <Link
                      href='/progress-assessment/'
                      className='px-8 py-3 font-medium text-white border rounded-lg border-primary bg-primary hover:bg-transparent hover:text-primary duration-300'>
                      Progress Assessment
                    </Link>
                    <Link
                      href='/laboratory-activities/'
                      className='px-8 py-3 font-medium text-primary border rounded-lg border-primary bg-transparent hover:bg-primary hover:text-white duration-300'>
                      Laboratory Activities
                    </Link>
                  </div>
                </div>
              </div>
              <div className='lg:col-span-6 col-span-1 lg:w-full sm:w-[85%] w-full'>
                <Slider {...settings}>
                  {heroSlides.map((s) => (
                    <div key={s.src} className='relative'>
                      <Image
                        src={getImgPath(s.src)}
                        alt={s.caption}
                        width={640}
                        height={400}
                        className='rounded-xl w-full aspect-[16/10] object-cover'
                      />
                      <span className='absolute left-3 bottom-3 px-3 py-1 rounded-md bg-darkmode/80 text-white text-sm'>
                        {s.caption}
                      </span>
                    </div>
                  ))}
                </Slider>
              </div>
            </div>
            <div className='absolute top-16 -left-10 dark:opacity-10'>
              <Image src={getImgPath('/images/banner/pattern1.svg')} alt='' width={141} height={141} />
            </div>
            <div className='absolute bottom-0 left-[48%] dark:opacity-10 z-10'>
              <Image src={getImgPath('/images/banner/pattern2.svg')} alt='' width={141} height={141} />
            </div>
          </div>
        </div>
      </section>

      {/* Records / stats */}
      <section className='bg-secondary dark:bg-darklight'>
        <div className='container'>
          <div className='grid grid-cols-2 lg:grid-cols-4 gap-6'>
            {stats.map((s) => (
              <div key={s.label} className='p-6 rounded-xl bg-white dark:bg-lightdarkblue flex flex-col gap-3'>
                <Icon icon={s.icon} width={36} height={36} className='text-primary' />
                <p className='text-4xl font-bold text-darkblue dark:text-white'>{s.value}</p>
                <p>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionCards />

      {/* Final project */}
      <section id='final-project' className='scroll-mt-16'>
        <div className='container'>
          <div className='rounded-2xl bg-darkmode dark:bg-lightdarkblue overflow-hidden grid md:grid-cols-12 items-center'>
            <div className='md:col-span-4 p-8 md:p-10 flex justify-center'>
              <Image
                src={getImgPath(finalProject.cover)}
                alt='Final project cover'
                width={300}
                height={424}
                className='rounded-lg shadow-2xl w-56 md:w-full max-w-[280px] -rotate-2'
              />
            </div>
            <div className='md:col-span-8 p-8 md:p-12 md:pl-4 flex flex-col gap-5'>
              <span className='w-fit px-4 py-1.5 rounded-full bg-primary text-white text-sm font-medium'>
                Final project
              </span>
              <h2 className='text-3xl md:text-4xl !text-white'>{finalProject.title}</h2>
              <p className='text-lg !text-white/75'>{finalProject.desc}</p>
              <p className='text-sm !text-white/60'>
                The reflections are also shown under each module and laboratory activity on this site.
              </p>
              <DocActions file={finalProject.file} title={finalProject.title} />
            </div>
          </div>
        </div>
      </section>

      {/* Featured lab */}
      <section className='bg-secondary dark:bg-darklight'>
        <div className='container'>
          <div className='grid lg:grid-cols-2 gap-12 items-center'>
            <Image
              src={getImgPath(labs[1].cover)}
              alt={labs[1].title}
              width={640}
              height={400}
              className='rounded-xl w-full aspect-[16/10] object-cover'
            />
            <div className='flex flex-col gap-6'>
              <span className='text-primary font-medium'>Featured laboratory activity</span>
              <h2 className='text-4xl'>{labs[1].title}</h2>
              <p className='text-lg'>{labs[1].summary}</p>
              <ul className='flex flex-col gap-3'>
                {labs[1].objectives.map((o) => (
                  <li key={o} className='flex gap-3 items-start'>
                    <Image src={getImgPath('/images/banner/greentick.svg')} alt='' width={22} height={22} className='mt-0.5' />
                    <p className='text-darkblue dark:text-white/90'>{o}</p>
                  </li>
                ))}
              </ul>
              <Link
                href='/laboratory-activities/#lab-2'
                className='w-fit px-8 py-3 font-medium text-white border rounded-lg border-primary bg-primary hover:bg-transparent hover:text-primary duration-300'>
                Watch the video
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
