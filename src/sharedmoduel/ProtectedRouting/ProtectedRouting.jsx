// import React, { useContext } from "react";
// import { Navigate } from "react-router-dom";

// export default function ProtectedRouting({ children }) {
//   let { token } = useContext(useContext);
//   if (token) {
//     return children;
//   } else {
//     return <Navigate to="/login" />;
//   }
// }

import React, { useContext } from "react";
import { AuthContext } from "../../Store/Context/AuthContext.jsx";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  let { loginData } = useContext(AuthContext);

  if (localStorage.getItem("token") || loginData) return children;
  else return <Navigate to={"/login"} />;
}