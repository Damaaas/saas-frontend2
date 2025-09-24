import React, {useState} from 'react'

export default function Dashboard(){
  const [file, setFile] = useState(null)
  const [report, setReport] = useState(null)

  function handleUpload(e){
    const f = e.target.files[0]
    setFile(f ? f.name : null)
    // Simulate a simple "report" response from backend
    setReport({
      title: 'Rapport simplifié (prototype)',
      summary: 'Document analysé — sections trouvées : politique de confidentialité, procédure incident.',
      recommendations: [
        'Ajouter un responsable de traitement (DPO si nécessaire).',
        'Mettre à jour la procédure de sauvegarde hebdomadaire.'
      ]
    })
  }

  return (
    <div>
      <h2>Dashboard</h2>
      <div className="card">
        <h3>Upload d'un document</h3>
        <input type="file" onChange={handleUpload} />
        {file && <p>Fichier : <strong>{file}</strong></p>}
      </div>

      {report && (
        <div className="card">
          <h3>{report.title}</h3>
          <p>{report.summary}</p>
          <h4>Recommandations</h4>
          <ul>
            {report.recommendations.map((r,i)=>(<li key={i}>{r}</li>))}
          </ul>
        </div>
      )}

      {!report && <p className="muted">Téléverse un document pour simuler l'analyse IA (prototype front seulement).</p>}
    </div>
  )
}
