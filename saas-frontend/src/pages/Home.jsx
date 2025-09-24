import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div>
      <h1>Bienvenue — Prototype ComplianceOps</h1>
      <p>Ce prototype permet de simuler l'upload d'un document et la génération d'un rapport simplifié.</p>
      <ul>
        <li>Tester l'upload (factice)</li>
        <li>Voir le tableau de bord</li>
      </ul>
      <Link to="/auth" className="btn">Créer un compte gratuit</Link>
    </div>
  )
}
