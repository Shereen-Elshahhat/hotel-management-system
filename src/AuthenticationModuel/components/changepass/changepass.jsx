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
import { useForm, useWatch } from "react-hook-form";
import logimg from "../../../assets/login.jpg";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { User_URL, baseURL } from "../../../constants/api";

import { toast } from "react-toastify";

export default function ChangePass() {
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const {
    register,
    handleSubmit,control,
    formState: { errors, isSubmitting },
  } = useForm({ mode: "onChange", reValidateMode: "onChange" });
   const newPassword = useWatch({
    control,
    name: "newPassword",
  });
  let navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      let response = await axios.post(`${baseURL}${User_URL.CHANGEPASS}`, data,{
        headers: {
          Authorization: localStorage.getItem("token"),
        },
      });
      console.log(response);
        localStorage.removeItem("token");

          toast.success("Password changed successfully");
      navigate("/login");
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
               change Password
              </Typography>
              
              <Typography 
                mb={2} 
                lineHeight={2}
                sx={{ 
                  textAlign: { xs: "center", md: "left" }
                }}
              >
              Please enter your old and new password to continue
              </Typography>

              <Box
                component="form"
                sx={{ width: { xs: "100%", md: "80%" } }}
                onSubmit={handleSubmit(onSubmit)}
              >
               
{/* old password */}
                <TextField
                  fullWidth
                  label="Old Password"
                  placeholder="Please type old password ..."
                  type={showOldPassword ? "text" : "password"}
                  margin="normal"
                  size="small"
                  {...register("oldPassword", {equired: "Old Password is required",
                    minLength: {
                      value: 6,
                      message: "Minimum 6 characters",
                    },
                  })}
                  error={!!errors.oldPassword}
                  helperText={errors.oldPassword?.message}
                  slotProps={{
                    input: {
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowOldPassword(!showOldPassword)}
                          >
                            {showOldPassword ? (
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
{/* Newpassword */}
                <TextField
                  fullWidth
                  label="New Password"
                  placeholder="Please type new password ..."
                  type={showNewPassword ? "text" : "password"}
                  margin="normal"
                  size="small"
                  {...register("newPassword", {
                    required: "New Password is required",
                    minLength: {
                      value: 6,
                      message: "Minimum 6 characters",
                    },
                  })}
                  error={!!errors.newPassword}
                  helperText={errors.newPassword?.message}
                  slotProps={{
                    input: {
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowNewPassword(!showNewPassword)}
                          >
                            {showNewPassword ? (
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
{/* Confirm password */}
                <TextField
                  fullWidth
                  label="Confirm New Password"
                  placeholder="Please type here ..."
                  type={showConfirmPassword ? "text" : "password"}
                  margin="normal"
                  size="small"
                  {...register("confirmNewPassword", {
                    required: "Confirm New Password is required",
                    validate: (value) => value === newPassword || "Passwords do not match",
                
                  })}
                  error={!!errors.confirmNewPassword}
                  helperText={errors.confirmNewPassword?.message}
                  slotProps={{
                    input: {
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          >
                            {showConfirmPassword ? (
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
                    py: 1,
                    mt: 3,
                    borderRadius: 2,
                    textTransform: "none",
                    fontSize: 20,
                    backgroundColor: "#3252DF",
                    transition: "all .3s",
                    "&:hover": { backgroundColor: "#1f3cbb" },
                  }}
                >
                change Password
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
               ChangePass word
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