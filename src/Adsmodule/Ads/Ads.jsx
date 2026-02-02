import { Box, Button,Menu, MenuItem, IconButton, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography, Dialog, DialogTitle, DialogContent, DialogActions, FormControlLabel, Switch } from "@mui/material";
import React, { useEffect, useState } from "react";
import axios from 'axios';
import { baseURL, Room_URL} from "../../constants/api";
import { useTheme, useMediaQuery } from "@mui/material";
import { User_URL } from "../../constants/api";
import { Link } from 'react-router-dom';
import MoreVertIcon from "@mui/icons-material/MoreVert";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from '@mui/icons-material/Search';
import { Ads_URL } from './../../constants/api';
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';








function Ads(){
    const [Adss , setAds] = useState([]);
      const {
          register,
          handleSubmit,
          reset,
          formState: { errors, isSubmitting },
        } = useForm();
    
    
    const getAllADS =async()=>{
        try {
            let response = await axios.get(`${baseURL}${Ads_URL.GETALLADS}`,{headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },});
            console.log(response.data.data.ads)
            setAds(response.data.data.ads);
        } catch (error) {
            console.log(error)
            
        }
    }

    const [anchorEl, setAnchorEl] = React.useState(null);
    const [menuId, setMenuId] = useState(null);
    const [openModal, setOpenModal] = React.useState(false);
    const [selectedads,setSelectedads] =useState(null)

        const open = Boolean(anchorEl);
    
      const handleClick = (event, Ads) => {
         setAnchorEl(event.currentTarget);
         setMenuId(Ads._id);
         setSelectedads(Ads);
      };

    
        const handleClose = () => {
          setAnchorEl(null);
          setMenuId(null);
        };
        
          /////////filiteration///////////
              const [search, setSearch] = useState("");

        
             const filteredAdss = Adss.filter((item) =>
             item.room?.roomNumber.toLowerCase().includes(search.toLowerCase())
             );
              ////////////////pagination//////////////
                  const [page, setPage] = useState(1);
                  const rowsPerPage = 4; // عدد العناصر في الصفحة
                  
                  const startIndex = (page - 1) * rowsPerPage;
                  const endIndex = startIndex + rowsPerPage;
             
                  const paginatedAdss = filteredAdss.slice(startIndex, endIndex);
             

        
           ////////////////////////
      /////delete model/////
    const [openDelete, setOpenDelete] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    //////////////////delete////////
    const DeleteAds =async()=>{
      try {
        let response =await axios.delete(`${baseURL}${Ads_URL.DELETE_ADS(selectedId)}`,{headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },})
        console.log("pppoooppp");
        setAds(prev => prev.filter(item => item._id !== selectedId));
        toast.success("Ads deleted successfully")
      } catch (error) {
        console.log(error)
      }
    }   
    //////////////////get rooms //////////////
    const [rooms , setRooms] = useState([]);
    const getAllRooms =async()=>{
            try {
                let response = await axios.get(`${baseURL}${Room_URL.GETALLROOMS}`,{headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },});
                console.log(response.data.data.rooms)
                setRooms(response.data.data.rooms);
            } catch (error) {
                console.log(error)
                
            }
        }
    ////////////////////////
     const [openAdd ,setOpenAdd] = useState(false);

 
    
        
        const onSubmit =async(data)=>{
          if (selectedId) {
             const payload = {
               discount: data.discount,
               isActive: data.isActive,
            };
            try {
            let response =await axios.put(`${baseURL}${Ads_URL.UPDATE_ADS(selectedId)}`,payload,{headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },})
            console.log(response.data)
            toast.success("ADS updated successfully")
            getAllADS()
          } catch (error) {
            toast.error(error.response?.data?.message || "Something went wrong");
                console.log(error.response?.data);
          }
            
          } else {
            try {
            let response =await axios.post(`${baseURL}${Ads_URL.GETALLADS}`,data,{headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },})
            console.log(response.data)
            toast.success("ADS added successfully")
            getAllADS()
          } catch (error) {
            toast.error(error.response?.data?.message || "Something went wrong");
                console.log(error.response?.data);
          }
        }
          }
          

        const theme = useTheme();
        const isMobile = useMediaQuery(theme.breakpoints.down("sm"));


  useEffect(() => {
    getAllADS();
    getAllRooms();
    
  }, []);
    return(
        <>
        <Box sx={{
            display:"flex",
            justifyContent:"space-between",
            alignItems: "center",
            }}> 
        <Box>
            <Typography variant="h5" >Ads Table Details</Typography>
            <Typography variant="p" >You can check all details</Typography>
        </Box>
        <Box> 
          <Button variant="contained" onClick={() => {
                          setOpenAdd(true);
               }} sx={{mt:1,mx:1}}>Add new ads</Button></Box>
        </Box>
      <Box>
      {/* Search Section */}
      <Box
        sx={{
          display: "flex",
          gap: 2,
          mt: 3,
          mb: 1,
        }}
      >
        <TextField
          label="Search"
          variant="outlined"
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{
         flexGrow: 1,
         maxWidth: 480,
          }}
          />

        <Button  variant="outlined">
          <SearchIcon/>
        </Button>
      </Box>
      {/* 📋 Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{background: "rgba(226, 229, 235, 1)"}}>
              <TableCell>Room Number</TableCell>
              {!isMobile && <TableCell>Price</TableCell>}
              <TableCell>Status</TableCell>
              {!isMobile && <TableCell>Discount</TableCell>}
              <TableCell>Actions</TableCell>

            </TableRow>
          </TableHead>
         
           <TableBody>
            {Adss && Adss.length > 0 ? (
               paginatedAdss.map((Ads) => (
                 <TableRow key={Ads._id}>
                     <TableCell>{Ads.room?.roomNumber}</TableCell>
                     {!isMobile && <TableCell>{Ads.room?.price}</TableCell>}
                     <TableCell>{Ads.isActive ? "true" : "false"}</TableCell>
                     {!isMobile && <TableCell>{Ads.room?.discount}%</TableCell>}
                  <TableCell>
                    <IconButton onClick={(e) => handleClick(e, Ads)}>
                       <MoreVertIcon />
                    </IconButton>


                   <Menu
                      anchorEl={anchorEl}
                      open={menuId === Ads._id} 
                      onClose={handleClose}
                      disableAutoFocusItem
                       PaperProps={{
                      sx: {
                        boxShadow: '0px 1px 3px rgba(214, 214, 214, 0.2)', 
                        borderRadius: 1, 
                       },
                     }}
                    >
                     <MenuItem
                        onClick={() => {
                          handleClose();
                        setOpenModal(true);
                        
                      }}>
                    <VisibilityIcon sx={{ mr: 1 }} />
                     View
                   </MenuItem>
                   
                    <MenuItem onClick={() => {
                         setSelectedId(Ads._id);
                         setSelectedads(Ads);
                         reset({
                         discount: Ads.room?.discount || 0,
                         isActive: Ads.isActive,
                         });
                          setOpenAdd(true);
                          }}>
                       <EditIcon sx={{ mr: 1 }} />
                    
                            Edit
              
                     </MenuItem>

                   <MenuItem
                         onClick={() => {
                           setSelectedId(menuId);
                           setOpenDelete(true);
                            }}
                            sx={{ color: "error.main" }}
                            >
                           <DeleteIcon sx={{ mr: 1 }} />
                              Delete
                       </MenuItem>
                   </Menu>
                  </TableCell>
                 </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6}>No Ads found</TableCell>
                </TableRow>
              )}
            </TableBody>

          </Table>
      </TableContainer>
         <Stack spacing={2} sx={{ mt: 2, alignItems: "center" }}>
            <Pagination
              count={Math.ceil(filteredAdss.length / rowsPerPage)}
              page={page}
              onChange={(e, value) => setPage(value)}
              color="primary"
            />
           </Stack>

     </Box>

     {/* ////////MODAL////////// */}

     <Dialog open={openModal} onClose={() => setOpenModal(false)} sx={{p:3}}>
        <DialogTitle variant="h5" sx={{borderBottom: "2px soild gray",fontWeight:"bold",backgroundColor:"#f5f5f5"}}>User Details</DialogTitle>

        <DialogContent sx={{py:3}}>
          {selectedads ?(
            <>
            <Typography variant="h6" sx={{mt:4}}>ADS Id : {selectedads._id}</Typography>
          <Typography variant="h6" sx={{mt:1}}>Room Num : {selectedads.room?.roomNumber}</Typography>
          <Typography variant="h6" sx={{mt:1,mb:2}}>Price : {selectedads.room?.price} L.E</Typography>
            </>
          ): null}
          
        </DialogContent>

        <DialogActions sx={{display:"flex",justifyContent:"space-between"}}>
          <Button onClick={() => setOpenModal(false)} color="error">CANCEL</Button>
          <Button variant="contained">OK</Button>
        </DialogActions>
      </Dialog>

      
                 {/* ////////////////DELETE MODEL///////// */}
                 <Dialog
                      open={openDelete}
                      onClose={() => setOpenDelete(false)}
                  >
                  <DialogTitle>
                     Confirm Delete
                  </DialogTitle>
      
                 <DialogContent>
                 <Typography>
                   Are you sure you want to delete this Item?
                 </Typography>
                 </DialogContent>
      
                 <DialogActions>
                <Button
                   onClick={() => setOpenDelete(false)}
                 >
                  Cancel
                 </Button>
      
                 <Button
                 color="error"
                 variant="contained"
                 onClick={DeleteAds}
                 >
                 Delete
                 </Button>
               </DialogActions>
              </Dialog>

              {/* ////////////////ADD MODEL///////// */}
                         <Dialog
                              open={openAdd}
                              onClose={() => setOpenAdd(false)}
                          >
                          <DialogTitle>
                            {selectedId ? "Edit ads" : "Add ads"}
                          </DialogTitle>
              
              
                         <DialogContent >
                             <Box
                                component="form"
                                 // sx={{ width: { xs: "100%", md: "80%" } }}
                                  onSubmit={handleSubmit(onSubmit)}
                                   >
                                  {!selectedId && (
                                    <TextField
                                       select
                                       label="Room"
                                       size="small"
                                       sx={{mt:2,mb:2}}
                                       fullWidth
                                       {...register("room", { required: "room is required" })}
                                          >
                                  {rooms.map((room) => (
                                   <MenuItem key={room._id} value={room._id}>
                                         {room.roomNumber}
                                   </MenuItem>
                                    ))}
                                    </TextField>
                                   )} 

                                    <TextField
                                       label="Discount"
                                        type="number"
                                        size="small"
                                       sx={{mt:1,mb:2}}
                                        fullWidth
                                        {...register("discount", {
                                          required: "discount is required",
                                          valueAsNumber: true
                                        })}
                                      />

                                      <FormControlLabel
                                           control={
                                             <Switch {...register("isActive")} defaultChecked={false} />

                                           }
                                           label="Is Active"
                                         />
              
                                      <DialogActions>
              
                         <Button
                             type="submit"
                             variant="contained"
                             onClick={() => setOpenAdd(false)}
                             >
                           Save
                         </Button>
  
                       </DialogActions>
                                   </Box>
                         </DialogContent>                     
                      </Dialog>
        </>
    )
}
export default Ads;