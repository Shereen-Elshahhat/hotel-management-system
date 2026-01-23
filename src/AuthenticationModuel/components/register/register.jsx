import React from 'react';
import { Box,Grid,Typography,TextField,Button,Link,IconButton,InputAdornment,} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useState } from "react";
import { useForm } from "react-hook-form"
import regimg from '../../../assets/register.jpg'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { baseURL, User_URL } from '../../../constants/api';

function Register(){
    const [showPassword, setShowPassword] = useState(false);
        const {register,handleSubmit,formState:{errors}} = useForm();
        let navigate = useNavigate();
    
        const onSubmit =async(data)=>{
            try {
                let responce =await axios.post(`${baseURL}${User_URL.REGISTER}`,data)
                console.log(responce)
                navigate("/register")
                
            } catch (error) {
                console.log(error)
            }
        }
    return(
        <>
         <Grid container maxHeight="100vh" >
               {/* LEFT SIDE */}
               <Grid  minHeight="100vh"
                 item
                 xs={12}
                 md={6}
                 display="flex"
                 alignItems="center"
                 justifyContent="center"
               >
                
                 <Box width="100%" maxWidth="450px" sx={{paddingLeft:"100px",paddingRight:"90px",paddingButtom:'0px',paddingTop:'10px',marginBottom:"34px"}}>
                   <Typography 
                     variant="h6"
                     fontWeight="bold"
                     color="primary"
                     mb={4}
                   >
                     Staycation.
                   </Typography>
         
                   <Typography variant="h4" fontWeight="bold"  mb={1} mt={2}>
                     Sign up
                   </Typography>
         
                   <Typography color="text.secondary" mb={1}>
                     If you already have an account register <br />
                     You can{" "}
                     <Link href="/login" underline="hover">
                       Login here !
                     </Link>
                   </Typography>
         
                  <Box  component="form" onSubmit={handleSubmit(onSubmit)}>
                     <TextField
                      fullWidth
                      label="User Name"
                      margin="normal"
                      size="small"
                      {...register("userName", {
                      required: "User name is required",
                      })}
                     error={!!errors.userName}
                     helperText={errors.userName?.message}
                    />

                <Grid container spacing={3.5} mt={1}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Country"
                      size="small"
                      placeholder="Enter your country"
                      {...register("country", {
                        required: "Country is required",
                      })}
                      error={!!errors.country}
                      helperText={errors.country?.message}
                    />
                  </Grid>
                
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Phone Number"
                      size="small"
                      placeholder="Enter your phone number"
                      {...register("phoneNumber", {
                        required: "Phone number is required",
                        pattern: {
                          value: /^[0-9]{10,15}$/,
                          message: "Invalid phone number",
                        },
                      })}
                      error={!!errors.phoneNumber}
                      helperText={errors.phoneNumber?.message}
                    />
                  </Grid>
                </Grid>


                   <TextField
                     fullWidth
                     label="Email Address"
                     size="small"
                     placeholder="Please type here ..."
                     margin="normal"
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
                     size="small"
                     placeholder="Please type here ..."
                     type={showPassword ? "text" : "password" }
                     margin="normal"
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
                   <TextField
                     fullWidth
                     label="confirmPassword"
                     size="small"
                     placeholder="Please type here ..."
                     type={showPassword ? "text" : "password" }
                     margin="normal"
                     {...register('confirmPassword',{
                         required:"confirmPassword is required",
                        //   validate: (value) =>
                        //   value === password || "Passwords do not match",
                     })}
                     error={!!errors.confirmPassword}
                     helperText={errors.confirmPassword?.message}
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
         
                   <Box textAlign="right" mt={1} mb={3}>
                     <Link href="#" underline="hover">
                       Forgot Password ?
                     </Link>
                   </Box>
         
                   <Button
                     type='submit'
                     fullWidth
                     size="small"
                     variant="contained"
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
                     `url(${regimg})`,
                   backgroundSize: "cover",
                   backgroundPosition: "center",
                   display: { xs: "none", md: "flex" },
                   alignItems: "flex-end",
                   marginTop: "10px",
                   marginBottom: "10px",
                   marginLeft: "60px",
                   borderRadius: "25px",
                   p: 18,
                 }}
               >
                 <Box color="white" >
                   <Typography variant="h4" fontWeight="bold">
                     Sign up to Roamhome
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
export default Register;