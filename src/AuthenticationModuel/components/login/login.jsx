import React from 'react';
import { Box,Grid,Typography,TextField,Button,Link,IconButton,InputAdornment,} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useState } from "react";
import { useForm } from "react-hook-form"
import logimg from '../../../assets/login.jpg'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { User_URL } from '../../../constants/api';
import {baseURL } from "../../../constants/api";


function Login(){
    const [showPassword, setShowPassword] = useState(false);
    const {register,handleSubmit,formState:{errors,isSubmitting}} = useForm();
    let navigate = useNavigate();

    const onSubmit =async(data)=>{
        try {
            // let responce =await axios.post("https://upskilling-egypt.com:3000/api/v0/admin/users/login",data)
            let responce =await axios.post(`${baseURL}${User_URL.LOGIN}`,data)
            console.log(responce)
            navigate("/register")
            
        } catch (error) {
            console.log(error)
        }
    }
    
    return(
        <>

    <Grid container minHeight="100vh">
      {/* LEFT SIDE */}
      <Grid 
        item
        xs={12}
        md={6}
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
       
        <Box width="100%" sx={{padding:"80px",paddingTop:'10px',marginBottom:"34px"}}>
          <Typography 
            variant="h6"
            fontWeight="bold"
            color="primary"
            mb={7}
          >
            Staycation.
          </Typography>

          <Typography variant="h4" fontWeight="bold" mb={1} mt={8}>
            Sign in
          </Typography>

          <Typography color="text.secondary" mb={6}>
            If you don’t have an account register <br />
            You can{" "}
            <Link href="/register" underline="hover">
              Register here !
            </Link>
          </Typography>

         <Box width="100%" component="form" onSubmit={handleSubmit(onSubmit)}>
          <TextField
            fullWidth
            label="Email Address"
            placeholder="Please type here ..."
            margin="normal"
            size="small"
            {...register('email',{
                required: "Email is required",
                pattern:{
                    value:/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "email should be invalid"
                }
            })}
            error={!!errors.email}
            helperText={errors.email?.message}
          />

          <TextField
            fullWidth
            label="Password"
            placeholder="Please type here ..."
            type={showPassword ? "text" : "password" }
            margin="normal"
            size="small"
            {...register('password',{
                required:"Password is required",
                minLength:{
                    value: 6,
                    message:"Minimum 6 characters"
                }
            })}
            error={!!errors.password}
            helperText={errors.password?.message}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Box textAlign="right" mt={1} mb={4}>
            <Link href="#" underline="hover">
              Forgot Password ?
            </Link>
          </Box>

          <Button
            type='submit'
            fullWidth
            size="large"
            variant="contained"
            disabled={isSubmitting}
            sx={{
              py: 1.5,
              borderRadius: 2,
              textTransform: "none",
              fontSize: 16,
            }}
          >
            Login
          </Button>
          </Box>
        </Box>
      </Grid>

      {/* RIGHT SIDE */}
      <Grid 
        item
        xs={0}
        md={6}
        sx={{
          backgroundImage:
            `url(${logimg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: { xs: "none", md: "flex" },
          alignItems: "flex-end",
          marginTop: "10px",
          marginBottom: "10px",
          marginLeft: "60px",
          borderRadius:"25px",
          p: 20,
        }}
      >
        <Box color="white" >
          <Typography variant="h4" fontWeight="bold">
            Sign in to Roamhome
          </Typography>
          <Typography>
            Homes as unique as you.
          </Typography>
        </Box>
      </Grid>
    </Grid>
        </>
    )
}
export default Login;