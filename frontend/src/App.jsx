import { Navigate, Route, Routes } from 'react-router-dom'
import RouteProtegee from './components/RouteProtegee'
import { useAuth } from './context/AuthContext'
import Accueil from './pages/Accueil'
import Connexion from './pages/Connexion'
import Inscription from './pages/Inscription'

function RouteInvite({ children }) {
  const { utilisateur, chargement } = useAuth()

  if (chargement) return null
  if (utilisateur) return <Navigate to="/" replace />
  return children
}

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <RouteProtegee>
            <Accueil />
          </RouteProtegee>
        }
      />
      <Route
        path="/connexion"
        element={
          <RouteInvite>
            <Connexion />
          </RouteInvite>
        }
      />
      <Route
        path="/inscription"
        element={
          <RouteInvite>
            <Inscription />
          </RouteInvite>
        }
      />
    </Routes>
  )
}
