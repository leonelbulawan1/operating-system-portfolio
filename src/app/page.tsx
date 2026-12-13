'use client'
import '@/app/utils/icons'
import Image from 'next/image'
import Link from 'next/link'
import { Icon } from '@iconify/react'
import { getImgPath } from './utils/paths'
import { student, modules, assignments, labs } from './data/portfolio'
import SectionCards from './components/Portfolio/SectionCards'

const stats = [
  { icon: 'solar:clipboard-check-bold-duotone', value: modules.length, label: 'Progress assessments' },
  { icon: 'solar:notebook-bold-duotone', value: assignments.length, label: 'Assignment' },
  { icon: 'solar:monitor-smartphone-bold-duotone', value: labs.length, label: 'Laboratory activities' },
  { icon: 'solar:videocamera-record-bold-duotone', value: labs.filter((l) => l.video).length, label: 'Video documentation' },
]

export default function Home() {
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
              <div className='lg:col-span-6 col-span-1 w-full flex justify-center lg:justify-end'>
                <div className='relative w-full max-w-[400px]'>
                  <div className='relative overflow-hidden rounded-3xl bg-gradient-to-b from-primary to-[#1a4fc2] aspect-[10/13]'>
                    <div className='absolute -top-16 -right-16 w-56 h-56 rounded-full bg-white/10' />
                    <div className='absolute top-24 -left-12 w-32 h-32 rounded-full bg-white/10' />
                    <Image
                      src={getImgPath('/images/portfolio/leonel-portrait.webp')}
                      alt={`Portrait of ${student.name}`}
                      width={770}
                      height={1200}
                      priority
                      className='absolute inset-x-0 top-8 w-full h-auto'
                    />
                  </div>
                  <div className='absolute -left-4 sm:-left-10 -bottom-5 flex items-center gap-3 rounded-xl bg-white dark:bg-lightdarkblue px-4 py-3 shadow-xl'>
                    <span className='w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center'>
                      <Icon icon='solar:square-academic-cap-bold' width={24} height={24} />
                    </span>
                    <span className='leading-tight'>
                      <span className='block text-sm font-semibold text-darkblue dark:text-white'>{student.name}</span>
                      <span className='block text-xs text-lightgrey dark:text-white/60'>{student.section} · Computer Science</span>
                    </span>
                  </div>
                  <div className='absolute -right-3 sm:-right-6 top-10 flex items-center gap-2 rounded-xl bg-white dark:bg-lightdarkblue px-3 py-2 shadow-xl'>
                    <Icon icon='solar:cpu-bold' width={20} height={20} className='text-primary' />
                    <span className='text-xs font-semibold text-darkblue dark:text-white'>CS 412 · Operating Systems</span>
                  </div>
                </div>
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
