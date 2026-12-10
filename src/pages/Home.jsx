import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/AuthContext'
export default function Home() {
  const { user } = useAuth()
  return (
    <section className="rounded-lg bg-brand px-6 py-14 text-white sm:px-12">
      <h1 className="max-w-xl text-4xl font-bold sm:text-5xl">Your private notes, on campus and off.</h1>
      <p className="mt-4 max-w-lg">Campus Workspace gives students with a verified ac.bd email a personal place to write, edit and keep notes.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        {user ? <Button asChild variant="outline" className="text-ink"><Link to="/dashboard">Open dashboard</Link></Button> : <>
          <Button asChild variant="outline" className="text-ink"><Link to="/login">Sign in</Link></Button>
          <Button asChild className="border border-white"><Link to="/register">Create account</Link></Button>
        </>}
      </div>
    </section>
  )
}
