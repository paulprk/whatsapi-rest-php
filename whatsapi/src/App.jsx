import { Routes, Route } from 'react-router-dom'
import HeaderComponent from './components/HeaderComponent'
import FooterComponent from './components/FooterComponent'
import StatPage from './pages/stat/StatPage'
import RegistroPage from './pages/registro/RegistroPage'
import LoginPage from './pages/login/LoginPage'
import NavBarComponent from './components/NavBarComponent'


function App() {
  return (
    <>
      <HeaderComponent />
      <NavBarComponent />
      <Routes>
        <Route path="/" element={<StatPage />} />
        <Route path="/registro" element={<RegistroPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
      <FooterComponent />
    </>
  )
}

export default App