import { createContext, useState } from "react";


const UserContext=  createContext(null)

export default function UserProvider({children}){
    const[token, setToken] = useState(null)
    
    return <UserContext.Provider value={{token,setToken}}>
        {children}
    </UserContext.Provider>
}