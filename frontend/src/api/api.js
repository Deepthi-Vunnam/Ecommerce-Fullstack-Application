import axios from "axios"

const defaultBaseURL =
    typeof window !== "undefined"
        ? `${window.location.protocol}//${window.location.hostname}:8000/api`
        : "http://127.0.0.1:8000/api"

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || defaultBaseURL,
    withCredentials: true
})

export default api
