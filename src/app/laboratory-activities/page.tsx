'use client'
import '@/app/utils/icons'
import Image from 'next/image'
import { Icon } from '@iconify/react'
import PageBanner from '../components/Portfolio/PageBanner'
import DocActions from '../components/Portfolio/DocActions'
import Reflection from '../components/Portfolio/Reflection'
import { labs, labReflections } from '../data/portfolio'
import { getImgPath } from '../utils/paths'

export default function LaboratoryActivitiesPage() {
  return (
    <main>
      <PageBanner
        title='Laboratory Activities'
        desc='Hands-on work completed in the computer laboratory, documented with photos, a screen recording and my reflections.'
      />
      {labs.map((lab, i) => (
        <section
          key={lab.number}
          id={`lab-${lab.number}`}
          className={`scroll-mt-16 ${i % 2 === 1 ? 'bg-secondary dark:bg-darklight' : ''}`}>
          <div className='container'>
            <div className='grid lg:grid-cols-2 gap-8 lg:gap-14 items-start'>
              {/* Media */}
              <div className={`flex flex-col gap-3 lg:sticky lg:top-28 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                {lab.video ? (
                  <figure>
                    <video
                      controls
                      preload='metadata'
                      poster={getImgPath(lab.video.poster)}
                      className='w-full rounded-xl bg-black aspect-video'>
                      <source src={getImgPath(lab.video.src)} type='video/mp4' />
                    </video>
                    <figcaption className='text-sm text-lightgrey dark:text-white/60 mt-2 flex items-center gap-1.5'>
                      <Icon icon='solar:play-circle-linear' width={18} height={18} className='text-primary' />
                      {lab.video.title}
                    </figcaption>
                  </figure>
                ) : (
                  <Image
                    src={getImgPath(lab.cover)}
                    alt={lab.title}
                    width={640}
                    height={400}
                    className='rounded-xl w-full aspect-video object-cover'
                  />
                )}
                <div className='grid grid-cols-2 gap-3'>
                  {lab.gallery.map((g) => (
                    <Image
                      key={g}
                      src={getImgPath(g)}
                      alt={`${lab.title} documentation`}
                      width={320}
                      height={200}
                      className='rounded-lg w-full aspect-video object-cover'
                    />
                  ))}
                </div>
              </div>

              {/* Details */}
              <div className='flex flex-col gap-6'>
                <div className='flex flex-col gap-3'>
                  <span className='text-sm font-semibold text-primary'>Laboratory Activity {lab.number}</span>
                  <h2>{lab.title}</h2>
                  <p className='text-lg leading-8'>{lab.summary}</p>
                </div>

                <div>
                  <h6 className='mb-3'>Key tasks</h6>
                  <ul className='flex flex-col gap-2.5'>
                    {lab.objectives.map((o) => (
                      <li key={o} className='flex gap-3 items-start'>
                        <Icon icon='solar:check-circle-bold' width={20} height={20} className='text-primary mt-0.5 shrink-0' />
                        <p className='text-darkblue/80 dark:text-white/80'>{o}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <dl className='grid sm:grid-cols-2 gap-5 py-5 border-y border-darkblue/10 dark:border-white/10'>
                  <div>
                    <dt className='text-sm font-semibold text-darkblue dark:text-white mb-2'>
                      {lab.members.length > 1 ? 'Group members' : 'Prepared by'}
                    </dt>
                    <dd className='text-[15px] text-lightgrey dark:text-white/70 leading-7'>
                      {lab.members.join(' · ')}
                    </dd>
                  </div>
                  <div>
                    <dt className='text-sm font-semibold text-darkblue dark:text-white mb-2'>Tools</dt>
                    <dd className='text-[15px] text-lightgrey dark:text-white/70 leading-7'>
                      {lab.tools.join(' · ')}
                    </dd>
                  </div>
                </dl>

                <Reflection paragraphs={labReflections[lab.number]} collapsible />

                <DocActions file={lab.file} title={`Laboratory Activity ${lab.number}: ${lab.title}`} />
              </div>
            </div>
          </div>
        </section>
      ))}
    </main>
  )
}
