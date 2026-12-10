import { Link } from 'react-router-dom'
import '../assets/styles/NavBarComponent.css'

function NavBarComponent({ usuario, onLogout }) {
    return (
        <nav className="navbar">
            {usuario ? (
                <>
                    <span className="navbar-saludo">Hola {usuario.nombre}</span>
                    <Link to="/chats" className='navbar-link'>Mis chats</Link>
                    <Link to={'/editar/' + usuario.id} className="navbar-link">Editar Usuario</Link>
                    <button type="button" className="navbar-boton" onClick={onLogout}>Logout</button>
                </>
            ) : (
                <>
                    <Link to="/registro" className="navbar-link">Registro de usuario</Link>
                    <Link to="/login" className="navbar-link navbar-login">Login</Link>
                </>
            )}
        </nav>
    )
}

export default NavBarComponent