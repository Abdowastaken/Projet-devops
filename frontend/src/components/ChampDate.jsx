import { useEffect, useRef, useState } from 'react'

const MOIS = [
  'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
  'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre',
]
const JOURS = ['Lu', 'Ma', 'Me', 'Je', 'Ve', 'Sa', 'Di']
const ANNEE_MIN = 1900

// Les dates sont manipulées au format 'AAAA-MM-JJ', celui attendu par l'API.
function versIso(annee, mois, jour) {
  return `${annee}-${String(mois + 1).padStart(2, '0')}-${String(jour).padStart(2, '0')}`
}

function lireIso(iso) {
  const [annee, mois, jour] = iso.split('-').map(Number)
  return { annee, mois: mois - 1, jour }
}

function aujourdhuiIso() {
  const d = new Date()
  return versIso(d.getFullYear(), d.getMonth(), d.getDate())
}

export default function ChampDate({ id, value, onChange, max }) {
  const [ouvert, setOuvert] = useState(false)
  const [vue, setVue] = useState(null)
  const [aujourdhui, setAujourdhui] = useState('')
  const conteneur = useRef(null)

  useEffect(() => {
    if (!ouvert) return

    function clicExterieur(e) {
      if (!conteneur.current.contains(e.target)) setOuvert(false)
    }
    function touche(e) {
      if (e.key === 'Escape') setOuvert(false)
    }

    document.addEventListener('mousedown', clicExterieur)
    document.addEventListener('keydown', touche)
    return () => {
      document.removeEventListener('mousedown', clicExterieur)
      document.removeEventListener('keydown', touche)
    }
  }, [ouvert])

  function basculer() {
    if (ouvert) {
      setOuvert(false)
      return
    }
    const jour = aujourdhuiIso()
    const { annee, mois } = lireIso(value || max || jour)
    setAujourdhui(jour)
    setVue({ annee, mois })
    setOuvert(true)
  }

  function choisir(jour) {
    onChange(versIso(vue.annee, vue.mois, jour))
    setOuvert(false)
  }

  function changerMois(decalage) {
    const date = new Date(vue.annee, vue.mois + decalage, 1)
    setVue({ annee: date.getFullYear(), mois: date.getMonth() })
  }

  const limite = max ? lireIso(max) : null
  const anneeMax = limite ? limite.annee : Number(aujourdhui.slice(0, 4)) + 10
  const annees = []
  for (let a = anneeMax; a >= ANNEE_MIN; a--) annees.push(a)

  let cases = []
  let precedentDesactive = false
  let suivantDesactive = false
  if (vue) {
    const decalage = (new Date(vue.annee, vue.mois, 1).getDay() + 6) % 7
    const nbJours = new Date(vue.annee, vue.mois + 1, 0).getDate()
    cases = [...Array(decalage).fill(null), ...Array.from({ length: nbJours }, (_, i) => i + 1)]
    precedentDesactive = vue.annee === ANNEE_MIN && vue.mois === 0
    suivantDesactive = limite && vue.annee === limite.annee && vue.mois >= limite.mois
  }

  const affichage = value ? value.split('-').reverse().join('/') : 'jj/mm/aaaa'

  return (
    <div className="date" ref={conteneur}>
      <button
        type="button"
        id={id}
        className="champ-date"
        onClick={basculer}
        aria-haspopup="dialog"
        aria-expanded={ouvert}
      >
        <span className={value ? '' : 'vide'}>{affichage}</span>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
        </svg>
      </button>

      {ouvert && vue && (
        <div className="calendrier" role="dialog" aria-label="Choisir une date">
          <div className="calendrier-entete">
            <button
              type="button"
              className="calendrier-nav"
              onClick={() => changerMois(-1)}
              disabled={precedentDesactive}
              aria-label="Mois précédent"
            >
              ‹
            </button>
            <select
              value={vue.mois}
              onChange={(e) => setVue({ ...vue, mois: Number(e.target.value) })}
              aria-label="Mois"
            >
              {MOIS.map((nom, i) => (
                <option key={nom} value={i} disabled={limite && vue.annee === limite.annee && i > limite.mois}>
                  {nom}
                </option>
              ))}
            </select>
            <select
              value={vue.annee}
              onChange={(e) => {
                const annee = Number(e.target.value)
                const mois = limite && annee === limite.annee ? Math.min(vue.mois, limite.mois) : vue.mois
                setVue({ annee, mois })
              }}
              aria-label="Année"
            >
              {annees.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
            <button
              type="button"
              className="calendrier-nav"
              onClick={() => changerMois(1)}
              disabled={suivantDesactive}
              aria-label="Mois suivant"
            >
              ›
            </button>
          </div>

          <div className="calendrier-grille">
            {JOURS.map((j) => (
              <span key={j} className="calendrier-jour-semaine">
                {j}
              </span>
            ))}
            {cases.map((jour, i) => {
              if (!jour) return <span key={`vide-${i}`} />
              const iso = versIso(vue.annee, vue.mois, jour)
              const classes = ['calendrier-jour']
              if (iso === value) classes.push('selectionne')
              if (iso === aujourdhui) classes.push('aujourdhui')
              return (
                <button
                  key={iso}
                  type="button"
                  className={classes.join(' ')}
                  onClick={() => choisir(jour)}
                  disabled={max && iso > max}
                  aria-pressed={iso === value}
                >
                  {jour}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
