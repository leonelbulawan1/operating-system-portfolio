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
        desc='Hands-on activities with documentation, screenshots and video.'
      />
      {labs.map((lab, i) => (
        <section
          key={lab.number}
          id={`lab-${lab.number}`}
          className={`scroll-mt-16 ${i % 2 === 1 ? 'bg-secondary dark:bg-darklight' : ''}`}>
          <div className='container'>
            <div className='grid lg:grid-cols-12 gap-10 items-start'>
              {/* media */}
              <div className={`lg:col-span-6 flex flex-col gap-4 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                {lab.video ? (
                  <div>
                    <video
                      controls
                      preload='metadata'
                      poster={getImgPath(lab.video.poster)}
                      className='w-full rounded-xl bg-black aspect-video'>
                      <source src={getImgPath(lab.video.src)} type='video/mp4' />
                    </video>
                    <p className='text-sm mt-2 flex items-center gap-1.5'>
                      <Icon icon='solar:videocamera-record-linear' width={18} height={18} className='text-primary' />
                      {lab.video.title}
                    </p>
                  </div>
                ) : (
                  <Image
                    src={getImgPath(lab.cover)}
                    alt={lab.title}
                    width={640}
                    height={400}
                    className='rounded-xl w-full aspect-[16/10] object-cover'
                  />
                )}
                <div className='grid grid-cols-2 gap-4'>
                  {lab.gallery.map((g) => (
                    <Image
                      key={g}
                      src={getImgPath(g)}
                      alt={`${lab.title} screenshot`}
                      width={320}
                      height={200}
                      className='rounded-lg w-full aspect-[16/10] object-cover'
                    />
                  ))}
                </div>
              </div>

              {/* details */}
              <div className='lg:col-span-6 flex flex-col gap-6'>
                <span className='w-fit px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium'>
                  Laboratory Activity {lab.number}
                </span>
                <h2 className='text-3xl md:text-4xl leading-tight'>{lab.title}</h2>
                <p className='text-lg'>{lab.summary}</p>

                <div>
                  <h6 className='mb-3'>Objectives</h6>
                  <ul className='flex flex-col gap-2.5'>
                    {lab.objectives.map((o) => (
                      <li key={o} className='flex gap-3 items-start'>
                        <Image src={getImgPath('/images/banner/greentick.svg')} alt='' width={20} height={20} className='mt-0.5' />
                        <p className='text-darkblue/80 dark:text-white/80'>{o}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className='grid sm:grid-cols-2 gap-5'>
                  <div>
                    <h6 className='mb-2'>{lab.members.length > 1 ? 'Group members' : 'Prepared by'}</h6>
                    <ul className='flex flex-col gap-1'>
                      {lab.members.map((m) => (
                        <li key={m}>
                          <p className='flex items-center gap-2'>
                            <Icon icon='solar:user-linear' width={16} height={16} className='text-primary' />
                            {m}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h6 className='mb-2'>Tools used</h6>
                    <ul className='flex flex-col gap-1'>
                      {lab.tools.map((t) => (
                        <li key={t}>
                          <p className='flex items-center gap-2'>
                            <Icon icon='solar:settings-linear' width={16} height={16} className='text-primary' />
                            {t}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className='p-5 rounded-lg border-l-4 border-primary bg-white dark:bg-lightdarkblue'>
                  <h6 className='mb-2'>Results</h6>
                  <p>{lab.conclusion}</p>
                </div>

                <Reflection paragraphs={labReflections[lab.number]} />

                <DocActions file={lab.file} title={`Laboratory Activity ${lab.number} – ${lab.title}`} />
              </div>
            </div>
          </div>
        </section>
      ))}
    </main>
  )
}
