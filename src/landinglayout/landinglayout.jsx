import React from "react";
import LandingNav from "../sharedmoduel/Landingnavbar/LandingNav";
import { Outlet, useLocation } from "react-router-dom";
import { Box, Toolbar } from "@mui/material";

function Landinglayout(){
     const location = useLocation();

  const hideHeader = location.pathname === "/paymentpage";
    return(
        <>
         {!hideHeader && <LandingNav />}
        <Toolbar />
        <Box component="main">
          <Outlet/>
        </Box>
        
        </>
    )
}
export default Landinglayout;