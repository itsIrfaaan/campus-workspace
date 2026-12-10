import { useState } from 'react'
import NoteForm from '@/components/NoteForm'
import NoteItem from '@/components/NoteItem'
import PageHeading from '@/components/PageHeading'
import { Alert } from '@/components/ui/alert'
import { Card } from '@/components/ui/card'
import { useAuth } from '@/context/AuthContext'
import { addNote, updateNote, deleteNote } from '@/lib/firebase'
import { useNotes } from '@/lib/useNotes'
export default function Notes() {
  const { user } = useAuth()
  const { notes, loading, error } = useNotes(user.uid)
  const [status, setStatus] = useState(null)
  async function run(action, text) {
    setStatus(null)
    try { await action(); setStatus({ text }); return true }
    catch { setStatus({ error: true, text: 'The change was not saved. Please try again.' }); return false }
  }
  return <>
    <PageHeading title="My Notes" subtitle="Only you can see these." />
    <Card><NoteForm onSave={(data) => run(() => addNote(user.uid, data), 'Note added.')} /></Card>
    {status && <Alert className="mt-4" variant={status.error ? 'destructive' : 'default'}>{status.text}</Alert>}
    {error && <Alert className="mt-4" variant="destructive">{error}</Alert>}
    {loading ? <p className="mt-6">Loading notes…</p> : !notes.length && !error && <p className="mt-6">No notes yet. Add your first one above.</p>}
    <div className="mt-6 grid gap-4 sm:grid-cols-2">
      {notes.map((n) => <NoteItem key={n.id} note={n}
        onUpdate={(id, data) => run(() => updateNote(id, data), 'Note updated.')}
        onDelete={(id) => run(() => deleteNote(id), 'Note deleted.')} />)}
    </div>
  </>
}
