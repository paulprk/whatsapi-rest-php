import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { validarRegistro } from '../../utils/validaciones'
import api from '../../utils/api'
import '../../assets/styles/auth.css'

function RegistroPage() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [nombre, setNombre] = useState('')
    const [errores, setErrores] = useState({})
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()

        //validar en react
        const erroresFont = validarRegistro({ username, nombre, password })
        setErrores(erroresFont)
        if (Object.keys(erroresFont).length > 0) {
            toast.error('Revisar los datos del formulario')
            return
        }

        try {
            //mandar a la api
            await api.post('/usuarios', { username, nombre, password })
            toast.success('Usuario creado: ya puedes iniciar sesion')
            navigate('/login')
        } catch (err) {
            //errores de api
            if (err.response && err.response.data) {
                setErrores(err.response.data)
                toast.error('No se pudo registrar')
            } else {
                toast.error('No se pudo conectar con la API')
            }
        }
    }

    return (
        <main>
            <h2 className="page-title">Registro de Usuario</h2>

            <form className="form" onSubmit={handleSubmit}>
                <label>
                    Username
                    <input 
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    {errores.username && <p className="error">{errores.username}</p>}
                </label>

                <label>
                    Nombre
                    <input 
                        type="text"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                    />
                    {errores.nombre && <p className="error">{errores.nombre}</p>}
                </label>

                <label>
                    Contraseña
                    <input 
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    {errores.password && <p className="error">{errores.password}</p>}
                </label>

                <button type="submit">Registrarse</button>
            </form>
        </main>
    )
}

export default RegistroPage