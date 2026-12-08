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

export default api