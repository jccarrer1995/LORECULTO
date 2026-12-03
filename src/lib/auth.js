import { useEffect, useState } from 'react'
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore/lite'
import { app, db } from './firebase.js'

// Solo el panel importa este archivo, así la tienda no carga Firebase Auth.
export const auth = getAuth(app)

export const signInWithGoogle = () => signInWithPopup(auth, new GoogleAuthProvider())
export const logOut = () => signOut(auth)

/** Un usuario es administrador si existe admins/{correo} en Firestore (ver firestore.rules). */
async function checkAdmin(user) {
  if (!user?.email) return false
  try {
    const snap = await getDoc(doc(db, 'admins', user.email))
    return snap.exists()
  } catch {
    return false
  }
}

/** Estado de sesión del panel: { status: 'loading' | 'signedOut' | 'denied' | 'admin', user } */
export function useAdminSession() {
  const [session, setSession] = useState({ status: 'loading', user: null })

  useEffect(
    () =>
      onAuthStateChanged(auth, async (user) => {
        if (!user) return setSession({ status: 'signedOut', user: null })
        setSession({ status: 'loading', user })
        const isAdmin = await checkAdmin(user)
        setSession({ status: isAdmin ? 'admin' : 'denied', user })
      }),
    [],
  )

  return session
}
