import { useState } from 'react'
import { isInstitutional } from '@/lib/utils'
import { Alert } from './ui/alert'
import { Button } from './ui/button'
import { Card } from './ui/card'
import { Input } from './ui/input'
const messages = {
  'app/domain': 'Use an institutional email ending in ac.bd.',
  'app/unverified': 'Your email is not verified. Open the link in your inbox or spam folder, then sign in again.',
  'auth/email-already-in-use': 'This email already has an account. Sign in instead.',
  'auth/invalid-credential': 'Email or password is incorrect.',
  'auth/weak-password': 'Choose a password with at least 6 characters.',
  'auth/too-many-requests': 'Too many attempts. Wait a few minutes and try again.',
}
export default function AuthForm({ submitLabel, onSubmit, successMessage }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [status, setStatus] = useState(null)
  const [busy, setBusy] = useState(false)
  async function submit(e) {
    e.preventDefault()
    setStatus(null)
    if (!isInstitutional(email)) return setStatus({ error: true, text: messages['app/domain'] })
    setBusy(true)
    try {
      await onSubmit(email.trim(), password)
      if (successMessage) setStatus({ text: successMessage })
    } catch (err) {
     setStatus({ error: true, text: messages[err.code] ?? `Something went wrong: ${err.code}` })}
    setBusy(false)
  }
  return (
    <Card>
      <form onSubmit={submit} noValidate className="space-y-4">
        <label className="block text-sm font-medium">Institutional email
          <Input className="mt-1" type="email" autoComplete="email" placeholder="student@iiuc.ac.bd" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label className="block text-sm font-medium">Password
          <Input className="mt-1" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        {status && <Alert variant={status.error ? 'destructive' : 'default'}>{status.text}</Alert>}
        <Button className="w-full" disabled={busy}>{busy ? 'Please wait…' : submitLabel}</Button>
      </form>
    </Card>
  )
}
