import { Link, Navigate } from 'react-router-dom'
import AuthForm from '@/components/AuthForm'
import PageHeading from '@/components/PageHeading'
import { useAuth } from '@/context/AuthContext'
import { login } from '@/lib/firebase'
export default function Login() {
  const { user } = useAuth()
  if (user) return <Navigate to="/dashboard" replace />
  return <div className="mx-auto max-w-sm"><PageHeading title="Sign in" subtitle="Use your verified institutional email." />
    <AuthForm submitLabel="Sign in" onSubmit={login} />
    <p className="mt-4 text-sm">New here? <Link className="underline" to="/register">Create an account</Link></p></div>
}
