import axios from "axios";

const axiosInstance = axios.create({
    baseURL:"https://civiccare-reactproject.onrender.com",
    timeout:60000
})

// request interceptors : handling token append to headers
axiosInstance.interceptors.request.use(
    (confirm)=>{
        const token = sessionStorage.getItem("token")
        if(token){
            confirm.headers.Authorization = `Bearer ${token}`
        }
        return confirm
    },
    (error)=>{
        return Promise.reject(error)
    }
)

// response interceptors : Handling global error
axiosInstance.interceptors.response.use(
    (response) => {
        console.log("Response received !!!")
        return response
    },
    (error) => {
        if (error.response) {
            const status = error.response.status

            if (status === 401) {
                console.log("Unauthorized Access")
            } else if (status === 404) {
                console.log("API not found")
            } else if (status === 500) {
                console.log("Server error:", error.response.data)
            }
        } else if (error.request) {
            console.log("No response from server")
        } else {
            console.log("Error:", error.message)
        }

        return Promise.reject(error)
    }
)

export default axiosInstance