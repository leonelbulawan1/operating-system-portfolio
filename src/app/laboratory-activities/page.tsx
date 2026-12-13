'use client'
import '@/app/utils/icons'
import Image from 'next/image'
import Link from 'next/link'
import { Icon } from '@iconify/react'
import PageBanner from '../components/Portfolio/PageBanner'
import { labs } from '../data/portfolio'
import { getImgPath } from '../utils/paths'

export default function LaboratoryActivitiesPage() {
  return (
    <main>
      <PageBanner
        title='Laboratory Activities'
        desc='Hands-on work completed in the computer laboratory, documented with photos, a screen recording and my reflections.'
      />
      <section>
        <div className='container'>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6'>
            {labs.map((lab) => {
              const group = lab.members.length > 1
              return (
                <Link
                  key={lab.number}
                  href={`/laboratory-activities/lab-${lab.number}/`}
                  className='group rounded-xl overflow-hidden bg-white dark:bg-lightdarkblue border border-darkblue/10 dark:border-white/10 hover:border-primary hover:-translate-y-0.5 duration-300 flex flex-col'>
                  <div className='relative aspect-video overflow-hidden'>
                    <Image
                      src={getImgPath(lab.photos[0].src)}
                      alt={lab.title}
                      width={640}
                      height={360}
                      className='w-full h-full object-cover group-hover:scale-105 duration-500'
                    />
                    <span className='absolute left-3 top-3 px-3 py-1 rounded-full bg-primary text-white text-xs font-semibold'>
                      Laboratory Activity {lab.number}
                    </span>
                    {lab.video && (
                      <span className='absolute right-3 top-3 w-8 h-8 rounded-full bg-darkmode/70 text-white flex items-center justify-center'>
                        <Icon icon='solar:play-circle-bold' width={20} height={20} />
                      </span>
                    )}
                  </div>
                  <div className='p-6 flex flex-col gap-3 flex-1'>
                    <h5 className='group-hover:text-primary duration-300'>{lab.title}</h5>
                    <p className='text-[15px] leading-7'>{lab.summary}</p>
                    <div className='mt-auto pt-4 border-t border-darkblue/10 dark:border-white/10 flex items-center justify-between text-sm'>
                      <span className='flex items-center gap-1.5'>
                        <Icon
                          icon={group ? 'solar:users-group-rounded-linear' : 'solar:user-linear'}
                          width={16}
                          height={16}
                          className='text-primary'
                        />
                        {group ? `Group of ${lab.members.length}` : 'Individual'}
                      </span>
                      <span className='flex items-center gap-1 font-medium text-primary'>
                        View activity
                        <Icon icon='solar:arrow-right-linear' width={16} height={16} className='group-hover:translate-x-1 duration-300' />
                      </span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  )
}
