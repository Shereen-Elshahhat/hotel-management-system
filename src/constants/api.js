export const baseURL = "https://upskilling-egypt.com:3000/api/v0"
export const imgBaseURL ="https://upskilling-egypt.com:3000/"

export const User_URL = {
    LOGIN: "/admin/users/login",
    REGISTER: "/admin/users",
    FORGETPASS: "/admin/users",
    RESETPASS: "/admin/users/reset-password",
    GET_ALL_USER: "/admin/users?page=1&size=10",
    CHANGEPASS: "/admin/users/change-password",
    GET_USER_PROFILE: (id)=> `/admin/users/${id}`
}