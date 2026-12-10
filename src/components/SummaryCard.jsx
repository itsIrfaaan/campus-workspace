import { Card } from './ui/card'
export default function SummaryCard({ label, value }) {
  return <Card><p className="text-sm text-ink/70">{label}</p><p className="mt-1 break-words text-2xl font-semibold">{value}</p></Card>
}
