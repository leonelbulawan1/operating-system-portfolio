import { notFound } from 'next/navigation'
import { labs } from '@/app/data/portfolio'
import LabDetail from '@/app/components/Portfolio/LabDetail'

export function generateStaticParams() {
  return labs.map((l) => ({ lab: `lab-${l.number}` }))
}

export async function generateMetadata({ params }: { params: Promise<{ lab: string }> }) {
  const { lab } = await params
  const l = labs.find((x) => `lab-${x.number}` === lab)
  return { title: l ? `Laboratory Activity ${l.number}: ${l.title} | Leonel Bulawan` : 'Laboratory Activity' }
}

export default async function LabPage({ params }: { params: Promise<{ lab: string }> }) {
  const { lab } = await params
  const n = Number(lab.replace('lab-', ''))
  if (!labs.some((l) => l.number === n)) notFound()
  return <LabDetail number={n} />
}
