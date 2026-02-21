import { AppBar, Box, Button,  Toolbar, Typography } from "@mui/material";
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../Store/Context/AuthContext";
import img from '../../assets/user.jpg';



function LandingNav(){
    const { isAuth, logOutUser } = useAuth();
    const navigate = useNavigate();
    const handleLogout = () => {
       localStorage.removeItem("token"); 
       navigate("/auth/login"); 
     };

    return(
        <>
        <AppBar
              position="fixed"
              sx={{
                backgroundColor: "rgba(248, 249, 251, 1)",
                color: "#000",
                boxShadow: "none",  
              }}
            >
              <Toolbar>
                <Box sx={{width: "100%",display:"flex",justifyContent:"space-between", alignItems: "center", }}>
                 {/* ////////left side/////////    */}
                <Box> 
                <Typography variant="h6" sx={{ ml: 2 ,color:"blue" }}>
                  Staycation.
                </Typography>
                </Box>
                
                {/* //////right side////// */}

                <Box sx={{display:"flex",gap:{xs:0,md:3}}}>
                    <Box>
                        <Button component={Link} to="/" color="inherit" sx={{ textTransform: "none" }}>
                          Home 
                        </Button>
                    </Box>
                    <Box>
                        <Button component={Link} to="/explorepage" color="inherit" sx={{ textTransform: "none" }}>
                          Explore
                        </Button>
                    </Box>
                   {isAuth?(
                    <>
                   
                    <Box>
                        <Button component={Link} to="/favoritespage" color="inherit" sx={{ textTransform: "none" }}>
                          Favorites
                        </Button>
                    </Box>
                     <Box>
                        <Button onClick={handleLogout} color="inherit" sx={{ textTransform: "none" }}>
                          Log out
                        </Button>
                    </Box>
                    <Box sx={{width:"35px",height:"35px",borderRadius:"50%",backgroundImage:`url(${img})`,backgroundSize: "cover",
                                backgroundPosition: "center",justifyContent:"center"}}>  
                     </Box>
                    </>
                    

                   ):(
                    <>
                    <Box>
                        <Button component={Link} to="/auth/register"  sx={{ textTransform: "none",background:"blue",color:"white",px:2 }}>
                          Register
                        </Button>
                    </Box>
                    <Box>
                        <Button component={Link} to="/auth/login" sx={{ textTransform: "none",background:"blue",color:"white" }}>
                          Login Now 
                        </Button>
                    </Box>
                    </>
                   )}

                </Box>

                </Box>
              </Toolbar>
            </AppBar>
        </>
    )
}
export default LandingNav;