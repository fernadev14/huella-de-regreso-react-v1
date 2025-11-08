import { useEffect, useMemo, useState } from 'react'
import { db, auth } from '../lib/firebase'
import { collection, onSnapshot, orderBy, query, getDocs, updateDoc, deleteDoc, doc, limit } from 'firebase/firestore'
import ReportCard from '../components/ReportCard.jsx'

export default function Home(){
  const [items, setItems] = useState([])
  const [city, setCity] = useState('')
  const [hood, setHood] = useState('')

  useEffect(() => {
    const q = query(collection(db, 'reports'), orderBy('createdAt', 'desc'), limit(100))
    const unsub = onSnapshot(q, (snap) => {
      const rows = snap.docs.map(d => ({ id: d.id, ...d.data() }))
      setItems(rows)
    })
    return () => unsub()
  }, [])

  const filtered = useMemo(() => {
    const c = city.trim().toLowerCase()
    const h = hood.trim().toLowerCase()
    return items.filter(r => {
      const rc = (r.city || '').toLowerCase()
      const rh = (r.neighborhood || '').toLowerCase()
      return (c ? rc.includes(c) : true) && (h ? rh.includes(h) : true)
    })
  }, [items, city, hood])

  const handleEdit = async (item) => {
    const desc = prompt('Editar descripción', item.description || '')
    if(desc === null) return
    await updateDoc(doc(db, 'reports', item.id), { description: desc })
    alert('Actualizado')
  }

  const handleDelete = async (item) => {
    if(!confirm('¿Eliminar este reporte?')) return
    await deleteDoc(doc(db, 'reports', item.id))
  }

  const user = auth.currentUser

  return (
    <section className="space-y-4">
      <div className="card p-4">
        <div className="flex flex-col md:flex-row md:items-end gap-3">
          <div className="flex-1">
            <label className="label">Ciudad</label>
            <input className="input" value={city} onChange={e=>setCity(e.target.value)} placeholder="Ej: Medellín"/>
          </div>
          <div className="flex-1">
            <label className="label">Barrio</label>
            <input className="input" value={hood} onChange={e=>setHood(e.target.value)} placeholder="Ej: Laureles"/>
          </div>
          <div className="flex gap-2">
            <button className="btn btn-primary" onClick={()=>{ /* filtering is reactive */ }}>Aplicar</button>
            <button className="btn" onClick={()=>{ setCity(''); setHood('') }}>Limpiar</button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((it) => (
          <ReportCard
            key={it.id}
            item={it}
            onEdit={handleEdit}
            onDelete={handleDelete}
            isOwner={user && user.uid === it.ownerUid}
          />
        ))}
        {filtered.length === 0 && (
          <div className="text-slate-400">No hay resultados con el filtro actual.</div>
        )}
      </div>
    </section>
  )
}
