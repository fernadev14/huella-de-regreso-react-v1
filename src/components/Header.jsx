import { Link, useNavigate } from 'react-router-dom'
import { auth } from '../lib/firebase'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { useEffect, useState } from 'react'

export default function Header(){
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u))
    return () => unsub()
  }, [])

  const handleLogout = async () => {
    await signOut(auth)
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-30 bg-slate-950/70 backdrop-blur border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img src="/logo.svg" alt="logo" className="w-8 h-8"/>
          <span className="font-semibold tracking-wide">Huella de Regreso</span>
        </Link>
        <nav className="flex items-center gap-3">
          <Link to="/report" className="btn btn-primary">+ Nuevo reporte</Link>
          {user ? (
            <button className="btn" onClick={handleLogout}>Salir</button>
          ) : (
            <Link to="/login" className="btn">Cuenta</Link>
          )}
        </nav>
      </div>
    </header>
  )
}
