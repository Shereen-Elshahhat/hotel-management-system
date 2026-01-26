<<<<<<< HEAD
import React from "react";


 function Resetpass(){
    return(
        <>
        <h2>Resetpass</h2>
        </>
    )
 }
  export default Resetpass;
=======
import React from 'react';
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
import { useForm, useWatch,Controller } from "react-hook-form";
import resetImg from "../../../assets/Reset.jpg";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { User_URL } from "../../../constants/api";
import { baseURL } from "../../../constants/api";
import { toast } from "react-toastify";

function Resetpass(){
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting }
  } = useForm({mode:"onChange",reValidateMode:"onchange"});
  
  const password = useWatch({
  control,
  name: "password",
});
  const [showPassword, setShowPassword] = useState(false);
  const [showconfirmPassword, setShowconfirmPassword] = useState(false);
  let navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      let response = await axios.post(`${baseURL}${User_URL.RESETPASS}`, data);
      console.log(response);
      toast.success("reset passwod successful")
      navigate("/login");
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message)
    }
  };

  return( 
    <Box sx={{ 
      padding: { xs: "10px", md: "7px" }, 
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
              marginTop: { xs: "20px", md: "20px" },
            }}
          >
            <Box>
              <Typography 
                variant="h4" 
                fontWeight="bold" 
                sx={{ 
                  mb: { xs: 2, md: 2 },
                  textAlign: { xs: "center", md: "left" }
                }}
              >
                Reset Password
              </Typography>
              
              <Typography 
                mb={ { xs: 2, md: 1 } } 
                lineHeight={2}
                sx={{ textAlign: { xs: "center", md: "left" } }}
              >
                If you already have an account register <br />
                You can{" "}
                <Link
                  href="/login"
                  sx={{
                    color: "red",
                    textDecoration: "none",
                    fontWeight: "bold",
                  }}
                >
                  Login here !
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
                  label="OTP"
                  placeholder="Please type otp ..."
                  margin="normal"
                  size="small"
                  {...register("seed", {
                    required: "otp is required"
                  })}
                  error={!!errors.seed}
                  helperText={errors.seed?.message}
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
                
                <TextField
                  fullWidth
                  label="Confirm Password"
                  placeholder="Please type confirm Password ..."
                  type={showconfirmPassword ? "text" : "password"}
                  margin="normal"
                  size="small"
                  {...register("confirmPassword", {
                    required: "Confirm Password is required",
                    validate: (value) =>
                      value === password || "Passwords do not match",
                  })}
                  error={!!errors.confirmPassword}
                  helperText={errors.confirmPassword?.message}
                  slotProps={{
                    input: {
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowconfirmPassword(!showconfirmPassword)}
                          >
                            {showconfirmPassword ? (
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
                
                <Button
                  type="submit"
                  fullWidth
                  size="large"
                  variant="contained"
                  disabled={isSubmitting}
                  sx={{
                    mt: { xs: 2, md: 4 },
                    py: 1,
                    borderRadius: 2,
                    textTransform: "none",
                    fontSize: 20,
                    backgroundColor: "#3252DF",
                    transition:"all .3s",
                    "&:hover":{backgroundColor:"#1f3cbb"}
                  }}
                >
                  Reset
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
          
            backgroundImage: `url(${resetImg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            display: { xs: "none", md: "flex" },
            alignItems: "flex-end",
            borderRadius:"30px",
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
              borderRadius:"30px",
              p: { md: 4 }
            }}
          >
            <Box sx={{ marginBottom: { md: "50px" }, marginLeft: { md: "50px" } }}>
              <Typography variant="h4" fontWeight="bold">
                reset password
              </Typography>
              <Typography sx={{ fontSize: { md: "20px" } }}>
                Homes as unique as you.
              </Typography>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Box>
  )
}

export default Resetpass;
>>>>>>> feature/shereen
