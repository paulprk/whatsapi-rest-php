import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import api from '../../utils/api'
import '../../assets/styles/auth.css'

function LoginPage({ onLogin }) {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        //validar antes de llamar a la api que no esten vacios
        if (username.trim() === '' || password.trim() === '') {
            toast.error('Falta username o password')
            return 
        }
        
        try {
            //mandar el pedido y esperar q llegue la respuesta
            const res = await api.post('/login', { username, password })

            //guardar la sesion con el token
            localStorage.setItem('token', res.headers['authorization'])
            localStorage.setItem('usuario', JSON.stringify(res.data.usuario))
            onLogin(res.data.usuario)       //avisar a la app el usuario logueado

            //avisar y vuelve a la pagina principal
            toast.success(' ¡Hola ' + res.data.usuario.nombre + '!')
            navigate('/')

        } catch (err) {
            if(err.response && err.response.status === 401) {
                toast.error('Usuario o contraseña incorrectos')
            } else {
                toast.error('No se pudo iniciar sesion')
            }
        }
    }

    return (
        <main>
            <h2 className="page-title">Login</h2>

            <form className="form" onSubmit={handleSubmit}>
                <label>
                    Username
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                </label>

                <label>
                    Password
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </label>

                <button type="submit">Iniciar Sesion</button>
            </form>
        </main>
    )
}

export default LoginPage