import { Link } from 'react-router-dom'
import PageHeading from '@/components/PageHeading'
import SummaryCard from '@/components/SummaryCard'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/AuthContext'
import { useNotes } from '@/lib/useNotes'
export default function Dashboard() {
  const { user } = useAuth()
  const { notes, loading, error } = useNotes(user.uid)
  return <>
    <PageHeading title={`Welcome, ${user.email.split('@')[0]}`} subtitle="Here is an overview of your notes." />
    {error && <Alert variant="destructive">{error}</Alert>}
    <div className="grid gap-4 sm:grid-cols-2">
      <SummaryCard label="Total notes" value={loading ? '…' : notes.length} />
      <SummaryCard label="Latest note" value={loading ? '…' : notes[0]?.title ?? 'No notes yet'} />
    </div>
    <Button asChild className="mt-6"><Link to="/notes">Manage notes</Link></Button>
  </>
}
