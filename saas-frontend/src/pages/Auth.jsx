import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'

export default function Auth(){
  const [email, setEmail] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e){
    e.preventDefault()
    // NOTE: Ceci est un prototype front uniquement.
    // On simule la création d'un compte puis on redirige vers le dashboard.
    navigate('/dashboard')
  }

  return (
    <div className="card">
      <h2>Inscription / Connexion</h2>
      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="ton@email.com" />
        <button className="btn" type="submit">Continuer</button>
      </form>
      <p className="muted">Prototype : pas de mot de passe. L'intégration auth se fera plus tard (Supabase/Clerk).</p>
    </div>
  )
}
