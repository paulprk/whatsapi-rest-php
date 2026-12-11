import '../assets/styles/chatContactsList.css'

function ChatContactsList({ chats, seleccionado, onSeleccionarChat, onDesbloquearChat }) {
    return (
        <aside className="lista-chats">
            <h2>Mis contactos</h2>
            {chats.map((chat) => {
                const bloqueado = Number(chat.esta_bloqueado) === 1
                return (
                    <div className="chat-row" key={chat.id} title={chat.descripcion || 'Sin descripción'}>
                        <button
                            type="button"
                            className={`chat-item ${seleccionado?.id === chat.id ? 'activo' : ''} ${bloqueado ? 'bloqueado' : ''}`}
                            disabled={bloqueado}
                            onClick={() => onSeleccionarChat(chat)}
                        >
                            <strong>{chat.nombre_otro_usuario}</strong>
                            <span>{chat.ultimo_mensaje || 'Sin mensajes'}</span>
                        </button>
                        {bloqueado && (
                            <button
                                type="button"
                                className="desbloquear-chat"
                                onClick={() => onDesbloquearChat(chat)}
                            >
                                Desbloquear
                            </button>
                        )}
                    </div>
                )
            })}
            {chats.length === 0 && <p className="sin-chats">No hay chats todavía.</p>}
        </aside>
    )
}

export default ChatContactsList
