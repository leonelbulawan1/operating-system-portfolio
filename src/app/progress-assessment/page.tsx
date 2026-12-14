'use client'
import '@/app/utils/icons'
import Link from 'next/link'
import { Icon } from '@iconify/react'
import PageBanner from '../components/Portfolio/PageBanner'
import { modules, moduleAreas, moduleReflections, student } from '../data/portfolio'

const pad = (n: number) => String(n).padStart(2, '0')

export default function ProgressAssessmentPage() {
  const reflections = modules.filter((m) => moduleReflections[m.number]?.length).length
  const stats = [
    { value: modules.length, label: 'Modules' },
    { value: reflections, label: 'Reflections' },
    { value: modules.length, label: 'Documents' },
  ]

  return (
    <main>
      <PageBanner
        title='Progress Assessment'
        desc='Written assessments for Modules 1 to 7, covering operating system fundamentals, server administration, network services and virtualization. Each module is accompanied by a reflection.'
      />

      <section>
        <div className='container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start'>
          {/* Course overview */}
          <aside className='order-last lg:order-none lg:col-span-4 lg:sticky lg:top-28 flex flex-col gap-6'>
            <div className='rounded-2xl bg-white dark:bg-lightdarkblue border border-darkblue/10 dark:border-white/10 overflow-hidden'>
              <div className='p-6 border-b border-darkblue/10 dark:border-white/10'>
                <p className='text-xs font-semibold uppercase tracking-[0.14em] text-primary mb-2'>Course overview</p>
                <h5 className='mb-1'>{student.course}</h5>
                <p className='text-sm'>
                  {student.name} · {student.section}
                </p>
              </div>
              <dl className='grid grid-cols-3 divide-x divide-darkblue/10 dark:divide-white/10 border-b border-darkblue/10 dark:border-white/10'>
                {stats.map((s) => (
                  <div key={s.label} className='py-5 text-center'>
                    <dd className='text-2xl font-bold text-darkblue dark:text-white leading-none'>{s.value}</dd>
                    <dt className='mt-2 text-xs text-lightgrey dark:text-white/60'>{s.label}</dt>
                  </div>
                ))}
              </dl>
              <nav aria-label='Focus areas' className='p-3'>
                <p className='px-3 pt-2 pb-2 text-xs font-semibold uppercase tracking-[0.14em] text-lightgrey dark:text-white/60'>
                  Focus areas
                </p>
                <ul>
                  {moduleAreas.map((a) => {
                    const count = modules.filter((m) => m.area === a.id).length
                    return (
                      <li key={a.id}>
                        <a
                          href={`#${a.id}`}
                          className='group flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-primary/5 duration-200'>
                          <Icon icon={a.icon} width={20} height={20} className='text-primary shrink-0' />
                          <span className='flex-1 text-sm font-medium text-darkblue dark:text-white group-hover:text-primary'>
                            {a.title}
                          </span>
                          <span className='text-xs text-lightgrey dark:text-white/60'>
                            {count} {count === 1 ? 'module' : 'modules'}
                          </span>
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </nav>
            </div>
          </aside>

          {/* Modules grouped by focus area */}
          <div className='lg:col-span-8 flex flex-col gap-10'>
            {moduleAreas.map((a, i) => {
              const items = modules.filter((m) => m.area === a.id)
              if (!items.length) return null
              return (
                <div key={a.id} id={a.id} className='scroll-mt-28'>
                  <div className='flex items-center gap-4 mb-4'>
                    <span className='shrink-0 w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center'>
                      <Icon icon={a.icon} width={24} height={24} />
                    </span>
                    <div className='min-w-0'>
                      <p className='text-xs font-semibold uppercase tracking-[0.14em] text-primary'>Part {i + 1}</p>
                      <h5 className='leading-tight'>{a.title}</h5>
                    </div>
                    <p className='hidden sm:block ml-auto text-sm text-right max-w-xs'>{a.desc}</p>
                  </div>

                  <ul className='flex flex-col gap-3'>
                    {items.map((m) => (
                      <li key={m.number}>
                        <Link
                          href={`/progress-assessment/module-${m.number}/`}
                          className='group flex items-center gap-4 sm:gap-6 p-4 sm:p-5 rounded-xl bg-white dark:bg-lightdarkblue border border-darkblue/10 dark:border-white/10 hover:border-primary hover:shadow-[0_8px_24px_-12px_rgba(29,95,214,0.35)] duration-300'>
                          <span className='shrink-0 w-12 sm:w-14 text-center'>
                            <span className='block text-[10px] font-semibold uppercase tracking-[0.12em] text-lightgrey dark:text-white/60'>
                              Module
                            </span>
                            <span className='block text-2xl sm:text-3xl font-bold text-primary leading-none mt-1 tabular-nums'>
                              {pad(m.number)}
                            </span>
                          </span>
                          <span className='w-px self-stretch bg-darkblue/10 dark:bg-white/10' aria-hidden />
                          <span className='flex-1 min-w-0'>
                            <span className='block text-base sm:text-lg font-medium text-darkblue dark:text-white group-hover:text-primary duration-300'>
                              {m.title}
                            </span>
                            <span className='mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-lightgrey dark:text-white/60'>
                              <span className='flex items-center gap-1.5'>
                                <Icon icon='solar:pen-new-square-linear' width={16} height={16} />
                                Reflection
                              </span>
                              <span className='flex items-center gap-1.5'>
                                <Icon icon='solar:document-text-linear' width={16} height={16} />
                                PDF document
                              </span>
                            </span>
                          </span>
                          <span className='shrink-0 w-10 h-10 rounded-full border border-darkblue/10 dark:border-white/10 text-darkblue dark:text-white flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:text-white duration-300'>
                            <Icon icon='solar:arrow-right-linear' width={18} height={18} />
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  )
}
