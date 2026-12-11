# Whatsapi REACT

## Descripcion general
- whatsapi es una app en REACT que consume la API REST de la primera entrega
- Integrantes: Paul Falcon y Matias Lissalde, Grupo 2

## Como levantarlo
1. Levantar la API (en la carpeta de la API):
```bash
docker compose up -d
```
2. Instalar y levantar React (en la carpeta `whatsapi`):
```bash
npm install
npm run dev
```
3. Abrir `http://localhost:5173`. La API en: `http://localhost`

## Librerias usadas
- En React 19 y Vite
- react-router-dom: rutas y navegacion
- axios: pedidos a la API, con los interceptores
- react-toastify: notificaciones

## Rutas de la app
- `/`: listado de usuarios (StatPage), pagina de inicio
- `/registro`: pagina de registro
- `/login`: pagina de login
- `/editar/:id`: editar nombre, perfil publico y contraseña del usuario
- `/chats`: chats del usuario

## Decisiones de diseño
- `index.html` esta en la raiz no en public/ como dice el TP, porque Vite lo necesita ahi
- Sesion: el token y el usuario se guardan en localStorage. Si la API dice que el token vencio, la sesion se cierra sola y lo manda al login
- boton Z: sin sesion lleva al login; con sesion lleva a /chats?usuario=ID
- Nombre de usuario: React valida lo que pide la consigna (no vacío, no solo "@", máximo 30). La API además exige solo letras y espacios (de la primera entrega); si no se cumple, el error de la API se muestra debajo del campo
- Chat sin mensajes: el chat se crea recién al enviar el primer mensaje, como pide la consigna. Si después se borran todos sus mensajes, el chat sigue en "Mis contactos" con el texto "Sin mensajes", para no perder el bloqueo, la descripción ni el color (la consigna muestra el último mensaje "si existe").

## Como se borran los mensajes
- Cada burbuja propia incluye el botón `Eliminar`.
- El usuario debe confirmar en un aviso (toast) con los botones Sí / No antes de que la interfaz llame a `DELETE /mensajes/{id}`.

## Bloqueo de chats
- Los chats bloqueados aparecen en gris y no se pueden abrir desde la lista.
- Se bloquea desde el menú de 3 puntos del chat. El bloqueo no se puede deshacer (la API responde 409).

## Cambios en la API
Respecto a la primera entrega se cambiaron estos endpoints:

- `PUT /chats/{user_id}`
    - Tanto la descripcion y el color pueden enviarse vacios, por que la consigna lo permite
    - Solo el usuario que creo el chat puede cambiar la descripcion y el color (si no da error 401)
- `POST /chats/{user_id}`
    - Si el destinatario es admin y quien lo envia no es admin, solo se aceptan textos "modificar password" o "dar de baja" (si no responde 400)
    - No se pueden enviar 2 mensajes seguidos: hay que esperar que la otra persona responda (responde 409). Antes esta regla aplicaba solo al primer mensaje del chat 
- `GET /chats`
    - Devuelve tambien `color` y `is_admin_otro_usuario` para pintar el chat y saber si el contacto es admin

## Estructura del proyecto
```
whatsapi/
├── index.html                   Página base (va en la raíz porque Vite la necesita ahí)
├── package.json                 Dependencias y scripts (npm run dev)
├── vite.config.js               Configuración de Vite
├── public/
│   └── logo.png                 Favicon
└── src/
    ├── main.jsx                 Punto de entrada: monta App dentro del BrowserRouter
    ├── App.jsx                  Rutas, estado de la sesión y logout
    ├── assets/
    │   ├── images/
    │   │   └── logo.png         Logo del header
    │   └── styles/              Un .css por componente o página
    │       ├── index.css        Estilos generales y colores de la app
    │       ├── HeaderComponent.css
    │       ├── NavBarComponent.css
    │       ├── FooterComponent.css
    │       ├── auth.css         Formularios (login, registro, editar)
    │       ├── stat.css         Listado de usuarios
    │       ├── chats.css        Página de chats
    │       ├── chatContactsList.css
    │       ├── chatOptionsMenu.css
    │       └── confirmar.css    Toast de confirmación
    ├── components/
    │   ├── HeaderComponent.jsx  Logo y título
    │   ├── NavBarComponent.jsx  Links según haya sesión o no
    │   ├── FooterComponent.jsx  Integrantes y año
    │   ├── ChatContactsList.jsx Lista lateral de contactos
    │   └── ChatOptionsMenu.jsx  Menú de 3 puntos del chat
    ├── pages/
    │   ├── stat/
    │   │   └── StatPage.jsx     Listado de usuarios: búsqueda, orden, paginación, botón Z
    │   ├── registro/
    │   │   └── RegistroPage.jsx Registro de usuario
    │   ├── login/
    │   │   └── LoginPage.jsx    Inicio de sesión
    │   ├── editar/
    │   │   └── EditarUsuarioPage.jsx  Editar nombre, perfil público y contraseña
    │   └── chats/
    │       └── ChatsPage.jsx    Contactos y chat: mensajes, envío, bloqueo y opciones del admin
    └── utils/
        ├── api.js               Axios: URL de la API, agrega el token y cierra la sesión si vence
        ├── validaciones.js      Validaciones de los formularios
        └── confirmar.jsx        Confirmación con Toastify (en lugar de window.confirm)
```