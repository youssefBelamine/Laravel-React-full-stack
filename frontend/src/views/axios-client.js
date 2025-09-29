import axios from "axios";

const axiosClient = axios.create({
    baseURL: `${import.meta.env.VITE_API_BASE_URL}/api`
});

axiosClient.interceptors.request.use((config) => {
    
    const token = localStorage.getItem("ACCESS_TOKEN");
    config.headers.Authorization = `Bearer ${token}`;
    // console.log(config)
    return config;
});


axiosClient.interceptors.response.use(
    (response) => {
    return response;
},
(error) => {
    if (error.response){
        // console.log("The token will delete")

        if (error.response.status === 401) {
            console.error("unauthorized")
            localStorage.removeItem("ACCESS_TOKEN");
        }
    }

    throw error;
}
);

export default axiosClient;