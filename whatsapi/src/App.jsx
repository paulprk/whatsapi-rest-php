import { Routes, Route, useNavigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import HeaderComponent from './components/HeaderComponent'
import FooterComponent from './components/FooterComponent'
import StatPage from './pages/stat/StatPage'
import RegistroPage from './pages/registro/RegistroPage'
import LoginPage from './pages/login/LoginPage'
import NavBarComponent from './components/NavBarComponent'
import { useState } from 'react'
import { toast } from 'react-toastify'
import api from './utils/api'
import EditarUsuarioPage from './pages/editar/EditarUsuarioPage'
import ChatsPage from './pages/chats/ChatsPage'


function App() {
  const guardado = localStorage.getItem('usuario')
  const [usuario, setUsuario] = useState(guardado ? JSON.parse(guardado) : null)
  const navigate = useNavigate()
  
  const handleLogout = async () => {
    try {
      await api.post('/logout')     //la api se encarga de eliminar el tokens de la base
    } catch {
      //si falle pq la api este caida o token vencido igual se cierra la sesion aca
    }
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
    setUsuario(null)  //el NavBar vuelve a sin una sesion
    toast.info('Sesion cerrada')
    navigate('/')
  }

  return (
    <>
      <HeaderComponent />
      <NavBarComponent usuario={usuario} onLogout={handleLogout} />
      <Routes>
        <Route path="/registro" element={<RegistroPage />} />
        <Route path="/login" element={<LoginPage onLogin={setUsuario} />} />
        <Route path="/editar/:id" element={<EditarUsuarioPage usuario={usuario} onActualizar={setUsuario} />} />
        <Route path="/chats" element={<ChatsPage usuario={usuario} />} />
        <Route path="/" element={<StatPage usuario={usuario} />} />
      </Routes>
      <FooterComponent />
      <ToastContainer />
    </>
  )
}

export default App