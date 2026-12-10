import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { logout } from '@/lib/firebase'
import { Button } from './ui/button'

const linkClass = ({ isActive }) => `border-b-2 py-1 ${isActive ? 'border-brand font-semibold text-brand' : 'border-transparent'}`
export default function Layout() {
  const { user } = useAuth()
  const [error, setError] = useState('')
  const links = user ? [['/', 'Home'], ['/dashboard', 'Dashboard'], ['/notes', 'My Notes']] : [['/', 'Home'], ['/login', 'Sign in'], ['/register', 'Register']]
  return (
    <>
      <header className="border-b border-line bg-white">
        <nav className="mx-auto flex max-w-4xl flex-wrap items-center gap-x-6 gap-y-2 p-4">
          <Link to="/" className="mr-auto text-lg font-bold">Campus Workspace</Link>
          {links.map(([to, label]) => <NavLink key={to} to={to} end className={linkClass}>{label}</NavLink>)}
          {user && <div className="flex w-full items-center justify-end gap-3 text-sm sm:w-auto">
            <span className="break-all">{user.email}</span>
            <Button variant="outline" onClick={() => logout().catch(() => setError('Sign-out failed. Try again.'))}>Sign out</Button>
          </div>}
          {error && <p className="w-full text-danger">{error}</p>}
        </nav>
      </header>
      <main className="mx-auto max-w-4xl p-4 py-8"><Outlet /></main>
    </>
  )
}
