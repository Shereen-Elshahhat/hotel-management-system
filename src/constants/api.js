export const baseURL = "https://upskilling-egypt.com:3000/api/v0"
export const imgBaseURL ="https://upskilling-egypt.com:3000/"

export  const User_URL = {
    DASHBOARD: { GET_SUMMARY: `${baseURL}/admin/dashboard` },
    LOGIN: "/portal/users/login",
    REGISTER: "/portal/users",
    FORGETPASS: "/portal/users/forgot-password",
    RESETPASS: "/portal/users/reset-password",
    GET_ALL_USER: "/admin/users?page=1&size=10",
    CHANGEPASS: "/portal/users/change-password",
    GET_USER_PROFILE: (id)=> `/admin/users/${id}`
}
export const Room_URL ={
    GETALLROOMS : "/admin/rooms?page=1&size=10",
    CREATE_ROOM : "/admin/rooms",
    DELETE_ROOM : (id)=> `/admin/rooms/${id}`,
    UPDATE_ROOM : (id)=> `/admin/rooms/${id}`,
    
}

export const Ads_URL ={
    GETALLADS :"/admin/ads",
    DELETE_ADS : (id)=> `/admin/ads/${id}`,
    UPDATE_ADS : (id)=> `/admin/ads/${id}`,
    CREATE_AD: `${baseURL}/admin/Ads`,
    GET_AD: (id) => `${baseURL}/admin/Ads/${id}`,
}

export const Fasilities_URL ={
    GETALLFASILITIES :"/admin/room-facilities",
    CREATE_FASILITIES : "/admin/room-facilities",
    DELETE_FASILITIES : (id)=> `/admin/room-facilities/${id}`,
    UPDATE_FASILITIES : (id)=> `/admin/room-facilities/${id}`,
}

export const Booking_URL ={
    GETALLBOOKING :"/admin/booking?page=1&size=10",
    DELETE_BOOKING : (id)=> `/admin/booking/${id}`,
}

export const FavRoom_URL ={
    GETALLFAVROOM :"/portal/favorite-rooms",
    ADDTOFAV_ROOM :"/portal/favorite-rooms",
    REMOVEFAV_ROOM :"/portal/favorite-rooms/",
}

export const BOOKING = {
    PAY_BOOKING : (id)=> `/portal/booking/${id}`,
  }

