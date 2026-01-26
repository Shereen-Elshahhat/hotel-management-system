export const baseURL = "https://upskilling-egypt.com:3000/api/v0"
export const imgBaseURL ="https://upskilling-egypt.com:3000/"

export  const User_URL = {
    LOGIN: "/portal/users/login",
    REGISTER: "/portal/users",
    FORGETPASS: "/portal/users/forgot-password",
    RESETPASS: "/portal/users/reset-password",
    GET_ALL_USER: "/admin/users?page=1&size=10",
    CHANGEPASS: "/portal/users/change-password",
    GET_USER_PROFILE: (id)=> `/admin/users/${id}`
}