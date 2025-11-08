import { useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../lib/firebase'
import { Navigate } from 'react-router-dom'

export default function ProtectedRoute({ children }){
  const [user, setUser] = useState(undefined)

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u))
    return () => unsub()
  }, [])

  if (user === undefined) return <div className="p-6">Cargando...</div>
  if (!user) return <Navigate to="/login" replace />
  return children
}
