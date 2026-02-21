import axios from 'axios'
const api = axios.create({ baseURL: '/api' });
console.log(api.getUri({ url: '/auth/login' }));
