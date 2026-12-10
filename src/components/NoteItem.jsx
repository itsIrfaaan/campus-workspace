import { useState } from 'react'
import { Button } from './ui/button'
import { Card } from './ui/card'
import NoteForm from './NoteForm'
export default function NoteItem({ note, onUpdate, onDelete }) {
  const [mode, setMode] = useState('view')
  if (mode === 'edit') return <Card><NoteForm initial={note} onCancel={() => setMode('view')}
    onSave={async (data) => { const ok = await onUpdate(note.id, data); if (ok) setMode('view'); return ok }} /></Card>
  return (
    <Card>
      <h2 className="break-words text-xl font-semibold">{note.title}</h2>
      <p className="mt-2 whitespace-pre-wrap break-words">{note.content}</p>
      <p className="mt-3 text-xs text-ink/60">{note.createdAt.toDate().toLocaleString()}</p>
      <div className="mt-3 flex gap-2">
        {mode === 'confirm' ? <>
          <Button variant="destructive" onClick={() => onDelete(note.id)}>Confirm delete</Button>
          <Button variant="outline" onClick={() => setMode('view')}>Keep note</Button>
        </> : <>
          <Button variant="outline" onClick={() => setMode('edit')}>Edit</Button>
          <Button variant="outline" onClick={() => setMode('confirm')}>Delete</Button>
        </>}
      </div>
    </Card>
  )
}
