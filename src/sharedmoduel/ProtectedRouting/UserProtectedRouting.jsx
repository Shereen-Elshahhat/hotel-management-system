import React, { useContext } from 'react'
import { Navigate } from 'react-router-dom';

export default function UserProtectedRouting({children}) {
    let {token}=useContext(useContext)
 if(!token){
    return children
 }else{return <Navigate to="/"/>
    
 }
 
}
