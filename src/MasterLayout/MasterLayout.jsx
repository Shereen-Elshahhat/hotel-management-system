
import React, { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../sharedmoduel/Sidebar/Sidebar";
import Navbar from "../sharedmoduel/Navbar/Navbar";
import { Box, Typography , Toolbar, useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material/styles";


const expandedWidth = 220;
const collapsedWidth = 80;

export default function MasterLayout() {
  const [collapsed, setCollapsed] = useState(false);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"))

   useEffect(() => {
    if (isMobile) {
      setCollapsed(true);
    } else {
      setCollapsed(false);
    }
  }, [isMobile]);
  return (
    <>

    <Box sx={{ display: "flex" }}>
      <Navbar   
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        drawerWidth={collapsed ? collapsedWidth : expandedWidth} 
        isMobile={isMobile}/>
      <Sidebar 
        collapsed={collapsed}
        drawerWidth={collapsed ? collapsedWidth : expandedWidth} 
        isMobile={isMobile}/>

      <Box
       component="main"
       sx={{
        flexGrow: 1,
        p: 2,
        backgroundColor: "#ffffff",
        minHeight: "100vh",
      }}>
    
       <Toolbar />

      <Outlet />
     </Box>
   </Box>
    </>
  );
}
