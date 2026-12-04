import { createContext, useContext, useEffect, useState } from 'react'
import api from '../api/axios'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [utilisateur, setUtilisateur] = useState(null)
  const [chargement, setChargement] = useState(true)

  useEffect(() => {
    api
      .get('/utilisateur')
      .then((reponse) => setUtilisateur(reponse.data))
      .catch(() => setUtilisateur(null))
      .finally(() => setChargement(false))
  }, [])

  async function inscription(donnees) {
    await api.get('/csrf')
    const reponse = await api.post('/inscription', donnees)
    setUtilisateur(reponse.data)
  }

  async function connexion(email, mot_de_passe) {
    await api.get('/csrf')
    const reponse = await api.post('/connexion', { email, mot_de_passe })
    setUtilisateur(reponse.data)
  }

  async function deconnexion() {
    await api.post('/deconnexion')
    setUtilisateur(null)
  }

  return (
    <AuthContext.Provider value={{ utilisateur, chargement, inscription, connexion, deconnexion }}>
      {children}
    </AuthContext.Provider>
  )
}

// oxlint-disable-next-line react/only-export-components
export function useAuth() {
  return useContext(AuthContext)
}
