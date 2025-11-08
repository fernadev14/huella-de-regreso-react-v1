import { useState } from 'react'
import { auth, provider } from '../lib/firebase'
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup } from 'firebase/auth'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleLogin = async () => {
    try{
      setLoading(true)
      await signInWithEmailAndPassword(auth, email, pass)
      navigate('/')
    }catch(e){
      alert(e.message)
    }finally{
      setLoading(false)
    }
  }
  const handleSignup = async () => {
    try{
      setLoading(true)
      await createUserWithEmailAndPassword(auth, email, pass)
      navigate('/')
    }catch(e){
      alert(e.message)
    }finally{
      setLoading(false)
    }
  }
  const handleGoogle = async () => {
    try{
      setLoading(true)
      await signInWithPopup(auth, provider)
      navigate('/')
    }catch(e){
      alert(e.message)
    }finally{
      setLoading(false)
    }
  }

  return (
    <section className="max-w-xl mx-auto">
      <div className="card p-6 mt-6">
        <h1 className="text-xl font-semibold mb-4">Acceso</h1>
        <label className="label">Correo</label>
        <input className="input mb-3" type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="tu@correo.com"/>
        <label className="label">Contraseña</label>
        <input className="input mb-4" type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="********"/>

        <div className="flex gap-2">
          <button className="btn btn-primary" disabled={loading} onClick={handleLogin}>Ingresar</button>
          <button className="btn" disabled={loading} onClick={handleSignup}>Crear cuenta</button>
          <button className="btn" disabled={loading} onClick={handleGoogle}>Google</button>
        </div>
      </div>
    </section>
  )
}
