import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'

const cards = [
  { label: 'Carros',          to: '/carros',   endpoint: '/api/carros',   icon: '🚗', color: 'bg-blue-50 border-blue-200 text-blue-700' },
  { label: 'Motos',           to: '/motos',    endpoint: '/api/motos',    icon: '🏍', color: 'bg-indigo-50 border-indigo-200 text-indigo-700' },
  { label: 'Marcas de Roupa', to: '/marcas',   endpoint: '/api/marcas',   icon: '👕', color: 'bg-sky-50 border-sky-200 text-sky-700' },
  { label: 'Usuários',        to: '/usuarios', endpoint: '/api/usuarios', icon: '👤', color: 'bg-slate-50 border-slate-200 text-slate-700' },
]

export default function Dashboard() {
  const [counts, setCounts] = useState({})

  useEffect(() => {
    cards.forEach(async ({ endpoint, label }) => {
      try {
        const { data } = await api.get(endpoint)
        setCounts(prev => ({ ...prev, [label]: data.length }))
      } catch {
        setCounts(prev => ({ ...prev, [label]: '—' }))
      }
    })
  }, [])

  return (
    <div>
      <h2 className="text-2xl font-semibold text-slate-800 mb-1">Dashboard</h2>
      <p className="text-slate-500 text-sm mb-8">Visão geral do sistema</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {cards.map(({ label, to, icon, color }) => (
          <Link
            key={label}
            to={to}
            className={`border rounded-2xl p-6 flex flex-col gap-3 hover:shadow-md transition-shadow ${color}`}
          >
            <span className="text-3xl">{icon}</span>
            <div>
              <p className="text-3xl font-bold">{counts[label] ?? '...'}</p>
              <p className="text-sm font-medium mt-0.5">{label}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-10 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
        <h3 className="font-semibold text-slate-700 mb-3">Acesso rápido</h3>
        <div className="flex flex-wrap gap-3">
          {cards.map(({ label, to, icon }) => (
            <Link
              key={label}
              to={to}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-xl transition-colors"
            >
              {icon} {label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
