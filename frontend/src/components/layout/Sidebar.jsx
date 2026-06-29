import { NavLink, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import useStore from '../../store/useStore'

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/score', label: 'Score Applicant' },
  { to: '/applicants', label: 'Applicant History' },
]

export default function Sidebar() {
  const logout = useStore((s) => s.logout)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <aside className="w-60 flex-shrink-0 bg-ink border-r border-ruling flex flex-col h-full">
      <div className="px-6 pt-8 pb-6">
        <h1 className="font-serif text-xl text-paper tracking-tight">DhanMitr</h1>
        <div className="mt-2 h-px bg-vermillion w-10" />
      </div>

      <nav className="flex-1 px-3">
        {NAV_ITEMS.map((item, i) => (
          <motion.div
            key={item.to}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05, duration: 0.2 }}
          >
            <NavLink
              to={item.to}
              className={({ isActive }) =>
                `flex items-center px-3 py-2.5 my-0.5 text-sm font-sans transition-colors duration-150 border-l-2 ${
                  isActive
                    ? 'border-vermillion text-paper'
                    : 'border-transparent text-paper/60 hover:text-paper/90'
                }`
              }
            >
              {item.label}
            </NavLink>
          </motion.div>
        ))}
      </nav>

      <div className="px-6 pb-6 flex flex-col gap-2">
        <button
          onClick={handleLogout}
          className="text-left text-xs font-sans text-paper/30 hover:text-paper/50 transition-colors"
        >
          Sign out
        </button>
        <span className="font-mono text-xs text-paper/20">v1.0.0</span>
      </div>
    </aside>
  )
}
