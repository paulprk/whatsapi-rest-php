import { Link } from 'react-router-dom'
import './NavBarComponent.css'

function NavBarComponent() {
    return (
        <nav className="navbar">
            <Link to="/registro" className="navbar-link">Registro de Usuario</Link>
            <Link to="/login" className="navbar-link">Login</Link>
        </nav>
    )
}

export default NavBarComponent