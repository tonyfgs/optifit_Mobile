import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'https://codefirst.iut.uca.fr/containers/Optifit-optifit-ef-api/api/v1/',
    timeout: 10000,
    headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        // ajoute ici les headers supplémentaires, ex. Auth
    },
});

export default apiClient;
