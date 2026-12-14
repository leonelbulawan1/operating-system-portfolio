'use client'
import '@/app/utils/icons'
import Link from 'next/link'
import { Icon } from '@iconify/react'
import DocActions from './DocActions'
import { modules, moduleAreas, moduleReflections } from '@/app/data/portfolio'

const pad = (n: number) => String(n).padStart(2, '0')

const ModuleDetail = ({ number }: { number: number }) => {
  const m = modules.find((x) => x.number === number)!
  const area = moduleAreas.find((a) => a.id === m.area)
  const reflection = moduleReflections[m.number] ?? []

  return (
    <main>
      {/* Header */}
      <section className='bg-secondary dark:bg-darklight pt-32 pb-10 md:pt-36 md:pb-14'>
        <div className='container'>
          <nav aria-label='Breadcrumb' className='mb-6'>
            <ol className='flex items-center gap-2 text-sm'>
              <li>
                <Link href='/progress-assessment/' className='text-lightgrey dark:text-white/60 hover:text-primary'>
                  Progress Assessment
                </Link>
              </li>
              <li aria-hidden className='text-lightgrey/60 dark:text-white/40'>
                <Icon icon='solar:alt-arrow-right-linear' width={14} height={14} />
              </li>
              <li aria-current='page' className='font-medium text-darkblue dark:text-white'>
                Module {m.number}
              </li>
            </ol>
          </nav>

          <div className='flex items-start gap-4 md:gap-6'>
            <span className='shrink-0 w-14 h-14 md:w-20 md:h-20 rounded-2xl bg-primary text-white flex flex-col items-center justify-center leading-none shadow-[0_10px_30px_-12px_rgba(29,95,214,0.6)]'>
              <span className='text-[9px] md:text-[10px] font-semibold uppercase tracking-[0.12em] opacity-80'>Module</span>
              <span className='text-2xl md:text-3xl font-bold mt-1 tabular-nums'>{pad(m.number)}</span>
            </span>
            <div className='min-w-0'>
              <h1 className='text-3xl sm:text-4xl lg:text-5xl mb-4'>{m.title}</h1>
              <div className='flex flex-wrap items-center gap-2'>
                {area && (
                  <span className='flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium'>
                    <Icon icon={area.icon} width={14} height={14} />
                    {area.title}
                  </span>
                )}
                <span className='px-3 py-1 rounded-full bg-white dark:bg-white/10 border border-darkblue/10 dark:border-white/10 text-xs font-medium text-darkblue/80 dark:text-white/80'>
                  Module {m.number} of {modules.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className='pt-10 md:pt-14 pb-12 md:pb-16'>
        <div className='container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start'>
          <article className='lg:col-span-8 min-w-0 rounded-2xl bg-white dark:bg-lightdarkblue border border-darkblue/10 dark:border-white/10'>
            <header className='flex items-center gap-3 px-6 md:px-10 pt-6 md:pt-8 pb-5 border-b border-darkblue/10 dark:border-white/10'>
              <span className='w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center'>
                <Icon icon='solar:pen-new-square-linear' width={22} height={22} />
              </span>
              <div>
                <h2 className='text-xl md:text-2xl font-semibold'>Reflection</h2>
                <p className='text-sm'>Key learnings and insights from this module</p>
              </div>
            </header>
            <div className='px-6 md:px-10 py-6 md:py-8 flex flex-col gap-5'>
              {reflection.map((t, i) => (
                <p key={i} className='text-base md:text-[17px] leading-8 md:text-justify text-darkblue/80 dark:text-white/80'>
                  {t}
                </p>
              ))}
            </div>
          </article>

          <aside className='lg:col-span-4 min-w-0 flex flex-col gap-6 lg:sticky lg:top-28'>
            <div className='p-5 rounded-2xl bg-white dark:bg-lightdarkblue border border-darkblue/10 dark:border-white/10 flex flex-col gap-4'>
              <div className='flex items-center gap-3'>
                <span className='w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center'>
                  <Icon icon='solar:document-text-linear' width={22} height={22} />
                </span>
                <div>
                  <p className='text-sm font-semibold text-darkblue dark:text-white'>Submitted document</p>
                  <p className='text-xs'>Module {m.number} · PDF</p>
                </div>
              </div>
              <DocActions file={m.file} title={`Module ${m.number}: ${m.title}`} />
            </div>

            <nav aria-label='Modules' className='p-2 rounded-2xl bg-white dark:bg-lightdarkblue border border-darkblue/10 dark:border-white/10'>
              <p className='px-3 pt-3 pb-2 text-xs font-semibold uppercase tracking-[0.14em] text-lightgrey dark:text-white/60'>
                All modules
              </p>
              <ul>
                {modules.map((x) => {
                  const on = x.number === m.number
                  return (
                    <li key={x.number}>
                      <Link
                        href={`/progress-assessment/module-${x.number}/`}
                        aria-current={on ? 'page' : undefined}
                        className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm duration-200 ${
                          on
                            ? 'bg-primary/10 text-primary font-medium'
                            : 'text-darkblue/80 dark:text-white/80 hover:bg-primary/5 hover:text-primary'
                        }`}>
                        <span
                          className={`shrink-0 w-7 h-7 rounded-md text-xs font-semibold flex items-center justify-center tabular-nums ${
                            on ? 'bg-primary text-white' : 'bg-darkblue/5 dark:bg-white/10'
                          }`}>
                          {pad(x.number)}
                        </span>
                        <span className='truncate'>{x.title}</span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>
          </aside>
        </div>
      </section>
    </main>
  )
}

export default ModuleDetail
