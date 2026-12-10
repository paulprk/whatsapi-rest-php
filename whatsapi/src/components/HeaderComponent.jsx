import { Link } from 'react-router-dom'
import logo from '../assets/images/logo.png'
import '../assets/styles/HeaderComponent.css'

function HeaderComponent() {
    return (
        <header className="header">
            <Link to="/" className="header-link">
                <img src={logo} alt="logo whatsapp" className="header-logo" />
                <h1 className="header-titulo">whatsapi</h1>
            </Link>
        </header>
    )
}

export default HeaderComponent