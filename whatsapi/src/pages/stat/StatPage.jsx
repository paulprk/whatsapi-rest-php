import '../../assets/styles/auth.css'
import { useState, useEffect } from 'react'
import api from '../../utils/api'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import '../../assets/styles/stat.css'


function StatPage({ usuario }) {
    const [usuarios, setUsuarios] = useState([])
    const [busqueda, setBusqueda] = useState('')
    const [orden, setOrden] = useState('asc')
    const [pagina, setPagina] = useState(1)
    const [total, setTotal] = useState(0)
    const limite = 5
    const esAdmin = usuario && usuario.is_admin == 1
    const navigate = useNavigate()

    const handleZ = (idUsuario) => {
        if (usuario) {
            navigate('/chats?usuario=' + idUsuario)
        } else {
            navigate('/login')
        }
    }

    useEffect(() => {
        const cargar = async () => {
            try {
                const res = await api.get('/usuarios', {
                    params: {
                        search: busqueda,
                        order: orden,
                        limit: limite,
                        offset: (pagina - 1) * limite
                    }
                })
                setUsuarios(res.data.usuarios)
                setTotal(res.data.total)
            } catch {
                toast.error('No se pudo cargar los usuarios')
            }
        }
        cargar()
    }, [busqueda, orden, pagina, usuario])

    const totalPaginas = Math.max(1, Math.ceil(total / limite))
    return (
        <main>
            <h2 className="page-title">Usuarios</h2>

            <div className="filtros">
                <input className="busqueda"
                    type="text"
                    placeholder="Buscar usuario..."
                    value={busqueda}
                    onChange={(e) => { setBusqueda(e.target.value); setPagina(1) }}
                />

                <select className="orden" value={orden} onChange={(e) => { setOrden(e.target.value); setPagina(1) }}>
                    <option value="asc">A - Z</option>
                    <option value="desc">Z - A</option>
                </select>
            </div>

            <table>
                <thead>
                    <tr>
                        <th>Nombre</th>
                        {esAdmin && <th>Chats</th>}
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {usuarios.map((u) => (
                        <tr key={u.id} className={u.es_publico == 1 ? '' : 'fila-privada'}>
                            <td>
                                {u.nombre} {u.is_admin == 1 && <span className="medalla">🏅</span>}
                            </td>
                            {esAdmin && <td>{u.cantidad_chats}</td>}
                            <td>
                                <button className="chat" onClick={() => handleZ(u.id)}>
                                    {usuario ? 'Chatear' : 'Iniciar sesión para chatear'}
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {usuarios.length === 0 && <p>No se encontraron usuarios</p>}

            <div className="paginacion">
                <button disabled={pagina === 1} onClick={() => setPagina(pagina - 1)}>Anterior</button>
                <span>Página {pagina} de {totalPaginas}</span>
                <button disabled={pagina >= totalPaginas} onClick={() => setPagina(pagina + 1)}>Siguiente</button>
            </div>

        </main>
    )
}

export default StatPage