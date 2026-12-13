'use client'
import '@/app/utils/icons'
import { Icon } from '@iconify/react'
import PageBanner from '../components/Portfolio/PageBanner'
import DocActions from '../components/Portfolio/DocActions'
import { assignments } from '../data/portfolio'

export default function AssignmentsPage() {
  return (
    <main>
      <PageBanner
        title='Assignments'
        desc='Written assignments submitted for CS 412 Operating Systems.'
      />
      <section>
        <div className='container flex flex-col gap-8'>
          {assignments.map((a, i) => (
            <article
              key={a.title}
              className='p-7 md:p-10 rounded-xl bg-white dark:bg-lightdarkblue shadow-[0_8px_40px_rgba(47,115,242,0.08)] border border-darkblue/5 dark:border-white/5'>
              <div className='flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8'>
                <div className='flex items-center gap-4'>
                  <span className='w-14 h-14 shrink-0 rounded-xl bg-primary text-white flex items-center justify-center'>
                    <Icon icon='solar:notebook-bold' width={28} height={28} />
                  </span>
                  <div>
                    <p className='text-sm text-primary font-medium'>Assignment {i + 1}</p>
                    <h4>{a.title}</h4>
                    <p>{a.subtitle}</p>
                  </div>
                </div>
                <DocActions file={a.file} title={a.title} />
              </div>
              <div className='grid grid-cols-1 md:grid-cols-3 gap-5'>
                {a.questions.map((q, n) => (
                  <div key={q.heading} className='p-5 rounded-lg bg-secondary dark:bg-darklight'>
                    <p className='text-sm text-primary font-semibold mb-1'>Question {n + 1}</p>
                    <h6 className='mb-3'>{q.heading}</h6>
                    <ul className='flex flex-col gap-2'>
                      {q.items.map((it) => (
                        <li key={it} className='flex gap-2 items-start'>
                          <Icon icon='solar:check-circle-bold' width={18} height={18} className='text-primary mt-0.5 shrink-0' />
                          <p className='text-[15px]'>{it}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
