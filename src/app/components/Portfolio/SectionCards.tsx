'use client'
import Link from 'next/link'
import { Icon } from '@iconify/react'
import { modules, assignments, labs } from '@/app/data/portfolio'

const cards = [
  {
    icon: 'solar:clipboard-check-bold-duotone',
    title: 'Progress Assessment',
    desc: `${modules.length} module assessments — from the evolution of operating systems to virtualization.`,
    href: '/progress-assessment/',
  },
  {
    icon: 'solar:notebook-bold-duotone',
    title: 'Assignments',
    desc: `${assignments.length} pre-test essay on how the operating system manages hardware and programs.`,
    href: '/assignments/',
  },
  {
    icon: 'solar:monitor-smartphone-bold-duotone',
    title: 'Laboratory Activities',
    desc: `${labs.length} hands-on activities: BIOS, bootable USB with Rufus, and VirtualBox installations.`,
    href: '/laboratory-activities/',
  },
]

const SectionCards = () => (
  <section id='sections'>
    <div className='container'>
      <h2 className='text-center mb-4'>What&apos;s Inside</h2>
      <p className='text-xl text-center normal-case md:max-w-45 mx-auto mb-12'>
        My coursework in Operating Systems, organized into three sections.
      </p>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-7'>
        {cards.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className='group p-8 rounded-xl bg-white dark:bg-lightdarkblue shadow-[0_8px_40px_rgba(47,115,242,0.08)] border border-transparent hover:border-primary duration-300 flex flex-col gap-5'>
            <span className='w-16 h-16 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white duration-300'>
              <Icon icon={c.icon} width={34} height={34} />
            </span>
            <h4>{c.title}</h4>
            <p className='normal-case'>{c.desc}</p>
            <span className='mt-auto flex items-center gap-1 text-primary font-medium'>
              Open section
              <Icon icon='solar:arrow-right-linear' width={20} height={20} className='group-hover:translate-x-1 duration-300' />
            </span>
          </Link>
        ))}
      </div>
    </div>
  </section>
)

export default SectionCards
