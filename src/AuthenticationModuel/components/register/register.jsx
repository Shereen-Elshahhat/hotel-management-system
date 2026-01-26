<<<<<<< HEAD
import React from "react";

 function Register(){
    return(
        <>
        <h2>rrrr</h2>
        </>
    )
 }
  export default Register;
=======
import React, { useState } from "react";
import {
  Box,
  Grid,
  Typography,
  TextField,
  Button,
  Link,
  IconButton,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Avatar,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import PhotoCamera from "@mui/icons-material/PhotoCamera";
import { useForm, Controller,useWatch } from "react-hook-form";
import regimg from "../../../assets/register.jpg";
import axios from "axios";
import {  useNavigate } from "react-router-dom";
import { baseURL, User_URL } from "../../../constants/api";
import { toast } from "react-toastify";

function Register() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm({ mode: "onChange", reValidateMode: "onChange" });

  const password = useWatch({
  control,
  name: "password",
});
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  // const [imagePreview, setImagePreview] = useState(null);
  // const [selectedImage, setSelectedImage] = useState(null);

  // Handle image selection and preview
  // const handleImageUpload = (event) => {
  //   const file = event.target.files[0];
  //   if (file) {
  //     setSelectedImage(file); // store file for submission
  //     const reader = new FileReader();
  //     reader.onloadend = () => setImagePreview(reader.result);
  //     reader.readAsDataURL(file);
  //   }
  // };
  const appenToFormData= (data)=>{
      const formData = new FormData();
      formData.append("userName", data.userName);
      formData.append("country", data.country);
      formData.append("phoneNumber", data.phoneNumber);
      formData.append("email", data.email);
      formData.append("password", data.password);
      formData.append("confirmPassword", data.confirmPassword);
      formData.append("role","user");
      formData.append("profileImage", data.profileImage[0]);
      return formData;
  }
    // console.log(data);

  const onSubmit = async (data) => {
    let registerData= appenToFormData(data);
   
    
    try {
      const response = await axios.post(
        `${baseURL}${User_URL.REGISTER}`,registerData );
      console.log("Response received", response);
      toast.success("Registration successful!");
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <Box
      sx={{
        padding: { xs: "10px", md: "5px" },
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Grid container sx={{ flexGrow: 1 }}>
        {/* LEFT SIDE */}
        <Grid
          item
          xs={12}
          md={6}
          sx={{
            width: { xs: "100%", md: "50%" },
            display: "flex",
            flexDirection: "column",
            alignItems: { xs: "center", md: "flex-start" },
          }}
        >
          <Typography
            variant="h6"
            sx={{
              color: "#3252DF",
              fontSize: { xs: "22px", md: "26px" },
              textAlign: { xs: "center", md: "left" },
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
              marginTop: { xs: "20px", md: "10px" },
            }}
          >
            <Box>
              <Typography
                variant="h4"
                fontWeight="bold"
                sx={{ mb: { xs: 1, md: 1 }, textAlign: { xs: "center", md: "left" } }}
              >
                Sign up
              </Typography>

              <Typography mb={1} lineHeight={2} sx={{ textAlign: { xs: "center", md: "left" } }}>
                If you don't have an account register <br />
                You can{" "}
                <Link
                  href="/login"
                  sx={{ color: "red", textDecoration: "none", fontWeight: "bold" }}
                >
                  Login here !
                </Link>
              </Typography>

              <Box
                component="form"
                sx={{ width: { xs: "100%", md: "80%" } }}
                onSubmit={handleSubmit(onSubmit)}
              >
                {/* User Name */}
              

                {/* Profile Image + Role */}
                <Box sx={{ display: "flex", alignItems: "center", gap: 2, mt: 1 }}>
                  {/* Image Upload */}
                  <Box sx={{ position: "relative" }}>
                    <Avatar
                      // src={imagePreview}
                      sx={{ width: 40, height: 40, bgcolor: "#3252DF" }}
                    />
                    <input
                      accept="image/*"
                      type="file"
                      id="profile-image"
                      style={{ display: "none" }}
                      {...register("profileImage")}
                     
                    />
                    <label htmlFor="profile-image">
                      <IconButton
                        color="primary"
                        component="span"
                        size="small"
                        sx={{
                          position: "absolute",
                          bottom: 0,
                          right: 0,
                          bgcolor: "white",
                          boxShadow: 2,
                          width: 20,
                          height: 20,
                        }}
                      >
                        <PhotoCamera fontSize="small" />
                      </IconButton>
                    </label>
                  </Box>

  <TextField
                  fullWidth
                  label="User Name"
                  margin="dense"
                  size="small"
                  {...register("userName", { required: "User name is required" })}
                  error={!!errors.userName}
                  helperText={errors.userName?.message}
                />
                  {/* Role Select */}
                  <Controller
                    name="role"
                    control={control}
                    defaultValue="user"
                    rules={{ required: "Role is required" }}
                    render={({ field }) => (
                    <input type="hidden"{...field}/>
                    )}
                  />
                </Box>

                {/* Country + Phone */}
                <Box sx={{ display: "flex", alignItems: "center", gap: 2, mt: 1 }}>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      label="Country"
                      placeholder="Enter your country"
                      margin="dense"
                      size="small"
                      {...register("country", { required: "Country is required" })}
                      error={!!errors.country}
                      helperText={errors.country?.message}
                    />
                  </Grid>

                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      label="Phone Number"
                      placeholder="Enter your phone number"
                      margin="dense"
                      size="small"
                      {...register("phoneNumber", {
                        required: "Phone number is required",
                        pattern: { value: /^[0-9]{10,15}$/, message: "Invalid phone number" },
                      })}
                      error={!!errors.phoneNumber}
                      helperText={errors.phoneNumber?.message}
                    />
                  </Grid>
                </Box>

                {/* Email */}
                <TextField
                  fullWidth
                  label="Email Address"
                  placeholder="Please type email ..."
                  margin="dense"
                  size="small"
                  sx={{ mt: 1 }}
                  {...register("email", {
                    required: "Email is required",
                    pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "Invalid email format" },
                  })}
                  error={!!errors.email}
                  helperText={errors.email?.message}
                />

                {/* Password */}
                <TextField
                  fullWidth
                  label="Password"
                  placeholder="Please type here ..."
                  type={showPassword ? "text" : "password"}
                  margin="dense"
                  size="small"
                  sx={{ mt: 1 }}
                  {...register("password", {
                    required: "Password is required",
                    minLength: { value: 6, message: "Minimum 6 characters" },
                  })}
                  error={!!errors.password}
                  helperText={errors.password?.message}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowPassword(!showPassword)}>
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />

                {/* Confirm Password */}
                <TextField
                  fullWidth
                  label="Confirm Password"
                  placeholder="Please type confirm Password ..."
                  type={showConfirmPassword ? "text" : "password"}
                  margin="dense"
                  size="small"
                  sx={{ mt: 1 }}
                  {...register("confirmPassword", {
                    required: "Confirm Password is required",
                    validate: (value) => value === password || "Passwords do not match",
                  })}
                  error={!!errors.confirmPassword}
                  helperText={errors.confirmPassword?.message}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                          {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />

                <Box textAlign="right" sx={{ mt: { xs: 2, md: 1 }, mb: 0 }}>
                  <Link
                    href="/forgetpass"
                    sx={{ color: "#4D4D4D", "&:hover": { color: "#3252DF" }, textDecoration: "none" }}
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
                    mt: { xs: 2, md: 2 },
                    py: 1,
                    borderRadius: 2,
                    textTransform: "none",
                    fontSize: 20,
                    backgroundColor: "#3252DF",
                    transition: "all .3s",
                    "&:hover": { backgroundColor: "#1f3cbb" },
                  }}
                >
                  {isSubmitting ? "Signing Up..." : "Sign Up"}
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>

        {/* RIGHT SIDE IMG */}
        <Grid
          item
          xs={12}
          md={6}
          sx={{
            width: { xs: "100%", md: "50%" },
            backgroundImage: `url(${regimg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            display: { xs: "none", md: "flex" },
            alignItems: "flex-end",
            borderRadius: "30px",
            ml: { md: "auto" },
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
              p: { md: 4 },
            }}
          >
            <Box sx={{ marginBottom: { md: "50px" }, marginLeft: { md: "50px" } }}>
              <Typography variant="h4" fontWeight="bold">
                Sign up to Roamhome
              </Typography>
              <Typography sx={{ fontSize: { md: "20px" } }}>Homes as unique as you.</Typography>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}

export default Register;
>>>>>>> feature/shereen
