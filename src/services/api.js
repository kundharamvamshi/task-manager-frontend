import axios from 'axios';
import Cookies from 'js-cookie';

const API_BASE_URL = 'https://task-manager-backend-jse0.onrender.com/api/v1';

const API=axios.create({
    baseURL:API_BASE_URL
})

API.interceptors.request.use((config)=>{
    const token=Cookies.get('jwtToken');
    if (token){
        config.headers.Authorization=`Bearer ${token}`;
    }
    return config;
})

export default API;
