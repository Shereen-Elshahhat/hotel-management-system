import React, { useContext } from "react";
import {
  Box,
  Grid,
  Typography,
  TextField,
  Button,
  Link,
  IconButton,
  InputAdornment,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useState } from "react";
import { useForm } from "react-hook-form";
import logimg from "../../../assets/login.jpg";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { User_URL } from "../../../constants/api";
import { baseURL } from "../../../constants/api";
import { toast } from "react-toastify";
import { AuthContext } from "../../../Store/Context/AuthContext";

function Login() {
  let {saveLoginData}= useContext(AuthContext)
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();
  
  let navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      let response = await axios.post(`${baseURL}${User_URL.LOGIN}`, data);
      console.log(response.data);
      console.log(response.data.data.token)
      let token = response.data.data.token;
      if (token.startsWith("Bearer ")) {
         token = token.slice(7); // يشيل أول 7 حروف "Bearer "
        }
     localStorage.setItem("token", token);
      // setIsAuth(true);
      console.log("TOKEN FROM LS:", token);
      saveLoginData();
          toast.success("login succesful");
      navigate("/Dashboard");
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message, {
        autoClose: 5000,
        theme: "dark",
      });
    }
  };

  return (
    <Box sx={{ 
      padding: { xs: "10px", md: "20px" }, 
      minHeight: "100vh",
      width: "100%",
      display: "flex",
      flexDirection: "column"
    }}>
      <Grid container sx={{ flexGrow: 1 }}>
        {/* LEFT SIDE */}
        <Grid
          item
          xs={12}
          md={6}
          sx={{
            width: { xs: "100%", md: "50%" },
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: { xs: "center", md: "flex-start" },
            px: { xs: 2, md: 3 },
            py: { xs: 2, md: 0 }
          }}
        >
          <Typography
            variant="h6"
            sx={{
              color: "#3252DF",
              fontSize: { xs: "22px", md: "26px" },
              mb: { xs: 1, md: 2 },
              textAlign: { xs: "center", md: "left" }
            }}
          >
            Stay
            <Box component="span" color="black">
              cation.
            </Box>
          </Typography>

          <Grid
            item
            sx={{
              height: "80%",
              width: { xs: "100%", md: "90%" },
              margin: "auto",
              marginTop: { xs: "20px", md: "40px" },
            }}
          >
            <Box>
              <Typography 
                variant="h4" 
                fontWeight="bold" 
                sx={{ 
                  mb: 3,
                  textAlign: { xs: "center", md: "left" }
                }}
              >
                Sign in
              </Typography>
              
              <Typography 
                mb={2} 
                lineHeight={2}
                sx={{ 
                  textAlign: { xs: "center", md: "left" }
                }}
              >
                If you don't have an account register <br />
                You can{" "}
                <Link
                  href="/auth/register"
                  sx={{
                    color: "#3252DF",
                    textDecoration: "none",
                    fontWeight: "bold",
                  }}
                >
                  Register here !
                </Link>
              </Typography>

              <Box
                component="form"
                sx={{ width: { xs: "100%", md: "80%" } }}
                onSubmit={handleSubmit(onSubmit)}
              >
                <TextField
                  fullWidth
                  label="Email Address"
                  placeholder="Please type email ..."
                  margin="normal"
                  size="small"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "email should be invalid",
                    },
                  })}
                  error={!!errors.email}
                  helperText={errors.email?.message}
                />

                <TextField
                  fullWidth
                  label="Password"
                  placeholder="Please type here ..."
                  type={showPassword ? "text" : "password"}
                  margin="normal"
                  size="small"
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Minimum 6 characters",
                    },
                  })}
                  error={!!errors.password}
                  helperText={errors.password?.message}
                  slotProps={{
                    input: {
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? (
                              <VisibilityOff />
                            ) : (
                              <Visibility />
                            )}
                          </IconButton>
                        </InputAdornment>
                      ),
                    },
                  }}
                />

                <Box 
                  textAlign="right" 
                  sx={{ 
                    mt: 2, 
                    mb: { xs: 3, md: 5 },
                    textAlign: { xs: "center", md: "right" }
                  }}
                >
                  <Link
                    href="/forgetpass"
                    sx={{
                      color: "#4D4D4D",
                      "&:hover": { color: "#3252DF" },
                      textDecoration: "none",
                    }}
                  >
                    Forgot Password ?
                  </Link>
                </Box>

                <Button
                  type="submit"
                  fullWidth
                  size="large"
                  variant="contained"
                  disabled={isSubmitting}
                  sx={{
                    py: 1,
                    borderRadius: 2,
                    textTransform: "none",
                    fontSize: 20,
                    backgroundColor: "#3252DF",
                    transition: "all .3s",
                    "&:hover": { backgroundColor: "#1f3cbb" },
                  }}
                >
                  Login
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>

        {/* RIGHT SIDE IMG*/}
        <Grid
          item
          xs={12}
          md={6}
          sx={{
            width: { xs: "100%", md: "50%" },
            
            backgroundImage: `url(${logimg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            display: { xs: "none", md: "flex" },
            alignItems: "flex-end",
            borderRadius: "30px",
            ml: { md: "auto" }
          }}
        >
          <Box
            color="white"
            sx={{
              width: "100%",
              height: "100%",
              backgroundColor: "#1721211F",
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              borderRadius: "30px",
              p: { md: 4 }
            }}
          >
            <Box sx={{ marginBottom: { md: "50px" }, marginLeft: { md: "50px" } }}>
              <Typography variant="h4" fontWeight="bold">
                Sign in to Roamhome
              </Typography>
              <Typography sx={{ fontSize: { md: "20px" } }}>
                Homes as unique as you.
              </Typography>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}

export default Login;

