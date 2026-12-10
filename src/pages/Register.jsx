import { Link, Navigate } from 'react-router-dom'
import AuthForm from '@/components/AuthForm'
import PageHeading from '@/components/PageHeading'
import { useAuth } from '@/context/AuthContext'
import { register } from '@/lib/firebase'
export default function Register() {
  const { user } = useAuth()
  if (user) return <Navigate to="/dashboard" replace />
  return <div className="mx-auto max-w-sm"><PageHeading title="Create account" subtitle="Only ac.bd email addresses can register." />
    <AuthForm submitLabel="Create account" onSubmit={register} successMessage="Account created. Open the verification link sent to your email, then sign in." />
    <p className="mt-4 text-sm">Already registered? <Link className="underline" to="/login">Sign in</Link></p></div>
}
