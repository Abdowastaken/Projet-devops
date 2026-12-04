import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function RouteProtegee({ children }) {
  const { utilisateur, chargement } = useAuth()

  if (chargement) return null
  if (!utilisateur) return <Navigate to="/connexion" replace />
  return children
}
