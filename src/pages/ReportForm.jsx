import { useState } from 'react'
import { db, auth } from '../lib/firebase'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { useNavigate } from 'react-router-dom'

export default function ReportForm(){
  const [form, setForm] = useState({
    type: 'perdida',
    petName: '',
    city: '',
    neighborhood: '',
    photoUrl: '',
    description: '',
    contactPhone: '',
    contactEmail: ''
  })
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const update = (k, v) => setForm(prev => ({...prev, [k]: v}))

  const handleSave = async () => {
    const user = auth.currentUser
    if(!user){ alert('Debes iniciar sesión'); return }
    try{
      setLoading(true)
      await addDoc(collection(db, 'reports'), {
        ...form,
        ownerUid: user.uid,
        createdAt: serverTimestamp()
      })
      alert('Publicado con éxito')
      navigate('/')
    }catch(e){
      alert(e.message)
    }finally{
      setLoading(false)
    }
  }

  return (
    <section className="max-w-3xl mx-auto">
      <div className="card p-6 mt-6">
        <h1 className="text-xl font-semibold mb-4">Publicar reporte</h1>

        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-12 md:col-span-4">
            <label className="label">Tipo de reporte</label>
            <select className="input" value={form.type} onChange={e=>update('type', e.target.value)}>
              <option value="perdida">Perdida</option>
              <option value="encontrada">Encontrada</option>
            </select>
          </div>
          <div className="col-span-12 md:col-span-4">
            <label className="label">Nombre de la mascota</label>
            <input className="input" value={form.petName} onChange={e=>update('petName', e.target.value)} placeholder="Ej: Luna"/>
          </div>
          <div className="col-span-12 md:col-span-4">
            <label className="label">Ciudad</label>
            <input className="input" value={form.city} onChange={e=>update('city', e.target.value)} placeholder="Ej: Bogotá"/>
          </div>
          <div className="col-span-12 md:col-span-6">
            <label className="label">Barrio</label>
            <input className="input" value={form.neighborhood} onChange={e=>update('neighborhood', e.target.value)} placeholder="Ej: Chapinero"/>
          </div>
          <div className="col-span-12 md:col-span-6">
            <label className="label">Foto (URL pública)</label>
            <input className="input" value={form.photoUrl} onChange={e=>update('photoUrl', e.target.value)} placeholder="https://..."/>
          </div>
          <div className="col-span-12">
            <label className="label">Descripción</label>
            <textarea className="input min-h-[120px]" value={form.description} onChange={e=>update('description', e.target.value)} placeholder="Color, tamaño, fecha/hora, señas particulares..."></textarea>
          </div>
          <div className="col-span-12 md:col-span-6">
            <label className="label">Teléfono de contacto</label>
            <input className="input" value={form.contactPhone} onChange={e=>update('contactPhone', e.target.value)} placeholder="+57 3xx xxx xxxx"/>
          </div>
          <div className="col-span-12 md:col-span-6">
            <label className="label">Correo de contacto</label>
            <input className="input" value={form.contactEmail} onChange={e=>update('contactEmail', e.target.value)} placeholder="nombre@correo.com"/>
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <button className="btn btn-primary" disabled={loading} onClick={handleSave}>Publicar</button>
          <button className="btn" onClick={()=>navigate('/')}>Cancelar</button>
        </div>
      </div>
    </section>
  )
}
