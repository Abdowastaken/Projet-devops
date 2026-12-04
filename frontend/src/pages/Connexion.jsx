import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Connexion() {
  const { connexion } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [motDePasse, setMotDePasse] = useState('')
  const [erreurs, setErreurs] = useState({})
  const [message, setMessage] = useState('')
  const [envoi, setEnvoi] = useState(false)

  async function soumettre(e) {
    e.preventDefault()
    setErreurs({})
    setMessage('')
    setEnvoi(true)

    try {
      await connexion(email, motDePasse)
      navigate('/')
    } catch (err) {
      if (err.response?.status === 422) {
        setErreurs(err.response.data.errors ?? {})
      } else {
        setMessage(err.response?.data?.message ?? 'Une erreur est survenue.')
      }
    } finally {
      setEnvoi(false)
    }
  }

  return (
    <div className="page">
      <div className="marque">Immobilier</div>
      <form className="carte" onSubmit={soumettre}>
        <h1>Connexion</h1>
        {message && <p className="alerte">{message}</p>}

        <div className="champ">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
            autoFocus
          />
          {erreurs.email && <p className="erreur">{erreurs.email[0]}</p>}
        </div>

        <div className="champ">
          <label htmlFor="mot_de_passe">Mot de passe</label>
          <input
            id="mot_de_passe"
            type="password"
            value={motDePasse}
            onChange={(e) => setMotDePasse(e.target.value)}
            autoComplete="current-password"
            required
          />
          {erreurs.mot_de_passe && <p className="erreur">{erreurs.mot_de_passe[0]}</p>}
        </div>

        <div className="actions">
          <Link to="/inscription">Pas encore de compte ?</Link>
          <button type="submit" disabled={envoi}>
            {envoi ? 'Connexion…' : 'Se connecter'}
          </button>
        </div>
      </form>
    </div>
  )
}
