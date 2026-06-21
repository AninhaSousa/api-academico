import { useEffect, useState, useCallback } from 'react'
import api from '../services/api'
import Modal from '../components/Modal'
import Toast from '../components/Toast'

const empty = { nome: '', pais: '', segmento: '', fundacao: '' }

export default function Marcas() {
  const [items, setItems]   = useState([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal]   = useState(null)
  const [form, setForm]     = useState(empty)
  const [editId, setEditId] = useState(null)
  const [toast, setToast]   = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const { data } = await api.get('/api/marcas')
      setItems(data)
    } catch {
      setToast({ message: 'Erro ao carregar marcas', type: 'error' })
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { load() }, [load])

  const openCreate = () => { setForm(empty); setModal('create') }
  const openEdit   = (item) => {
    setForm({ nome: item.nome, pais: item.pais, segmento: item.segmento || '', fundacao: item.fundacao || '' })
    setEditId(item._id); setModal('edit')
  }
  const closeModal = () => { setModal(null); setEditId(null) }

  const handleSave = async () => {
    try {
      const payload = { ...form, fundacao: form.fundacao ? Number(form.fundacao) : undefined }
      if (modal === 'create') {
        await api.post('/api/marcas', payload)
        setToast({ message: 'Marca criada com sucesso!', type: 'success' })
      } else {
        await api.put(`/api/marcas/${editId}`, payload)
        setToast({ message: 'Marca atualizada!', type: 'success' })
      }
      closeModal(); load()
    } catch (err) {
      setToast({ message: err.response?.data?.error || 'Erro ao salvar', type: 'error' })
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Remover esta marca?')) return
    try {
      await api.delete(`/api/marcas/${id}`)
      setToast({ message: 'Marca removida!', type: 'success' })
      load()
    } catch {
      setToast({ message: 'Erro ao remover', type: 'error' })
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold text-slate-800">Marcas de Roupa</h2>
          <p className="text-slate-500 text-sm">{items.length} registro(s)</p>
        </div>
        <button onClick={openCreate} className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition-colors">
          + Nova marca
        </button>
      </div>

      {loading ? (
        <div className="text-center py-20 text-slate-400">Carregando...</div>
      ) : items.length === 0 ? (
        <div className="text-center py-20 text-slate-400">Nenhuma marca cadastrada ainda.</div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {items.map(item => (
            <div key={item._id} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-slate-800">{item.nome}</p>
                  <p className="text-sm text-slate-500 mt-0.5">
                    {item.pais}{item.segmento ? ` · ${item.segmento}` : ''}{item.fundacao ? ` · ${item.fundacao}` : ''}
                  </p>
                </div>
                <span className="text-2xl">👕</span>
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
        <Modal title={modal === 'create' ? 'Nova marca' : 'Editar marca'} onClose={closeModal}>
          <div className="space-y-3">
            {[['nome','Nome'],['pais','País'],['segmento','Segmento']].map(([f, l]) => (
              <div key={f}>
                <label className="block text-sm font-medium text-slate-700 mb-1">{l}</label>
                <input value={form[f]} onChange={e => setForm({ ...form, [f]: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder={l} />
              </div>
            ))}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Ano de fundação</label>
              <input type="number" value={form.fundacao} onChange={e => setForm({ ...form, fundacao: e.target.value })}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="1964" />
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
