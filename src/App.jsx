import { LanguageProvider } from './contexts/LanguageContext'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import CompactPortfolio from './portfolio/compact/CompactPortfolio.jsx'

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route path="*" element={<CompactPortfolio />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  )
}

export default App
