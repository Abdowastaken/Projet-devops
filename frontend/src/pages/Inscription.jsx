import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import ChampDate from '../components/ChampDate'
import { useAuth } from '../context/AuthContext'

const maintenant = new Date()
const aujourdhui = [
  maintenant.getFullYear(),
  String(maintenant.getMonth() + 1).padStart(2, '0'),
  String(maintenant.getDate()).padStart(2, '0'),
].join('-')

function Erreur({ messages }) {
  if (!messages) return null
  return <p className="erreur">{messages[0]}</p>
}

export default function Inscription() {
  const { inscription } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    nom: '',
    email: '',
    telephone: '',
    cin: '',
    date_naissance: '',
    mot_de_passe: '',
    mot_de_passe_confirmation: '',
  })
  const [erreurs, setErreurs] = useState({})
  const [message, setMessage] = useState('')
  const [envoi, setEnvoi] = useState(false)

  function modifier(e) {
    const { name, value } = e.target
    setForm({ ...form, [name]: name === 'cin' ? value.toUpperCase() : value })
  }

  async function soumettre(e) {
    e.preventDefault()
    setMessage('')

    if (!form.date_naissance) {
      setErreurs({ date_naissance: ['La date de naissance est obligatoire.'] })
      return
    }

    setErreurs({})
    setEnvoi(true)

    try {
      await inscription(form)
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
        <h1>Créer un compte</h1>
        {message && <p className="alerte">{message}</p>}

        <div className="champ">
          <label htmlFor="nom">Nom</label>
          <input id="nom" name="nom" value={form.nom} onChange={modifier} autoComplete="name" required autoFocus />
          <Erreur messages={erreurs.nom} />
        </div>

        <div className="champ">
          <label htmlFor="cin">CIN</label>
          <input id="cin" name="cin" value={form.cin} onChange={modifier} maxLength={20} required />
          <Erreur messages={erreurs.cin} />
        </div>

        <div className="champ">
          <label htmlFor="date_naissance">Date de naissance</label>
          <ChampDate
            id="date_naissance"
            value={form.date_naissance}
            onChange={(date) => setForm({ ...form, date_naissance: date })}
            max={aujourdhui}
          />
          <Erreur messages={erreurs.date_naissance} />
        </div>

        <div className="champ">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" value={form.email} onChange={modifier} autoComplete="email" required />
          <Erreur messages={erreurs.email} />
        </div>

        <div className="champ">
          <label htmlFor="telephone">Téléphone</label>
          <input id="telephone" name="telephone" type="tel" value={form.telephone} onChange={modifier} autoComplete="tel" required />
          <Erreur messages={erreurs.telephone} />
        </div>

        <div className="champ">
          <label htmlFor="mot_de_passe">Mot de passe</label>
          <input
            id="mot_de_passe"
            name="mot_de_passe"
            type="password"
            value={form.mot_de_passe}
            onChange={modifier}
            autoComplete="new-password"
            minLength={8}
            required
          />
          <Erreur messages={erreurs.mot_de_passe} />
        </div>

        <div className="champ">
          <label htmlFor="mot_de_passe_confirmation">Confirmer le mot de passe</label>
          <input
            id="mot_de_passe_confirmation"
            name="mot_de_passe_confirmation"
            type="password"
            value={form.mot_de_passe_confirmation}
            onChange={modifier}
            autoComplete="new-password"
            required
          />
        </div>

        <div className="actions">
          <Link to="/connexion">Déjà inscrit ?</Link>
          <button type="submit" disabled={envoi}>
            {envoi ? 'Inscription…' : "S'inscrire"}
          </button>
        </div>
      </form>
    </div>
  )
}
