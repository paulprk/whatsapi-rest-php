import '../assets/styles/chatOptionsMenu.css'

function ChatOptionsMenu({
    seleccionado,
    usuario,
    otroId,
    esAdminOtro,
    esAdmin,
    descripcion,
    color,
    errores,
    onCambiarBloqueo,
    onDescripcionChange,
    onColorChange,
    onGuardarDatosChat,
    onEliminarUsuario,
    onModificarPassword,
}) {
    return (
        <div className="menu-chat">
            <button type="button" onClick={onCambiarBloqueo}>
                {Number(seleccionado.esta_bloqueado) === 1 ? 'Desbloquear chat' : 'Bloquear chat'}
            </button>
            {Number(seleccionado.creado_por) === Number(usuario.id) && !seleccionado.esNuevo && (
                <div className="datos-chat">
                    <label>
                        Descripción
                        <input value={descripcion} maxLength={40} onChange={(e) => onDescripcionChange(e.target.value)} />
                        {errores.descripcion && <small>{errores.descripcion}</small>}
                    </label>
                    <label>
                        Color
                        <span className="selector-color">
                            <input
                                type="color"
                                value={/^#[0-9A-Fa-f]{6}$/.test(color) ? color : '#ffe082'}
                                onChange={(e) => onColorChange(e.target.value)}
                            />
                            <input value={color} placeholder="#ffe082" onChange={(e) => onColorChange(e.target.value)} />
                        </span>
                        {errores.color && <small>{errores.color}</small>}
                    </label>
                    <button type="button" onClick={onGuardarDatosChat}>Guardar datos</button>
                </div>
            )}
            {esAdmin && otroId && !esAdminOtro && (
                <div className="acciones-admin">
                    <button type="button" onClick={onEliminarUsuario}>Eliminar usuario</button>
                    <button type="button" onClick={onModificarPassword}>Modificar password</button>
                </div>
            )}
        </div>
    )
}

export default ChatOptionsMenu
