'use client'
import '@/app/utils/icons'
import { Icon } from '@iconify/react'
import PageBanner from '../components/Portfolio/PageBanner'
import DocActions from '../components/Portfolio/DocActions'
import Reflection from '../components/Portfolio/Reflection'
import LabNav from '../components/Portfolio/LabNav'
import LabMedia, { type Media } from '../components/Portfolio/LabMedia'
import { labs, labReflections, type Lab } from '../data/portfolio'

const mediaFor = (lab: Lab): Media[] => [
  ...(lab.video
    ? [{ kind: 'video' as const, src: lab.video.src, poster: lab.video.poster, caption: lab.video.title }]
    : []),
  ...lab.photos.map((p) => ({ kind: 'image' as const, src: p.src, caption: p.caption })),
]

export default function LaboratoryActivitiesPage() {
  return (
    <main>
      <PageBanner
        title='Laboratory Activities'
        desc='Hands-on work completed in the computer laboratory, documented with photos, a screen recording and my reflections.'
      />

      <LabNav items={labs.map((l) => ({ number: l.number, short: l.short }))} />

      {labs.map((lab, i) => {
        const group = lab.members.length > 1
        return (
          <section
            key={lab.number}
            id={`lab-${lab.number}`}
            className={`scroll-mt-36 ${i % 2 === 1 ? 'bg-secondary dark:bg-darklight' : ''}`}>
            <div className='container'>
              {/* Heading row */}
              <div className='flex flex-col gap-4 mb-8 md:mb-10 max-w-3xl'>
                <div className='flex flex-wrap items-center gap-2'>
                  <span className='px-3 py-1 rounded-full bg-primary text-white text-xs font-semibold'>
                    Laboratory Activity {lab.number}
                  </span>
                  <span className='flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium'>
                    <Icon icon={group ? 'solar:users-group-rounded-linear' : 'solar:user-linear'} width={14} height={14} />
                    {group ? `Group of ${lab.members.length}` : 'Individual'}
                  </span>
                  <span className='flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium'>
                    <Icon icon={lab.video ? 'solar:videocamera-record-linear' : 'solar:gallery-linear'} width={14} height={14} />
                    {lab.video ? `Video + ${lab.photos.length} photos` : `${lab.photos.length} photos`}
                  </span>
                </div>
                <h2>{lab.title}</h2>
                <p className='text-lg leading-8'>{lab.summary}</p>
              </div>

              <div className='grid lg:grid-cols-12 gap-8 lg:gap-12 items-start'>
                {/* Media */}
                <div className='lg:col-span-7 lg:sticky lg:top-40'>
                  <LabMedia items={mediaFor(lab)} title={lab.title} />
                </div>

                {/* Details */}
                <div className='lg:col-span-5 flex flex-col gap-6'>
                  <div>
                    <h6 className='mb-4'>Key tasks</h6>
                    <ol className='relative flex flex-col gap-4'>
                      {lab.objectives.map((o, n) => (
                        <li key={o} className='relative flex gap-4 items-start'>
                          {n < lab.objectives.length - 1 && (
                            <span className='absolute left-[15px] top-8 -bottom-4 w-px bg-primary/20' aria-hidden />
                          )}
                          <span className='relative z-10 shrink-0 w-8 h-8 rounded-full bg-primary/10 text-primary text-sm font-semibold flex items-center justify-center'>
                            {n + 1}
                          </span>
                          <p className='pt-1 text-darkblue/80 dark:text-white/80 leading-6'>{o}</p>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className='flex flex-col gap-4 py-5 border-y border-darkblue/10 dark:border-white/10'>
                    <div>
                      <p className='text-sm font-semibold text-darkblue dark:text-white mb-2'>
                        {group ? 'Group members' : 'Prepared by'}
                      </p>
                      <ul className='flex flex-wrap gap-2'>
                        {lab.members.map((m) => (
                          <li
                            key={m}
                            className='flex items-center gap-2 rounded-full bg-white dark:bg-lightdarkblue border border-darkblue/10 dark:border-white/10 pl-1 pr-3 py-1 text-sm text-darkblue dark:text-white'>
                            <span className='w-6 h-6 rounded-full bg-primary/10 text-primary text-[11px] font-semibold flex items-center justify-center'>
                              {m.replace(',', '').split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('')}
                            </span>
                            {m}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className='text-sm font-semibold text-darkblue dark:text-white mb-2'>Tools</p>
                      <ul className='flex flex-wrap gap-2'>
                        {lab.tools.map((t) => (
                          <li
                            key={t}
                            className='rounded-md bg-primary/5 dark:bg-white/5 border border-primary/15 dark:border-white/10 px-2.5 py-1 text-sm text-darkblue/80 dark:text-white/80'>
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <Reflection paragraphs={labReflections[lab.number]} collapsible />

                  <DocActions file={lab.file} title={`Laboratory Activity ${lab.number}: ${lab.title}`} />
                </div>
              </div>
            </div>
          </section>
        )
      })}
    </main>
  )
}
