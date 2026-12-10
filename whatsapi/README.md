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

## Como se borran los mensajes
- Cada burbuja propia incluye el botón `Eliminar`.
- El usuario debe confirmar antes de que la interfaz llame a `DELETE /mensajes/{id}`.

## Bloqueo de chats
- Los chats bloqueados aparecen en gris y no se pueden abrir desde la lista.
- El botón `Desbloquear` del elemento bloqueado permite reactivarlo.

## Cambios en la API
(matias)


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
    ├── index.css                Estilos generales y colores de la app
    ├── assets/
    │   ├── images/
    │   │   └── logo.png         Logo del header
    │   └── styles/
    │       ├── auth.css         Estilos de los formularios (login, registro, editar)
    │       └── stat.css         Estilos del listado de usuarios
    ├── components/
    │   ├── HeaderComponent.jsx  Logo y título
    │   ├── NavBarComponent.jsx  Links según haya sesión o no
    │   └── FooterComponent.jsx  Integrantes y año
    ├── pages/
    │   ├── stat/
    │   │   └── StatPage.jsx     Listado de usuarios: búsqueda, orden, paginación, botón Z
    │   ├── registro/
    │   │   └── RegistroPage.jsx Registro de usuario
    │   ├── login/
    │   │   └── LoginPage.jsx    Inicio de sesión
    │   └── editar/
    │       └── EditarUsuarioPage.jsx  Editar nombre, perfil público y contraseña
    └── utils/
        ├── api.js               Axios: URL de la API, agrega el token y cierra la sesión si vence
        └── validaciones.js      Validaciones de los formularios
```