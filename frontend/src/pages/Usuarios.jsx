import { useEffect, useState, useCallback } from 'react'
import api from '../services/api'
import Modal from '../components/Modal'
import Toast from '../components/Toast'

export default function Usuarios() {
  const [items, setItems]   = useState([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal]   = useState(null)
  const [form, setForm]     = useState({ nome: '', email: '' })
  const [editId, setEditId] = useState(null)
  const [toast, setToast]   = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const { data } = await api.get('/api/usuarios')
      setItems(data)
    } catch {
      setToast({ message: 'Erro ao carregar usuários', type: 'error' })
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { load() }, [load])

  const openEdit   = (item) => { setForm({ nome: item.nome, email: item.email }); setEditId(item.id); setModal('edit') }
  const closeModal = () => { setModal(null); setEditId(null) }

  const handleSave = async () => {
    try {
      await api.put(`/api/usuarios/${editId}`, form)
      setToast({ message: 'Usuário atualizado!', type: 'success' })
      closeModal(); load()
    } catch (err) {
      setToast({ message: err.response?.data?.error || 'Erro ao salvar', type: 'error' })
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Remover este usuário?')) return
    try {
      await api.delete(`/api/usuarios/${id}`)
      setToast({ message: 'Usuário removido!', type: 'success' })
      load()
    } catch {
      setToast({ message: 'Erro ao remover', type: 'error' })
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold text-slate-800">Usuários</h2>
          <p className="text-slate-500 text-sm">{items.length} registro(s) — cadastro via tela de registro</p>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20 text-slate-400">Carregando...</div>
      ) : items.length === 0 ? (
        <div className="text-center py-20 text-slate-400">Nenhum usuário encontrado.</div>
      ) : (
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="text-left px-5 py-3 font-medium text-slate-600">ID</th>
                <th className="text-left px-5 py-3 font-medium text-slate-600">Nome</th>
                <th className="text-left px-5 py-3 font-medium text-slate-600">E-mail</th>
                <th className="text-right px-5 py-3 font-medium text-slate-600">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {items.map(item => (
                <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-3 text-slate-400">#{item.id}</td>
                  <td className="px-5 py-3 font-medium text-slate-800">{item.nome}</td>
                  <td className="px-5 py-3 text-slate-500">{item.email}</td>
                  <td className="px-5 py-3 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => openEdit(item)} className="text-xs px-3 py-1 rounded-lg border border-blue-200 text-blue-600 hover:bg-blue-50 transition-colors">Editar</button>
                      <button onClick={() => handleDelete(item.id)} className="text-xs px-3 py-1 rounded-lg border border-red-200 text-red-500 hover:bg-red-50 transition-colors">Remover</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modal && (
        <Modal title="Editar usuário" onClose={closeModal}>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Nome</label>
              <input value={form.nome} onChange={e => setForm({ ...form, nome: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">E-mail</label>
              <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={closeModal} className="flex-1 py-2 rounded-xl border border-slate-200 text-slate-600 text-sm hover:bg-slate-50">Cancelar</button>
              <button onClick={handleSave} className="flex-1 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium">Salvar</button>
            </div>
          </div>
        </Modal>
      )}

      {toast && <Toast {...toast} onClose={() => setToast(null)} />}
    </div>
  )
}
