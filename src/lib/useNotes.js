import { useEffect, useState } from 'react'
import { watchNotes } from './firebase'
export function useNotes(uid) {
  const [state, setState] = useState({ notes: [], loading: true, error: '' })
  useEffect(() => watchNotes(uid,
    (notes) => setState({ notes, loading: false, error: '' }),
    () => setState({ notes: [], loading: false, error: 'Could not load notes. Check your connection and Firestore rules.' })), [uid])
  return state
}
