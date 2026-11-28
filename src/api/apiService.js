import axiosInstance from "./axiosInstance";

const apiService = async(httpmethod,url,reqBody,reqHeader)=>{
    const reqConfig = {
        method:httpmethod,
        url,
        data:reqBody,
        headers:reqHeader
    }
    try{
        const response = await axiosInstance(reqConfig)
        return response
    }catch(err){
        throw err
    }
}

export default apiService