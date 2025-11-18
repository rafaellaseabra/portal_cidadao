//api 
import axios from 'axios'
//cria uma instância do Axios com a Url base de sua API
const api = axios.create({
    baseURL:'http://localhost:8080',
});
export default api;