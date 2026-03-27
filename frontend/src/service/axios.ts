import { getItems } from '@/utils/storage.ts';
import axios from 'axios'

export const publicApi = axios.create({
    baseURL: "http://localhost:3000/auth"
})

export const privateApi = axios.create({
    baseURL: "http://localhost:3000"
});

privateApi.interceptors.request.use(config => {
    const token = getItems("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config;
}, error => {
    console.log("Interceptor error", error);
    return Promise.reject(error);
});

privateApi.interceptors.response.use(response => {
    return response.data;
}, error => {
    if (error.response?.status === 401) {
        console.log("Status error", error)
        window.location.href = "/login";
    }
});