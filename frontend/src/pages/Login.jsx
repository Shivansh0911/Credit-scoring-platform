import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import useStore from '../store/useStore'
import { Input } from '../components/ui/FormField'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const login = useStore((s) => s.login)
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email || !password) {
      setError('All fields required')
      return
    }
    login()
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-ink flex items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="w-full max-w-sm"
      >
        <div className="mb-8">
          <h1 className="font-serif text-3xl text-paper tracking-tight">DhanMitr</h1>
          <div className="mt-2 h-px bg-vermillion w-10" />
          <p className="mt-4 text-sm font-sans text-paper/50">
            Credit oracle for the underserved. Sign in to continue.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="card p-6 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="label">Email</label>
            <Input
              type="email"
              placeholder="officer@dhanmitr.in"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="label">Password</label>
            <Input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && <p className="text-xs text-vermillion font-sans">{error}</p>}

          <button type="submit" className="btn-primary mt-2 w-full text-center">
            Sign In
          </button>

          <p className="text-xs text-paper/30 text-center font-mono">
            Demo: any email + any password
          </p>
        </form>
      </motion.div>
    </div>
  )
}
