import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useState } from 'react'

const nav = [
  { to: '/',         label: 'Dashboard',      icon: '▦' },
  { to: '/carros',   label: 'Carros',         icon: '🚘' },
  { to: '/motos',    label: 'Motos',          icon: '🏍' },
  { to: '/marcas',   label: 'Marcas de Roupa',icon: '🩱' },
  { to: '/usuarios', label: 'Usuários',       icon: '👤' },
]

export default function Layout() {
  const { logout, user } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  const handleLogout = () => { logout(); navigate('/login') }

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Sidebar desktop */}
      <aside className="hidden md:flex flex-col w-60 bg-blue-900 text-white min-h-screen">
        <div className="px-6 py-6 border-b border-blue-800">
          <h1 className="text-xl font-bold tracking-wide">AutoManager</h1>
          <p className="text-blue-300 text-xs mt-1">Painel de controle</p>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {nav.map(({ to, label, icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  isActive
                    ? 'bg-blue-700 text-white font-medium'
                    : 'text-blue-200 hover:bg-blue-800 hover:text-white'
                }`
              }
            >
              <span>{icon}</span>{label}
            </NavLink>
          ))}
        </nav>
        <div className="px-4 py-4 border-t border-blue-800">
          <p className="text-blue-300 text-xs mb-2 truncate">{user?.email || 'usuário'}</p>
          <button
            onClick={handleLogout}
            className="w-full text-left text-sm text-blue-200 hover:text-white transition-colors"
          >
            ↩ Sair
          </button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-30 bg-blue-900 text-white flex items-center justify-between px-4 py-3">
        <h1 className="font-bold text-lg">AutoManager</h1>
        <button onClick={() => setOpen(!open)} className="text-2xl">☰</button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden fixed inset-0 z-40 flex">
          <div className="w-60 bg-blue-900 text-white flex flex-col">
            <div className="px-6 py-6 border-b border-blue-800 flex justify-between items-center">
              <h1 className="text-xl font-bold">AutoManager</h1>
              <button onClick={() => setOpen(false)} className="text-blue-300 text-xl">✕</button>
            </div>
            <nav className="flex-1 px-3 py-4 space-y-1">
              {nav.map(({ to, label, icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                      isActive ? 'bg-blue-700 text-white font-medium' : 'text-blue-200 hover:bg-blue-800'
                    }`
                  }
                >
                  <span>{icon}</span>{label}
                </NavLink>
              ))}
            </nav>
            <div className="px-4 py-4 border-t border-blue-800">
              <button onClick={handleLogout} className="text-sm text-blue-200 hover:text-white">↩ Sair</button>
            </div>
          </div>
          <div className="flex-1 bg-black/40" onClick={() => setOpen(false)} />
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 md:ml-0 mt-14 md:mt-0 p-6 overflow-auto">
        <Outlet />
      </main>
    </div>
  )
}
