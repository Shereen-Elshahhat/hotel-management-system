/* eslint-disable react-refresh/only-export-components */
import { jwtDecode } from "jwt-decode";
import {createContext,useContext,useEffect,useState,} from "react";
import { User_URL } from "../../constants/api.js";
 import { axiosInstance } from "../../constants/URL.js";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [loginData, setLoginData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [fullUserData, setFullUserData] = useState(null);


   // ✅ الحالة اللي هتتحكم في الـ Navbar
  const [isAuth, setIsAuth] = useState(
    Boolean(localStorage.getItem("token"))
  );


  const saveLoginData = async () => {
    try {
      const token = localStorage.getItem("token");
      if (token) {
        const decoded = jwtDecode(token);
        setLoginData(decoded);
        setIsAuth(true);
      }
        else {
        setLoginData(null);
        setIsAuth(false);
      }
    } catch (err) {
      console.error("Invalid token", err);
      localStorage.removeItem("token");
      setIsAuth(false);
    } finally {
      setIsLoading(false);
    }
  };

  const getCurrentUser = async () => {
    try {
      const res = await axiosInstance.get(User_URL.GET_CURRENT_USER);
      setFullUserData(res.data);
      // console.log(res.data);
      
    } catch (err) {
      console.error("Failed to fetch user data", err);
    }
  };

  useEffect(() => {
    if (localStorage.getItem("token")) {
      saveLoginData();
      // getCurrentUser();
    } else {
      setLoginData(null);
      setIsLoading(false);
    }
  }, []);

  const logOutUser = () => {
    localStorage.removeItem("token");
    saveLoginData();
    setIsAuth(false);
    setFullUserData(null);
   
  };

  return (
    <AuthContext.Provider
      value={{
        loginData,
        setLoginData,
        saveLoginData,
        isLoading,
        setFullUserData,
        fullUserData,
        getCurrentUser,
        logOutUser,
        isAuth, 
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};




