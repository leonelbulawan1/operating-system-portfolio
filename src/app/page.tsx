'use client'
import '@/app/utils/icons'
import Image from 'next/image'
import Link from 'next/link'
import { Icon } from '@iconify/react'
import { getImgPath } from './utils/paths'
import { student, modules, assignments, labs, focusAreas } from './data/portfolio'

const sections = [
  {
    href: '/progress-assessment/',
    icon: 'solar:clipboard-check-bold-duotone',
    count: modules.length,
    unit: 'modules',
    title: 'Progress Assessment',
    desc: 'Written responses on OS fundamentals, servers, network services and virtualization, each paired with a reflection.',
  },
  {
    href: '/assignments/',
    icon: 'solar:notebook-bold-duotone',
    count: assignments.length,
    unit: 'essay',
    title: 'Assignments',
    desc: 'A pre-test essay on how the operating system manages processes, hardware and competing requests.',
  },
  {
    href: '/laboratory-activities/',
    icon: 'solar:monitor-smartphone-bold-duotone',
    count: labs.length,
    unit: 'activities',
    title: 'Laboratory Activities',
    desc: 'Hands-on work in BIOS configuration, bootable media creation and multi-OS installation in VirtualBox.',
  },
]

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className='relative overflow-hidden pt-28 md:pt-32'>
        <div className='container relative z-20'>
          <div className='grid lg:grid-cols-12 items-center gap-12 lg:gap-16'>
            <div className='lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-start gap-6'>
              <span className='px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium'>
                {student.section} · {student.school}
              </span>
              <h1 className='max-w-xl'>Understanding the system beneath every program.</h1>
              <p className='text-lg max-w-xl leading-8'>
                I&apos;m <span className='font-semibold text-darkblue dark:text-white'>{student.name}</span>, a
                fourth-year Computer Science student. This portfolio documents my work in{' '}
                {student.course}, from how an operating system manages hardware to configuring
                firmware, preparing installation media and running virtual machines.
              </p>
              <div className='flex flex-wrap justify-center gap-4 pt-2'>
                <Link
                  href='#overview'
                  className='px-7 py-3 font-medium text-white border rounded-lg border-primary bg-primary hover:bg-transparent hover:text-primary duration-300'>
                  Explore my work
                </Link>
                <Link
                  href='/laboratory-activities/'
                  className='px-7 py-3 font-medium text-primary border rounded-lg border-primary hover:bg-primary hover:text-white duration-300'>
                  Laboratory Activities
                </Link>
              </div>
            </div>

            <div className='lg:col-span-5 order-first lg:order-none flex justify-center lg:justify-end'>
              <div className='relative w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[390px]'>
                <div className='relative overflow-hidden rounded-3xl bg-gradient-to-b from-primary to-brand aspect-[10/12]'>
                  <div className='absolute -top-16 -right-16 w-56 h-56 rounded-full bg-white/10' />
                  <div className='absolute top-24 -left-12 w-32 h-32 rounded-full bg-brandlight/25' />
                  <Image
                    src={getImgPath('/images/portfolio/leonel-portrait.webp')}
                    alt={`Portrait of ${student.name}`}
                    width={770}
                    height={1200}
                    priority
                    className='absolute inset-x-0 top-6 w-full h-auto'
                  />
                </div>
                <div className='absolute left-1/2 -translate-x-1/2 -bottom-5 flex items-center gap-2.5 whitespace-nowrap rounded-xl bg-white dark:bg-lightdarkblue px-4 py-2.5 shadow-xl'>
                  <Icon icon='solar:square-academic-cap-bold' width={22} height={22} className='text-primary' />
                  <span className='text-sm font-semibold text-darkblue dark:text-white'>
                    {student.course}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className='absolute top-24 -left-10 dark:opacity-10 hidden md:block'>
          <Image src={getImgPath('/images/banner/pattern1.svg')} alt='' width={141} height={141} />
        </div>
      </section>

      {/* Overview */}
      <section id='overview' className='scroll-mt-20 bg-secondary dark:bg-darklight'>
        <div className='container'>
          <div className='max-w-2xl mx-auto text-center mb-10 md:mb-12'>
            <h2 className='mb-3'>Portfolio overview</h2>
            <p className='text-lg'>Coursework completed for {student.course}, organized by type.</p>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6'>
            {sections.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className='group p-6 md:p-7 rounded-xl bg-white dark:bg-lightdarkblue border border-transparent hover:border-primary duration-300 flex flex-col gap-4'>
                <div className='flex items-center justify-between'>
                  <span className='w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white duration-300'>
                    <Icon icon={c.icon} width={26} height={26} />
                  </span>
                  <Icon
                    icon='solar:arrow-right-up-linear'
                    width={22}
                    height={22}
                    className='text-lightgrey group-hover:text-primary duration-300'
                  />
                </div>
                <p className='flex items-baseline gap-2'>
                  <span className='text-4xl font-bold text-darkblue dark:text-white'>{c.count}</span>
                  <span>{c.unit}</span>
                </p>
                <h5>{c.title}</h5>
                <p className='text-[15px] leading-7'>{c.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Focus areas */}
      <section>
        <div className='container'>
          <div className='max-w-2xl mx-auto text-center mb-10 md:mb-12'>
            <h2 className='mb-3'>Areas of study</h2>
            <p className='text-lg'>The topics this course covered, in lessons and in the lab.</p>
          </div>
          <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-5'>
            {focusAreas.map((f, i) => (
              <div
                key={f.title}
                className={`p-5 rounded-xl border border-darkblue/10 dark:border-white/10 flex flex-col gap-3 ${
                  i === focusAreas.length - 1 ? 'col-span-2 md:col-span-1' : ''
                }`}>
                <Icon icon={f.icon} width={30} height={30} className='text-primary' />
                <h6 className='text-base'>{f.title}</h6>
                <p className='text-sm leading-6'>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
