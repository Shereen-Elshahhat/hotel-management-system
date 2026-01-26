<<<<<<< HEAD
import React from "react";

 function Forgetpass(){
    return(
        <>
        <h2>fff</h2>
        </>
    )
 }
  export default Forgetpass;
=======
import React from 'react';
import forgetImg from "../../../assets/forgot.png";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { User_URL } from "../../../constants/api";
import { baseURL } from "../../../constants/api";
import { useForm } from 'react-hook-form';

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
import { toast } from 'react-toastify';


function Forgetpass(){
  const {
    register, handleSubmit, formState: { errors, isSubmitting }, 
  } = useForm();
  
  let navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      let response = await axios.post(`${baseURL}${User_URL.FORGETPASS}`, data);
      console.log(response);
      toast("succesful")
      navigate("/resetpass");
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message ,{
        position:"top-center",
        autoClose:3000,
        theme:"colored"
      });
    }
  };

  return(
    <>
      <Box sx={{ 
        padding: { xs: "10px", md: "5px" }, 
        minHeight: "100vh",
        width: "100%",
          display: "flex",
       
      }}>
        {/* parent container */}
        <Grid container  sx={{ flexGrow: 1 }}  minHeight="100%">
          
          <Box sx={{ 
            width: { xs: "100%", md: "50%" } ,
            height:"100%",
            // px: { xs: 0, md: 3 },
            display: "flex",
            flexDirection: "column",
            alignItems: { xs: "space-between", md: "flex-start" },
            
          }}>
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
              <Typography variant="span" color="black" component="span">
                cation.
              </Typography>
            </Typography>

            {/* LEFT SIDE */}
            <Grid item xs={12} sx={{
              height: "80%",
              width: { xs: "90%", md: "80%" },
              // marginLeft: "auto",
              margin:"auto",
              marginTop: { xs: "20px", md: "40px" },
            }}>
              <Box>
                <Typography variant="h4" fontWeight="semBold" sx={{ mb: { xs: 2, md: 4 },textAlign:{xs:"center",md:"left"} }}>
                  Forgot password
                </Typography>
                
                <Typography mb={ { xs: 3, md: 5 } } lineHeight={2} sx={{ textAlign: { xs: "center", md: "left" } }}>
                  If you already have an account register <br />
                  You can{" "}
                  <Link
                    href="/login"
                    sx={{
                      color:" red",
                      textDecoration: "none",
                      fontWeight: "bold",
                    }}
                  >
                    Login here !
                  </Link>
                </Typography>

                <Box width="100%" component="form" onSubmit={handleSubmit(onSubmit)}>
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
                    Send mail
                  </Button>
                </Box>
              </Box>
            </Grid>
          </Box>

          {/* RIGHT SIDE IMG*/}
          <Grid
            item
            xs={12}
            md={6}
            sx={{
              width: { xs: "100%", md: "50%" },
             
              backgroundImage: `url(${forgetImg})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              display: { xs: "none", md: "block" },
              alignItems: "flex-end",
              borderRadius:"30px",
              ml: { md: "auto" },
              mt: { xs: 2, md: 0 }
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
              <Box sx={{ 
                marginBottom: { md: "50px" }, 
                marginLeft: { md: "50px" },
                p: { xs: 2, md: 0 }
              }}>
                <Typography variant="h4" fontWeight="bold">
                  Forgot password
                </Typography>
                <Typography sx={{ fontSize: { md: "20px" } }}>
                  Homes as unique as you.
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </>
  )
}

export default Forgetpass;
>>>>>>> feature/shereen
