import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { HomePage } from './pages/HomePage'
import { OfficialQuestionsPage } from './pages/OfficialQuestionsPage'
import { QuizPage } from './pages/QuizPage'
import { ResultsPage } from './pages/ResultsPage'

function detectOfflineReady() {
  return Boolean(window.navigator.serviceWorker?.controller) || window.matchMedia('(display-mode: standalone)').matches
}

export default function App() {
  const [offlineReady, setOfflineReady] = useState(detectOfflineReady)

  useEffect(() => {
    if (!window.navigator.serviceWorker) {
      return
    }

    navigator.serviceWorker.ready
      .then(() => setOfflineReady(true))
      .catch(() => {
        setOfflineReady(false)
      })
  }, [])

  return (
    <BrowserRouter basename="/PassCivic">
      <Routes>
        <Route path="/" element={<HomePage offlineReady={offlineReady} />} />
        <Route path="/official" element={<OfficialQuestionsPage />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/results" element={<ResultsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
