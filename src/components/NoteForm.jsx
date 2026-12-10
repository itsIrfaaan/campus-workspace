import { useState } from 'react'
import { Button } from './ui/button'
import { Input, Textarea } from './ui/input'
export default function NoteForm({ initial, onSave, onCancel }) {
  const [title, setTitle] = useState(initial?.title ?? '')
  const [content, setContent] = useState(initial?.content ?? '')
  const [busy, setBusy] = useState(false)
  async function submit(e) {
    e.preventDefault()
    if (!title.trim()) return
    setBusy(true)
    const ok = await onSave({ title: title.trim(), content })
    setBusy(false)
    if (ok && !initial) { setTitle(''); setContent('') }
  }
  return (
    <form onSubmit={submit} className="space-y-3">
      <Input aria-label="Title" placeholder="Title" maxLength={100} required value={title} onChange={(e) => setTitle(e.target.value)} />
      <Textarea aria-label="Content" placeholder="Write your note" rows={4} maxLength={5000} value={content} onChange={(e) => setContent(e.target.value)} />
      <div className="flex gap-2">
        <Button disabled={busy}>{busy ? 'Saving…' : initial ? 'Save changes' : 'Add note'}</Button>
        {onCancel && <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>}
      </div>
    </form>
  )
}
