import axios from 'axios'

export const api = axios.create({
    withCredentials: true,
    baseURL: import.meta.env.VITE_BACKEND_URL
})

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        
    }
)