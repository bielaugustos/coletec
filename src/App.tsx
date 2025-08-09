import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'

// Importação dos componentes que serão criados
import Home from './pages/Home'
import CollectionPoints from './pages/CollectionPoints'
import PointDetails from './pages/PointDetails'
import RegisterPoint from './pages/RegisterPoint'
import Header from './components/Header'
import Footer from './components/Footer'

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pontos" element={<CollectionPoints />} />
            <Route path="/pontos/:id" element={<PointDetails />} />
            <Route path="/cadastrar" element={<RegisterPoint />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
