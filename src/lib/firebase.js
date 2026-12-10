import { initializeApp } from 'firebase/app'
import { getAuth, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendEmailVerification, signOut } from 'firebase/auth'
import { getFirestore, collection, query, where, onSnapshot, addDoc, updateDoc, deleteDoc, doc, serverTimestamp } from 'firebase/firestore'
import { isInstitutional } from './utils'

const env = import.meta.env
const app = initializeApp({
  apiKey: env.VITE_FIREBASE_API_KEY || 'missing-config',
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID || 'missing-config',
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: env.VITE_FIREBASE_APP_ID,
})
const auth = getAuth(app)
const db = getFirestore(app)
const fail = (code) => Object.assign(new Error(code), { code })
const checkDomain = (email) => { if (!isInstitutional(email)) throw fail('app/domain') }
const allowed = (u) => !!u && u.emailVerified && isInstitutional(u.email)

export const watchUser = (cb) => onAuthStateChanged(auth, (u) => cb(allowed(u) ? { uid: u.uid, email: u.email } : null))

export async function register(email, password) {
  checkDomain(email)
  const { user } = await createUserWithEmailAndPassword(auth, email, password)
  try { await sendEmailVerification(user) } finally { await signOut(auth) }
}
export async function login(email, password) {
  checkDomain(email)
  const { user } = await signInWithEmailAndPassword(auth, email, password)
  if (user.emailVerified) return
  try { await sendEmailVerification(user) } catch { /* rate limited: earlier email still works */ }
  await signOut(auth)
  throw fail('app/unverified')
}
export const logout = () => signOut(auth)

// Sorted on the client so that no composite index is needed.
export const watchNotes = (uid, onData, onError) =>
  onSnapshot(query(collection(db, 'notes'), where('userId', '==', uid)), (snap) => {
    const notes = snap.docs.map((d) => ({ id: d.id, ...d.data({ serverTimestamps: 'estimate' }) }))
    onData(notes.sort((a, b) => b.createdAt.toMillis() - a.createdAt.toMillis()))
  }, onError)
export const addNote = (uid, { title, content }) => addDoc(collection(db, 'notes'), { title, content, userId: uid, createdAt: serverTimestamp() })
export const updateNote = (id, { title, content }) => updateDoc(doc(db, 'notes', id), { title, content })
export const deleteNote = (id) => deleteDoc(doc(db, 'notes', id))
