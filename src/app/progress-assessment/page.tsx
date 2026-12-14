'use client'
import '@/app/utils/icons'
import Link from 'next/link'
import { Icon } from '@iconify/react'
import PageBanner from '../components/Portfolio/PageBanner'
import { modules } from '../data/portfolio'

export default function ProgressAssessmentPage() {
  return (
    <main>
      <PageBanner
        title='Progress Assessment'
        desc='Written assessments for Modules 1 to 7, covering operating system fundamentals, server administration, network services and virtualization. Each module is accompanied by a reflection.'
      />
      <section>
        <div className='container'>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6'>
            {modules.map((m) => (
              <Link
                key={m.number}
                href={`/progress-assessment/module-${m.number}/`}
                className='group p-6 rounded-xl bg-white dark:bg-lightdarkblue border border-darkblue/10 dark:border-white/10 hover:border-primary hover:-translate-y-0.5 duration-300 flex flex-col gap-4'>
                <div className='flex items-center justify-between'>
                  <span className='w-12 h-12 rounded-xl bg-primary/10 text-primary flex flex-col items-center justify-center leading-none group-hover:bg-primary group-hover:text-white duration-300'>
                    <span className='text-[9px] uppercase'>Module</span>
                    <span className='text-lg font-bold'>{m.number}</span>
                  </span>
                  <Icon
                    icon='solar:arrow-right-up-linear'
                    width={22}
                    height={22}
                    className='text-lightgrey group-hover:text-primary duration-300'
                  />
                </div>
                <div>
                  <h5 className='mb-1 group-hover:text-primary duration-300'>{m.title}</h5>
                  {m.topic && <p className='text-sm'>{m.topic}</p>}
                </div>
                <p className='mt-auto pt-3 border-t border-darkblue/10 dark:border-white/10 text-sm flex items-center gap-1.5'>
                  <Icon icon='solar:pen-new-square-linear' width={16} height={16} className='text-primary' />
                  Reflection
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
