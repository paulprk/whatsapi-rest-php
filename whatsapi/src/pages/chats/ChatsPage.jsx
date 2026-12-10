import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import api from '../../utils/api'
import '../../assets/styles/chats.css'

const obtenerOtroId = (chat, usuarioId) => {
    if (!chat) return null
    if (chat.esNuevo) return chat.otroId
    if (Number(chat.creado_por) === Number(usuarioId)) {
        return Number(chat.usuario_id)
    }
    return Number(chat.creado_por)
}

function ChatsPage({ usuario }) {
    const navigate = useNavigate()
    const [params] = useSearchParams()
    const [chats, setChats] = useState([])
    const [usuarios, setUsuarios] = useState([])
    const [seleccionado, setSeleccionado] = useState(null)
    const [mensajes, setMensajes] = useState([])
    const [texto, setTexto] = useState('')
    const [menuAbierto, setMenuAbierto] = useState(false)
    const [descripcion, setDescripcion] = useState('')
    const [color, setColor] = useState('')
    const [errores, setErrores] = useState({})
    const [hayMasMensajes, setHayMasMensajes] = useState(true)
    const offsetRef = useRef(0)
    const cargandoHistoriaRef = useRef(false)
    const historiaRequestRef = useRef(0)

    const cargarChats = useCallback(async () => {
        try {
            const res = await api.get('/chats')
            setChats(res.data.chats || [])
        } catch {
            toast.error('No se pudieron cargar los chats')
        }
    }, [])

    const cargarHistoria = useCallback(async (chat, nuevoOffset) => {
        const id = obtenerOtroId(chat, usuario?.id)
        if (!id || (nuevoOffset > 0 && cargandoHistoriaRef.current)) return
        const requestId = historiaRequestRef.current + 1
        historiaRequestRef.current = requestId
        cargandoHistoriaRef.current = true
        try {
            const res = await api.get(`/chats/${id}/historia/5`, {
                params: { offset: nuevoOffset },
            })
            if (requestId !== historiaRequestRef.current) return
            const nuevos = res.data.mensajes || []
            setMensajes((actuales) => nuevoOffset === 0 ? nuevos : [...nuevos, ...actuales])
            offsetRef.current = nuevoOffset
            setHayMasMensajes(nuevos.length === 5)
        } catch {
            if (requestId === historiaRequestRef.current) {
                toast.error('No se pudo cargar la conversación')
            }
        } finally {
            if (requestId === historiaRequestRef.current) {
                cargandoHistoriaRef.current = false
            }
        }
    }, [usuario?.id])

    useEffect(() => {
        if (!usuario) {
            navigate('/login')
            return
        }
        cargarChats()
        api.get('/usuarios', { params: { order: 'asc' } })
            .then((res) => setUsuarios(res.data.usuarios || []))
            .catch(() => setUsuarios([]))

        const intervaloChats = window.setInterval(() => {
            if (!document.hidden) cargarChats()
        }, 5000)

        return () => window.clearInterval(intervaloChats)
    }, [usuario, navigate, cargarChats])

    const otroId = obtenerOtroId(seleccionado, usuario?.id)

    const otroUsuario = usuarios.find((u) => Number(u.id) === Number(otroId))
    const nombreOtro = seleccionado?.esNuevo
        ? (seleccionado.nombre || otroUsuario?.nombre || 'Contacto')
        : seleccionado?.nombre_otro_usuario
    const esAdminOtro = seleccionado?.esNuevo
        ? Number(otroUsuario?.is_admin) === 1
        : Number(seleccionado?.is_admin_otro_usuario) === 1
    const esAdmin = Number(usuario?.is_admin) === 1

    useEffect(() => {
        const idParam = params.get('usuario')
        if (!idParam) return
        if (obtenerOtroId(seleccionado, usuario?.id) === Number(idParam)) return
        const existente = chats.find((chat) => {
            const id = Number(chat.creado_por) === Number(usuario?.id)
                ? Number(chat.usuario_id)
                : Number(chat.creado_por)
            return id === Number(idParam)
        })
        if (existente) {
            if (Number(existente.esta_bloqueado) === 1) {
                setSeleccionado(null)
                return
            }
            setSeleccionado(existente)
        } else {
            const conocido = usuarios.find((u) => Number(u.id) === Number(idParam))
            setSeleccionado({
                esNuevo: true,
                otroId: Number(idParam),
                nombre: conocido?.nombre || 'Contacto',
                descripcion: '',
                color: null,
                esta_bloqueado: 0,
            })
        }
    }, [params, chats, usuarios, usuario, seleccionado])

    useEffect(() => {
        if (!seleccionado || seleccionado.esNuevo) {
            historiaRequestRef.current += 1
            cargandoHistoriaRef.current = false
            setMensajes([])
            return
        }
        setDescripcion(seleccionado.descripcion || '')
        setColor(seleccionado.color || '')
        setMenuAbierto(false)
        offsetRef.current = 0
        setHayMasMensajes(true)
        historiaRequestRef.current += 1
        cargandoHistoriaRef.current = false
        cargarHistoria(seleccionado, 0)

        const intervaloHistoria = window.setInterval(() => {
            if (!document.hidden) cargarHistoria(seleccionado, 0)
        }, 5000)

        return () => window.clearInterval(intervaloHistoria)
    }, [seleccionado, cargarHistoria])

    const handleCargarAnteriores = () => {
        if (!seleccionado || seleccionado.esNuevo || !hayMasMensajes) return
        const nuevoOffset = offsetRef.current + 5
        cargarHistoria(seleccionado, nuevoOffset)
    }

    const handleEnviar = async (mensajeTexto = texto) => {
        if (!seleccionado || !otroId) return
        const limpio = mensajeTexto.trim()
        if (!limpio) {
            toast.error('El mensaje no puede estar vacío')
            return
        }
        if (limpio.length > 255) {
            toast.error('El mensaje debe tener un máximo de 255 caracteres')
            return
        }
        try {
            await api.post(`/chats/${otroId}`, { mensaje: limpio })
            setTexto('')
            await cargarChats()
            if (seleccionado.esNuevo) {
                const chatRes = await api.get('/chats')
                const creado = (chatRes.data.chats || []).find((chat) => {
                    const id = Number(chat.creado_por) === Number(usuario.id)
                        ? Number(chat.usuario_id)
                        : Number(chat.creado_por)
                    return id === Number(otroId)
                })
                if (creado) setSeleccionado(creado)
            } else {
                offsetRef.current = 0
                setHayMasMensajes(true)
                await cargarHistoria(seleccionado, 0)
            }
        } catch (err) {
            toast.error(err.response?.data?.mensaje || 'No se pudo enviar el mensaje')
        }
    }

    const handleEliminarMensaje = async (id) => {
        if (!window.confirm('¿Eliminar este mensaje?')) return
        try {
            await api.delete(`/mensajes/${id}`)
            toast.success('Mensaje eliminado')
            if (seleccionado && !seleccionado.esNuevo) {
                await cargarHistoria(seleccionado, 0)
            }
            await cargarChats()
        } catch (err) {
            toast.error(err.response?.data?.message_id || 'No se pudo eliminar el mensaje')
        }
    }

    const handleCambiarBloqueo = async () => {
        if (!seleccionado || seleccionado.esNuevo) return
        const bloquear = Number(seleccionado.esta_bloqueado) !== 1
        try {
            await api.put(`/chats/${otroId}`, { esta_bloqueado: bloquear })
            toast.success(bloquear ? 'Chat bloqueado' : 'Chat desbloqueado')
            setMenuAbierto(false)
            await cargarChats()
            setSeleccionado((actual) => ({ ...actual, esta_bloqueado: bloquear ? 1 : 0 }))
        } catch (err) {
            toast.error(err.response?.data?.esta_bloqueado || 'No se pudo cambiar el estado del chat')
        }
    }

    const handleDesbloquearListado = async (chat) => {
        const id = obtenerOtroId(chat, usuario?.id)
        if (!id) return
        try {
            await api.put(`/chats/${id}`, { esta_bloqueado: false })
            toast.success('Chat desbloqueado')
            await cargarChats()
            setSeleccionado((actual) => (
                actual && actual.id === chat.id
                    ? { ...actual, esta_bloqueado: 0 }
                    : actual
            ))
        } catch (err) {
            toast.error(err.response?.data?.esta_bloqueado || 'No se pudo desbloquear el chat')
        }
    }

    const handleGuardarDatosChat = async () => {
        if (!seleccionado || seleccionado.esNuevo) return
        const nuevosErrores = {}
        if (descripcion !== '' && (descripcion.length < 20 || descripcion.length > 40 || !/^[\p{L}\p{N} ]+$/u.test(descripcion))) {
            nuevosErrores.descripcion = 'Debe estar vacío o tener 20 a 40 letras/números'
        }
        if (color !== '' && !/^#(?:[0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(color)) {
            nuevosErrores.color = 'Ingrese un color hexadecimal válido'
        }
        setErrores(nuevosErrores)
        if (Object.keys(nuevosErrores).length) return
        try {
            await api.put(`/chats/${otroId}`, { descripcion, color })
            toast.success('Datos del chat actualizados')
            await cargarChats()
            setSeleccionado((actual) => ({ ...actual, descripcion, color }))
        } catch (err) {
            toast.error(err.response?.data?.descripcion || err.response?.data?.color || 'No se pudo actualizar')
        }
    }

    const handleEliminarUsuario = async () => {
        if (!otroId || !window.confirm('¿Está seguro de que desea eliminar este usuario?')) return
        try {
            await api.delete(`/usuarios/${otroId}`)
            toast.success('Usuario eliminado')
            navigate('/')
        } catch (err) {
            toast.error(err.response?.data?.user_id || 'No se pudo eliminar el usuario')
        }
    }

    const ultimoEsPropio = mensajes.length > 0 &&
        Number(mensajes[mensajes.length - 1].enviado_por) === Number(usuario?.id)

    return (
        <main className="chats-layout">
            <aside className="lista-chats">
                <h2>Mis contactos</h2>
                {chats.map((chat) => {
                    const bloqueado = Number(chat.esta_bloqueado) === 1
                    return (
                        <div
                            className="chat-row"
                            key={chat.id}
                            title={chat.descripcion || 'Sin descripción'}
                        >
                            <button
                                type="button"
                                className={`chat-item ${seleccionado?.id === chat.id ? 'activo' : ''} ${bloqueado ? 'bloqueado' : ''}`}
                                disabled={bloqueado}
                                onClick={() => setSeleccionado(chat)}
                            >
                                <strong>{chat.nombre_otro_usuario}</strong>
                                <span>{chat.ultimo_mensaje || 'Sin mensajes'}</span>
                            </button>
                            {bloqueado && (
                                <button
                                    type="button"
                                    className="desbloquear-chat"
                                    onClick={() => handleDesbloquearListado(chat)}
                                >
                                    Desbloquear
                                </button>
                            )}
                        </div>
                    )
                })}
                {chats.length === 0 && <p className="sin-chats">No hay chats todavía.</p>}
            </aside>

            <section className="panel-chat">
                {!seleccionado ? (
                    <div className="chat-vacio">Seleccione un chat o un contacto</div>
                ) : (
                    <>
                        <header className="chat-header" style={{ backgroundColor: seleccionado.color || '#ffe082' }}>
                            <button type="button" onClick={handleCargarAnteriores} title="Cargar mensajes anteriores">▲</button>
                            <h2>{nombreOtro}</h2>
                            <button type="button" className="menu-puntos" onClick={() => setMenuAbierto(!menuAbierto)} title="Opciones del chat">⋮</button>
                            {menuAbierto && (
                                <div className="menu-chat">
                                    <button type="button" onClick={handleCambiarBloqueo}>
                                        {Number(seleccionado.esta_bloqueado) === 1 ? 'Desbloquear chat' : 'Bloquear chat'}
                                    </button>
                                    {Number(seleccionado.creado_por) === Number(usuario.id) && !seleccionado.esNuevo && (
                                        <div className="datos-chat">
                                            <label>
                                                Descripción
                                                <input value={descripcion} maxLength={40} onChange={(e) => setDescripcion(e.target.value)} />
                                                {errores.descripcion && <small>{errores.descripcion}</small>}
                                            </label>
                                            <label>
                                                Color
                                                <span className="selector-color">
                                                    <input type="color" value={/^#[0-9A-Fa-f]{6}$/.test(color) ? color : '#ffe082'} onChange={(e) => setColor(e.target.value)} />
                                                    <input value={color} placeholder="#ffe082" onChange={(e) => setColor(e.target.value)} />
                                                </span>
                                                {errores.color && <small>{errores.color}</small>}
                                            </label>
                                            <button type="button" onClick={handleGuardarDatosChat}>Guardar datos</button>
                                        </div>
                                    )}
                                    {esAdmin && otroId && !esAdminOtro && (
                                        <div className="acciones-admin">
                                            <button type="button" onClick={handleEliminarUsuario}>Eliminar usuario</button>
                                            <button type="button" onClick={() => navigate(`/editar/${otroId}`)}>Modificar password</button>
                                        </div>
                                    )}
                                </div>
                            )}
                        </header>

                        <div className="mensajes" onScroll={(e) => {
                            if (e.currentTarget.scrollTop === 0) handleCargarAnteriores()
                        }}>
                            {mensajes.map((mensaje) => {
                                const propio = Number(mensaje.enviado_por) === Number(usuario.id)
                                return (
                                    <div key={mensaje.id} className={`mensaje ${propio ? 'propio' : 'contacto'}`}>
                                        <span className="texto-mensaje">{mensaje.texto}</span>
                                        <small>{new Date(mensaje.fecha_creacion).toLocaleString()}</small>
                                        {propio && <button type="button" className="eliminar-mensaje" onClick={() => handleEliminarMensaje(mensaje.id)}>Eliminar</button>}
                                    </div>
                                )
                            })}
                        </div>

                        {Number(seleccionado.esta_bloqueado) === 1 ? (
                            <p className="chat-bloqueado">Este chat está bloqueado.</p>
                        ) : (
                            <form className="form-mensaje" onSubmit={(e) => { e.preventDefault(); handleEnviar() }}>
                                {esAdminOtro && !esAdmin && (
                                    <div className="acciones-solicitud">
                                        <button type="button" onClick={() => handleEnviar('modificar password')}>Modificar password</button>
                                        <button type="button" onClick={() => handleEnviar('dar de baja')}>Dar de baja</button>
                                    </div>
                                )}
                                <div className="entrada-mensaje">
                                    <input
                                        type="text"
                                        value={texto}
                                        maxLength={255}
                                        disabled={ultimoEsPropio || (esAdminOtro && !esAdmin)}
                                        placeholder={
                                            esAdminOtro && !esAdmin
                                                ? 'Seleccione una solicitud para el administrador'
                                                : ultimoEsPropio
                                                    ? 'Espere la respuesta del otro usuario'
                                                    : 'Escriba un mensaje'
                                        }
                                        onChange={(e) => setTexto(e.target.value)}
                                    />
                                    <button type="submit" disabled={ultimoEsPropio || (esAdminOtro && !esAdmin)}>Enviar</button>
                                </div>
                            </form>
                        )}
                    </>
                )}
            </section>
        </main>
    )
}

export default ChatsPage
