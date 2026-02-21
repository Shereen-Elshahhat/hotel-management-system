import { Box, Button, Container, Grid, MenuItem, TextField, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { baseURL, Fasilities_URL, Room_URL } from './../../constants/api';
import { toast } from "react-toastify";
import { Controller, useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function RoomData(){
    const navigate =useNavigate();

    const {
      register,
      handleSubmit,
      control,
      reset,
      formState: { errors, isSubmitting },
    } = useForm({
  defaultValues: {
    facilities: [],
  },
});

  const {id} =useParams()
    console.log(id)


    const appendToFormData =(data)=>{
        const formData = new FormData();
        formData.append('roomNumber',data.roomNumber.toString());
        formData.append('price',data.price.toString());
        formData.append('capacity',data.capacity.toString());
        formData.append('discount',data.discount.toString());
        data.facilities.forEach((facility) =>{
          formData.append("facilities[]",facility)
        })
        
        return formData;

    }
    
    const onSubmit = async (data) => {
      let RoomData =appendToFormData(data);
      if (id) {
     try {

        let response =await axios.put(`${baseURL}${Room_URL.UPDATE_ROOM(id)}`,RoomData,{headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },})
        console.log(response.data.data.room)
        toast.success('Room updated successfully');
        navigate("/dashboard/rooms");
        
       
      } catch (error) {
        console.log(error.response?.data); // ده غالبًا فيه رسالة خطأ من الباك
  toast.error(error.response?.data?.message || "Something went wrong");
        
      }
  } else {
    try {

    let response = await axios.post(`${baseURL}${Room_URL.CREATE_ROOM}`, RoomData, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });

    console.log(response.data);
    toast.success('Room added successfully');
        navigate("/dashboard/rooms");

  } catch (error) {
    toast.error(error.response?.data?.message || "Something went wrong");
    console.log(error.response?.data);
  }
  }
};
////////////////get data/////////////////
    const [facilities , setFasilities] = useState([]);
    const getAllFasilities =async()=>{
        try {
            let response = await axios.get(`${baseURL}${Fasilities_URL.GETALLFASILITIES}`,{headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },});
            console.log(response.data.data.facilities)
            setFasilities(
               Array.isArray(response.data.data.facilities)
                  ? response.data.data.facilities
             : []
              );
         console.log("FULL RESPONSE", response.data);

        } catch (error) {
            console.log(error)
            
        }
    }
    /////////////update//////////////
    const[update,setUpdate]= useState(null)

    const UpdateRoom =async()=>{
      try {
        let response =await axios.get(`${baseURL}${Room_URL.UPDATE_ROOM(id)}`,{headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },})
        console.log(response.data.data.room)
        setUpdate(response.data.data.room)
      } catch (error) {
        console.log(error)
        
      }
    }
    
      useEffect(() => {
        getAllFasilities();
        if(id)
          UpdateRoom();
     
      },[id]);

     useEffect(() => {
    if (update) {
      reset({
        roomNumber: update.roomNumber,
        price: update.price,
        capacity: update.capacity,
        discount: update.discount,
        facilities: update.facilities?.map(f => f._id) || [],
      });
    }
}, [update]);


    return(
        <>

        <Container maxWidth="md" >
        <Box sx={{ display:"flex",justifyContent:"center",alignItems:"center"}}>
          <Box 
             component="form"
             sx={{ width: { xs: "100%", md: "64%" } }}
             onSubmit={handleSubmit(onSubmit)}
             >
            
            <TextField
                fullWidth
                label="Room Number"
                variant="outlined"
                sx={{
                  flexGrow: 1,
                  mt:6
                }}
                {...register("roomNumber", {
                    required: "Room number is required",
                  })}
                  error={!!errors.roomNumber}
                  helperText={errors.roomNumber?.message}/>
               
               <TextField
                fullWidth
                label="Price"
                variant="outlined"
                sx={{
                  flexGrow: 1,
                  mt:2
                }}
                {...register("price", {
                    required: "price is required",
                  })}
                  error={!!errors.price}
                  helperText={errors.price?.message}
                />
               
               <TextField
                fullWidth
                label="capacity"
                variant="outlined"
                sx={{
                  flexGrow: 1,
                  mt:2
                }}
                {...register("capacity", {
                    required: "capacity is required",
                  })}
                  error={!!errors.capacity}
                  helperText={errors.capacity?.message}/>
             
             <TextField
                fullWidth
                label="discount"
                variant="outlined"
                sx={{
                  flexGrow: 1,
                  mt:2,
                  mb:2
                }}
                {...register("discount", {
                    required: "discount is required",
                  })}
                  error={!!errors.discount}
                  helperText={errors.discount?.message}/>

               <Controller
                  name="facilities"
                  control={control}
                  rules={{ required: "facilities is required" }}
                  render={({ field, fieldState }) => (
                    <TextField
                      select
                      label="Facilities"
                    fullWidth
                  value={field.value || []}   // 🔥 مهم
                 onChange={field.onChange}
                   SelectProps={{ multiple: true }}
                error={!!fieldState.error}
                 helperText={fieldState.error?.message}
                >
                {
                  facilities.map((fac) => (
                    <MenuItem key={fac._id} value={fac._id}>
                      {fac.name}
                    </MenuItem>
                  ))}
    </TextField>
  )}
/>

            
            {/* <TextField
                fullWidth
                type="file"
                variant="outlined"
                sx={{
                  flexGrow: 1,
                  maxWidth: 550,
                  mt:2
                }}
                {...register("imgs", {
                    required: "imgs is required",
                  })}
                  error={!!errors.imgs}
                  helperText={errors.imgs?.message}
                /> */}
            <Box sx={{display:"flex",justifyContent:"space-between" ,gap:2,mt:3}}>
                <Box> 
                    <Button variant="outlined" color="error">Cancel</Button>
                </Box>
                <Box> 
                    <Button variant="contained" type="submit" sx={{px:5}}>Save</Button>
                </Box>
            </Box>
          </Box>
        </Box>
        </Container>
        </>
    )
}
export default RoomData;