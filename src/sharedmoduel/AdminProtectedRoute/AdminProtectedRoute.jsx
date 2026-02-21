import { Navigate } from "react-router-dom";
import { useAuth } from "../../Store/Context/AuthContext";

function AdminProtectedRoute({children}){
    const {loginData} = useAuth();
    if(!loginData) return <Navigate to="/"/>;
    if(loginData && loginData?.role !=="admin") return <Navigate to="/landingpage" replace/>;
    return children;
}
export default AdminProtectedRoute;