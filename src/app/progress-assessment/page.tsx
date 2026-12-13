'use client'
import '@/app/utils/icons'
import { Icon } from '@iconify/react'
import PageBanner from '../components/Portfolio/PageBanner'
import DocActions from '../components/Portfolio/DocActions'
import Reflection from '../components/Portfolio/Reflection'
import { modules, moduleReflections } from '../data/portfolio'

export default function ProgressAssessmentPage() {
  return (
    <main>
      <PageBanner
        title='Progress Assessment'
        desc='My answers to the progress assessment questions for each module of CS 412 Operating Systems, with my reflection on each.'
      />
      <section>
        <div className='container'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-7 items-start'>
            {modules.map((m) => (
              <article
                key={m.number}
                id={`module-${m.number}`}
                className='scroll-mt-28 p-7 rounded-xl bg-white dark:bg-lightdarkblue shadow-[0_8px_40px_rgba(47,115,242,0.08)] border border-darkblue/5 dark:border-white/5 flex flex-col gap-5'>
                <div className='flex items-center gap-4'>
                  <span className='w-14 h-14 shrink-0 rounded-xl bg-primary text-white flex flex-col items-center justify-center leading-none'>
                    <span className='text-[10px] uppercase'>Module</span>
                    <span className='text-xl font-bold'>{m.number}</span>
                  </span>
                  <div>
                    <h5>{m.title}</h5>
                    <p className='text-sm'>{m.topic}</p>
                  </div>
                </div>
                <div>
                  <p className='text-sm font-semibold text-darkblue dark:text-white mb-2'>Questions answered</p>
                  <ul className='flex flex-col gap-2'>
                    {m.questions.map((q) => (
                      <li key={q} className='flex gap-2 items-start'>
                        <Icon icon='solar:check-circle-bold' width={18} height={18} className='text-primary mt-0.5 shrink-0' />
                        <p className='text-[15px]'>{q}</p>
                      </li>
                    ))}
                  </ul>
                </div>
                <Reflection paragraphs={moduleReflections[m.number]} collapsible />
                <div className='mt-auto pt-2'>
                  <DocActions file={m.file} title={`Module ${m.number} – ${m.title}`} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
