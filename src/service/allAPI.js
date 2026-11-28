import apiService from "../api/apiService";

// register : auth  component when click register button
export const registerAPI = async (userData) => {
    return await apiService("POST", "/register", userData)
}

// login : auth  component when click login button
export const loginAPI = async (userData) => {
    return await apiService("POST", "/login", userData)
}

// getcitizenprofile : profile  component 
export const getCitizenProfileAPI = async () => {
    return await apiService("GET", "/profile")
}

// updatecitizenprofile : profile  component when click edit button 
export const updateProfileAPI = async (profileData) => {
    return await apiService("PUT", "/profile/update", profileData)
}

// submitComplaint : registerComplaint  component 
export const addComplaintAPI = async (complaintData) => {
    return await apiService("POST", "/complaints", complaintData)
}

// get myComplaint : myComplaint  component 
export const getMyComplaintAPI = async () => {
    return await apiService("GET", "/my-complaints",)
}

// get single Complaint details
export const getSingleComplaintAPI = async (id) => {
    return await apiService("GET", `/complaints/${id}`,)
}

// admin : get all Complaint 
export const getAllComplaintAPI = async (id) => {
    return await apiService("GET", `/admin/complaints`,)
}

// admin : get all officer 
export const getAllOfficersAPI = async () => {
    return await apiService("GET", `/admin/officers`)
}

// admin : get all citizens 
export const getAllCitizensAPI = async () => {
    return await apiService("GET", `/admin/citizens`)
}

// admin : block citizen
export const blockCitizenAPI = async (id) => {
    return await apiService("PUT", `/admin/citizens/${id}/block`)
}

// admin : block officier
export const blockOfficerAPI = async (id) => {
    return await apiService("PUT", `/admin/officers/${id}/block`)
}

//admin: get single Complaint details
export const getSingleComplaintAdminAPI = async (id) => {
    return await apiService("GET", `/admin/complaints/${id}`)
}

// get pending officer requests
export const getOfficerRequestsAPI = async () => {
    return await apiService("GET", "/admin/officer-requests")
}

// approve officer request
export const approveOfficerRequestAPI = async (id) => {
    return await apiService("PUT", `/admin/officer-requests/${id}/approve`)
}

// reject officer request
export const rejectOfficerRequestAPI = async (id) => {
    return await apiService("PUT", `/admin/officer-requests/${id}/reject`)
}

// -------officer-------
// Officer Registration API
export const registerOfficerAPI = async (reqBody) => {
    return await apiService("POST", "/register-officer", reqBody)
}

// get all complaints
export const getAllOfficerComplaintAPI = async () => {
    return await apiService("GET", `/officer/complaints`)
}

// officer : get single  complaints details
export const getSingleComplaintOfficerAPI = async (id) => {
    return await apiService("GET", `/officer/complaints/${id}`)
}

// officer : update complaint status 
export const updateOfficerComplaintStatusAPI = async (id, status) => {
    return await apiService("PUT", `/officer/complaints/${id}/status`, { status })
} 
