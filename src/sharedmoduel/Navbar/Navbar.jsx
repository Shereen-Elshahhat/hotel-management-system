import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
  
} from "@mui/material";
import img from '../../assets/trendy-house-wife-vector.jpg';
import MenuOpenIcon from "@mui/icons-material/MenuOpen";
import MenuIcon from "@mui/icons-material/Menu";
import { useContext } from "react";
import { AuthContext } from "../../Store/Context/AuthContext";



function Navbar({ collapsed, setCollapsed, drawerWidth }) {
  const { loginData } = useContext(AuthContext);
  return (
    <AppBar
      position="fixed"
      sx={{
        width: `calc(100% - ${drawerWidth}px)`,
        ml: `${drawerWidth}px`,
        backgroundColor: "rgba(248, 249, 251, 1)",
        color: "#000",
        boxShadow: "none",
       
      }}
    >
      <Toolbar>
        <IconButton onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? <MenuIcon /> : <MenuOpenIcon />}
        </IconButton>
        <Box sx={{width: "100%",display:"flex",justifyContent:"space-between", alignItems: "center", }}>
        <Box>
        <Typography variant="h6" sx={{ ml: 2 ,color:"blue" }}>
          Staycation.
        </Typography>
        </Box>
        <Box sx={{display:"flex", alignItems: "center", gap: 1}}>
          <Box sx={{width:"35px",height:"35px",borderRadius:"50%",backgroundImage:`url(${img})`,backgroundSize: "cover",
            backgroundPosition: "center",justifyContent:"center"}}>  
            </Box>

          <Box>
          {loginData && (
            <Typography variant="body2">
              Role : {loginData.role}
            </Typography>
          )}
          </Box>
          {/* <Box>ll</Box> */}
          
        </Box>   
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
