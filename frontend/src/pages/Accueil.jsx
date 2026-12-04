import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Accueil() {
  const { utilisateur, deconnexion } = useAuth()
  const navigate = useNavigate()

  async function seDeconnecter() {
    await deconnexion()
    navigate('/connexion')
  }

  return (
    <div className="page">
      <div className="marque">Immobilier</div>
      <div className="carte">
        <h1>Bonjour {utilisateur.nom}</h1>
        <p className="info">Rôle : {utilisateur.role}</p>
        <div className="actions">
          <button onClick={seDeconnecter}>Se déconnecter</button>
        </div>
      </div>
    </div>
  )
}
