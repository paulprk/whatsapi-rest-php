import axios from "axios";

//una copia de axios que ya sabe donde esta la API
const api = axios.create({
    baseURL: 'http://localhost',
    headers: {
        'Content-Type': 'application/json',
    },
})

//antes de hacer cada pedido, si hay una sesion agrega el token
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token')
    if (token) {
        config.headers.Authorization = token
    }
    return config
})

//si la API dice que el token expiro, cerrar sesion y mandar al login
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401 && error.response.data.token){ 
            localStorage.removeItem('token')
            localStorage.removeItem('usuario')
            window.location.href = '/login'
        }
        return Promise.reject(error)
    }
)

export default api