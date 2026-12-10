import axios from 'axios';
const api=axios.create({baseURL:import.meta.env.VITE_API_URL || 'http://localhost:5000/api',timeout:10000});
api.interceptors.request.use(config=>{const token=sessionStorage.getItem('sweety_token');if(token) config.headers.Authorization=`Bearer ${token}`;return config;});
api.interceptors.response.use(r=>r,error=>{if(error.response?.status===401 && !error.config?.url?.includes('/auth/login')){sessionStorage.removeItem('sweety_token');window.dispatchEvent(new Event('sweety:logout'));}return Promise.reject(error);});
export const messageOf=error=>error.response?.data?.message || 'Could not connect. Please try again.';
export default api;

