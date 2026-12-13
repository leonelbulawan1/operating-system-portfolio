import { notFound } from 'next/navigation'
import { modules } from '@/app/data/portfolio'
import ModuleDetail from '@/app/components/Portfolio/ModuleDetail'

export function generateStaticParams() {
  return modules.map((m) => ({ module: `module-${m.number}` }))
}

export async function generateMetadata({ params }: { params: Promise<{ module: string }> }) {
  const { module } = await params
  const m = modules.find((x) => `module-${x.number}` === module)
  return { title: m ? `Module ${m.number}: ${m.title} | Leonel Bulawan` : 'Module' }
}

export default async function ModulePage({ params }: { params: Promise<{ module: string }> }) {
  const { module } = await params
  const n = Number(module.replace('module-', ''))
  if (!modules.some((m) => m.number === n)) notFound()
  return <ModuleDetail number={n} />
}
