import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { validarEdicion } from '../../utils/validaciones'
import api from '../../utils/api'
import '../../assets/styles/auth.css'

function EditarUsuarioPage({ usuario, onActualizar }) {
    const { id } = useParams()
    const navigate = useNavigate()

    const [nombre, setNombre] = useState('')
    const [esPublico, setEsPublico] = useState(false)
    const [password, setPassword] = useState('')
    const [repetir, setRepetir] = useState('')
    const [cargando, setCargando] = useState(true)
    const [errores, setErrores] = useState({})

    useEffect(() => {
        const cargar = async () => {
            try {
                const res = await api.get('/usuarios/' + id)
                setNombre(res.data.nombre)
                setEsPublico(Number(res.data.es_publico) === 1)
            } catch {
                toast.error('No se pudieron cargar los datos del usuario')
                navigate('/')
            } finally {
                setCargando(false)
            }
        }
        cargar()
    }, [id, navigate])

    if (cargando) {
        return <main><p>Cargando...</p></main>
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        //validaciones en react
        const erroresFront = validarEdicion({ nombre, password, repetir })
        setErrores(erroresFront)
        if (Object.keys(erroresFront).length > 0) {
            toast.error('Revisar los datos del formulario')
            return
        }

        //armar lo q mandamos, la password solo si se modifico
        const datos = { nombre: nombre, es_publico: esPublico }
        if (password !== '') {
            datos.password = password;
        }

        try {
            await api.put('/usuarios/' + id, datos)
            toast.success('Datos actualizados')
            setPassword('')
            setRepetir('')

            //si se edito a si mismo, editar el nombre del NavBar
            if (usuario && String(usuario.id) === id) {
                const actualizado = { ...usuario, nombre: nombre }
                localStorage.setItem('usuario', JSON.stringify(actualizado))
                onActualizar(actualizado)
            }
        } catch (err) {
            if (err.response && err.response.data) {
                setErrores(err.response.data)
                toast.error('No se pudo guardar')
            } else {
                toast.error('No se pudo conectar con la API')
            }
        }
    }

    return (
        <main>
            <h2 className="page-title">Editar Usuario</h2>

            <form className="form" onSubmit={handleSubmit}>
                <label>
                    Nombre
                    <input 
                        type="text"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                    />
                    {errores.nombre && <p className="error">{errores.nombre}</p>}
                </label>

                <label className="form-check">
                    <input
                        type="checkbox"
                        checked={esPublico}
                        onChange={(e) => setEsPublico(e.target.checked)}
                    />
                    Perfil Público
                </label>
                {errores.es_publico && <p className="error">{errores.es_publico}</p>}

                <label>
                    Contraseña
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    {errores.password && <p className="error">{errores.password}</p>}
                </label>

                <label>
                    Repetir Contraseña
                    <input
                        type="password"
                        value={repetir}
                        onChange={(e) => setRepetir(e.target.value)}
                    />
                    {errores.repetir && <p className="error">{errores.repetir}</p>}
                </label>

                <button type="submit">Guardar cambios</button>
            </form>
        </main>
    )
}
export default EditarUsuarioPage