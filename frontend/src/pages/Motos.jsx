import { useEffect, useState, useCallback } from 'react'
import api from '../services/api'
import Modal from '../components/Modal'
import Toast from '../components/Toast'

const empty = { marca: '', modelo: '', ano: '', cilindrada: '', cor: '' }

export default function Motos() {
  const [items, setItems]   = useState([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal]   = useState(null)
  const [form, setForm]     = useState(empty)
  const [editId, setEditId] = useState(null)
  const [toast, setToast]   = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const { data } = await api.get('/api/motos')
      setItems(data)
    } catch {
      setToast({ message: 'Erro ao carregar motos', type: 'error' })
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { load() }, [load])

  const openCreate = () => { setForm(empty); setModal('create') }
  const openEdit   = (item) => {
    setForm({ marca: item.marca, modelo: item.modelo, ano: item.ano, cilindrada: item.cilindrada || '', cor: item.cor || '' })
    setEditId(item._id); setModal('edit')
  }
  const closeModal = () => { setModal(null); setEditId(null) }

  const handleSave = async () => {
    try {
      const payload = { ...form, ano: Number(form.ano), cilindrada: form.cilindrada ? Number(form.cilindrada) : undefined }
      if (modal === 'create') {
        await api.post('/api/motos', payload)
        setToast({ message: 'Moto criada com sucesso!', type: 'success' })
      } else {
        await api.put(`/api/motos/${editId}`, payload)
        setToast({ message: 'Moto atualizada!', type: 'success' })
      }
      closeModal(); load()
    } catch (err) {
      setToast({ message: err.response?.data?.error || 'Erro ao salvar', type: 'error' })
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Remover esta moto?')) return
    try {
      await api.delete(`/api/motos/${id}`)
      setToast({ message: 'Moto removida!', type: 'success' })
      load()
    } catch {
      setToast({ message: 'Erro ao remover', type: 'error' })
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold text-slate-800">Motos</h2>
          <p className="text-slate-500 text-sm">{items.length} registro(s)</p>
        </div>
        <button onClick={openCreate} className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition-colors">
          + Nova moto
        </button>
      </div>

      {loading ? (
        <div className="text-center py-20 text-slate-400">Carregando...</div>
      ) : items.length === 0 ? (
        <div className="text-center py-20 text-slate-400">Nenhuma moto cadastrada ainda.</div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {items.map(item => (
            <div key={item._id} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-slate-800">{item.marca} {item.modelo}</p>
                  <p className="text-sm text-slate-500 mt-0.5">
                    {item.ano}{item.cilindrada ? ` · ${item.cilindrada}cc` : ''}{item.cor ? ` · ${item.cor}` : ''}
                  </p>
                </div>
                <span className="text-2xl">🏍</span>
              </div>
              <div className="flex gap-2 mt-4">
                <button onClick={() => openEdit(item)} className="flex-1 text-sm py-1.5 rounded-lg border border-blue-200 text-blue-600 hover:bg-blue-50 transition-colors">Editar</button>
                <button onClick={() => handleDelete(item._id)} className="flex-1 text-sm py-1.5 rounded-lg border border-red-200 text-red-500 hover:bg-red-50 transition-colors">Remover</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modal && (
        <Modal title={modal === 'create' ? 'Nova moto' : 'Editar moto'} onClose={closeModal}>
          <div className="space-y-3">
            {[['marca','Marca'],['modelo','Modelo'],['cor','Cor']].map(([f, l]) => (
              <div key={f}>
                <label className="block text-sm font-medium text-slate-700 mb-1">{l}</label>
                <input value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder={l} />
              </div>
            ))}
            {[['ano','Ano','2022'],['cilindrada','Cilindrada (cc)','500']].map(([f, l, ph]) => (
              <div key={f}>
                <label className="block text-sm font-medium text-slate-700 mb-1">{l}</label>
                <input type="number" value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder={ph} />
              </div>
            ))}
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
