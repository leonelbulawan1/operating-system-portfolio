'use client'
import '@/app/utils/icons'
import Link from 'next/link'
import { Icon } from '@iconify/react'
import DocActions from './DocActions'
import Reflection from './Reflection'
import LabMedia, { type Media } from './LabMedia'
import { labs, labReflections, type Lab } from '@/app/data/portfolio'

const mediaFor = (lab: Lab): Media[] => [
  ...(lab.video
    ? [{ kind: 'video' as const, src: lab.video.src, poster: lab.video.poster, caption: lab.video.title }]
    : []),
  ...lab.photos.map((p) => ({ kind: 'image' as const, src: p.src, caption: p.caption })),
]

const LabDetail = ({ number }: { number: number }) => {
  const idx = labs.findIndex((l) => l.number === number)
  const lab = labs[idx]
  const prev = labs[idx - 1]
  const next = labs[idx + 1]
  const group = lab.members.length > 1

  return (
    <main>
      {/* Header */}
      <section className='bg-secondary dark:bg-darklight pt-32 pb-10 md:pt-36 md:pb-12'>
        <div className='container'>
          <Link
            href='/laboratory-activities/'
            className='inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline mb-6'>
            <Icon icon='solar:alt-arrow-left-linear' width={18} height={18} />
            All laboratory activities
          </Link>
          <div className='flex flex-wrap items-center gap-2 mb-4'>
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
          <h1 className='text-3xl sm:text-4xl lg:text-5xl mb-4 max-w-4xl'>{lab.title}</h1>
          <p className='text-lg leading-8 max-w-3xl'>{lab.summary}</p>
        </div>
      </section>

      {/* Body */}
      <section className='pt-10 md:pt-14'>
        <div className='container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start'>
          <div className='lg:col-span-7 min-w-0 lg:sticky lg:top-28'>
            <LabMedia items={mediaFor(lab)} title={lab.title} />
          </div>

          <div className='lg:col-span-5 min-w-0 flex flex-col gap-6'>
            <div>
              <h6 className='mb-4'>Key tasks</h6>
              <ol className='flex flex-col gap-4'>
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

            <Reflection paragraphs={labReflections[lab.number]} />

            <DocActions file={lab.file} title={`Laboratory Activity ${lab.number}: ${lab.title}`} />
          </div>
        </div>

        {/* Prev / next */}
        <div className='container mt-12 grid grid-cols-2 gap-4'>
          {prev ? (
            <Link
              href={`/laboratory-activities/lab-${prev.number}/`}
              className='group p-4 rounded-xl border border-darkblue/10 dark:border-white/10 hover:border-primary duration-300'>
              <span className='flex items-center gap-1 text-xs text-lightgrey dark:text-white/60'>
                <Icon icon='solar:alt-arrow-left-linear' width={14} height={14} />
                Previous
              </span>
              <span className='block mt-1 text-sm font-medium text-darkblue dark:text-white group-hover:text-primary'>
                Lab {prev.number}
                <span className='hidden sm:inline'>: {prev.short}</span>
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/laboratory-activities/lab-${next.number}/`}
              className='group p-4 rounded-xl border border-darkblue/10 dark:border-white/10 hover:border-primary duration-300 text-right'>
              <span className='flex items-center justify-end gap-1 text-xs text-lightgrey dark:text-white/60'>
                Next
                <Icon icon='solar:alt-arrow-right-linear' width={14} height={14} />
              </span>
              <span className='block mt-1 text-sm font-medium text-darkblue dark:text-white group-hover:text-primary'>
                Lab {next.number}
                <span className='hidden sm:inline'>: {next.short}</span>
              </span>
            </Link>
          ) : (
            <span />
          )}
        </div>
      </section>
    </main>
  )
}

export default LabDetail
