'use client'
import '@/app/utils/icons'
import Link from 'next/link'
import { Icon } from '@iconify/react'
import DocActions from './DocActions'
import Reflection from './Reflection'
import { modules, moduleReflections } from '@/app/data/portfolio'

const ModuleDetail = ({ number }: { number: number }) => {
  const idx = modules.findIndex((m) => m.number === number)
  const m = modules[idx]
  const prev = modules[idx - 1]
  const next = modules[idx + 1]

  return (
    <main>
      {/* Header */}
      <section className='bg-secondary dark:bg-darklight pt-32 pb-10 md:pt-36 md:pb-12'>
        <div className='container'>
          <Link
            href='/progress-assessment/'
            className='inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline mb-6'>
            <Icon icon='solar:alt-arrow-left-linear' width={18} height={18} />
            All modules
          </Link>
          <div className='flex items-start gap-4 md:gap-5'>
            <span className='shrink-0 w-14 h-14 md:w-16 md:h-16 rounded-xl bg-primary text-white flex flex-col items-center justify-center leading-none'>
              <span className='text-[10px] uppercase'>Module</span>
              <span className='text-2xl font-bold'>{m.number}</span>
            </span>
            <div className='min-w-0'>
              <h1 className='text-3xl sm:text-4xl lg:text-5xl mb-2'>{m.title}</h1>
              <p className='text-lg'>{m.topic}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className='pt-10 md:pt-14'>
        <div className='container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start'>
          <div className='lg:col-span-8 min-w-0 flex flex-col gap-8'>
            <div>
              <h5 className='mb-4'>Key questions</h5>
              <ol className='flex flex-col gap-3'>
                {m.questions.map((q, n) => (
                  <li
                    key={q}
                    className='flex gap-4 items-start p-4 rounded-xl border border-darkblue/10 dark:border-white/10'>
                    <span className='shrink-0 w-8 h-8 rounded-full bg-primary/10 text-primary text-sm font-semibold flex items-center justify-center'>
                      {n + 1}
                    </span>
                    <p className='pt-1 text-darkblue/80 dark:text-white/80 leading-6'>{q}</p>
                  </li>
                ))}
              </ol>
            </div>
            <Reflection paragraphs={moduleReflections[m.number]} />
          </div>

          <aside className='lg:col-span-4 min-w-0 flex flex-col gap-6 lg:sticky lg:top-28'>
            <div className='p-5 rounded-xl border border-darkblue/10 dark:border-white/10 flex flex-col gap-4'>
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

            <nav aria-label='Modules' className='hidden lg:block p-2 rounded-xl border border-darkblue/10 dark:border-white/10'>
              <p className='px-3 pt-2 pb-1 text-sm font-semibold text-darkblue dark:text-white'>Modules</p>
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
                          className={`shrink-0 w-6 h-6 rounded-md text-xs font-semibold flex items-center justify-center ${
                            on ? 'bg-primary text-white' : 'bg-darkblue/5 dark:bg-white/10'
                          }`}>
                          {x.number}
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

        {/* Prev / next */}
        <div className='container mt-12 grid grid-cols-2 gap-4'>
          {prev ? (
            <Link
              href={`/progress-assessment/module-${prev.number}/`}
              className='group p-4 rounded-xl border border-darkblue/10 dark:border-white/10 hover:border-primary duration-300'>
              <span className='flex items-center gap-1 text-xs text-lightgrey dark:text-white/60'>
                <Icon icon='solar:alt-arrow-left-linear' width={14} height={14} />
                Previous
              </span>
              <span className='block mt-1 text-sm font-medium text-darkblue dark:text-white group-hover:text-primary'>
                Module {prev.number}
                <span className='hidden sm:inline'>: {prev.title}</span>
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/progress-assessment/module-${next.number}/`}
              className='group p-4 rounded-xl border border-darkblue/10 dark:border-white/10 hover:border-primary duration-300 text-right'>
              <span className='flex items-center justify-end gap-1 text-xs text-lightgrey dark:text-white/60'>
                Next
                <Icon icon='solar:alt-arrow-right-linear' width={14} height={14} />
              </span>
              <span className='block mt-1 text-sm font-medium text-darkblue dark:text-white group-hover:text-primary'>
                Module {next.number}
                <span className='hidden sm:inline'>: {next.title}</span>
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

export default ModuleDetail
