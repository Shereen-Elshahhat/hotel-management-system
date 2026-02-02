import { Box, Button,Menu, MenuItem, IconButton, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography, Dialog, DialogTitle, DialogContent, DialogActions } from "@mui/material";
import React, { useEffect, useState } from "react";
import axios from 'axios';
import { baseURL, Booking_URL} from "../../constants/api";
import { useTheme, useMediaQuery } from "@mui/material";
import { User_URL } from "../../constants/api";
import { Link } from 'react-router-dom';
import MoreVertIcon from "@mui/icons-material/MoreVert";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from '@mui/icons-material/Search';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';




function Booking(){
    const [bookingRooms , setBookingRooms] = useState([]);
    
    const getAllBookingRooms =async()=>{
        try {
            let response = await axios.get(`${baseURL}${Booking_URL.GETALLBOOKING}`,{headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },});
            console.log(response.data.data.booking)
            setBookingRooms(response.data.data.booking);
        } catch (error) {
            console.log(error)
            
        }
    }

    const [anchorEl, setAnchorEl] = React.useState(null);
        const [openModal, setOpenModal] = React.useState(false);
        const [selectedroom,setSelectedroom] =useState(null)
    
            const open = Boolean(anchorEl);
        
          const handleClick = (event, bookingroom) => {
             setAnchorEl(event.currentTarget);
             setSelectedroom(bookingroom);
          };
    
        
            const handleClose = () => {
              setAnchorEl(null);
            };
            
    /////////filiteration///////////
         const [search, setSearch] = useState("");
                     
          const filteredbooking = bookingRooms.filter((item) =>
               item.user?.userName?.toLowerCase().includes(search.toLowerCase())
             );
       ////////////////pagination//////////////
           const [page, setPage] = useState(1);
           const rowsPerPage = 4; // عدد العناصر في الصفحة
           
           const startIndex = (page - 1) * rowsPerPage;
           const endIndex = startIndex + rowsPerPage;
      
           const paginatedbooking = filteredbooking.slice(startIndex, endIndex);
                     
     //////////////////////// 
        


     const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));


  useEffect(() => {
    getAllBookingRooms();
  }, []);
    return(
        <>
        <Box sx={{
            display:"flex",
            justifyContent:"space-between",
            alignItems: "center",
        
            }}> 
        <Box>
            <Typography variant="h5" >Booking Table Details</Typography>
            <Typography variant="p" >You can check all details</Typography>
        </Box>
        
        </Box>
    <Box>
      {/* 🔍 Search Section */}
      <Box
        sx={{
          display: "flex",
        //   justifyContent:"space-between",
          gap: 2,
          mt: 3,
          mb: 1,
        }}
      >
        <TextField
          label="Search"
          variant="outlined"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          size="small"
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
              <TableCell>Clint Name</TableCell>
              {!isMobile && <TableCell>Room Number</TableCell>}
              <TableCell>Price</TableCell>
              {!isMobile && <TableCell>status</TableCell>}
              <TableCell>Actions</TableCell>

            </TableRow>
          </TableHead>
         
           <TableBody>
            {bookingRooms && bookingRooms.length > 0 ? (
               paginatedbooking.map((bookingroom) => (
                 <TableRow key={bookingroom._id}>
                     <TableCell>{bookingroom.user?.userName}</TableCell>
                     <TableCell>{bookingroom.room?.roomNumber}</TableCell>
                     <TableCell>{bookingroom.totalPrice} L.E</TableCell>
                     {!isMobile && <TableCell>{bookingroom.status}</TableCell>}
                  <TableCell>
                     <IconButton onClick={(e) => handleClick(e, bookingroom)}>
                       <MoreVertIcon />
                    </IconButton>

                   <Menu
                      anchorEl={anchorEl}
                      open={Boolean(anchorEl)}
                      onClose={handleClose}
                       PaperProps={{
                      sx: {
                        boxShadow: '0px 1px 3px rgba(214, 214, 214, 0.2)', // شادو خفيف
                        borderRadius: 1, // optional: حواف مدورة صغيرة
                       },
                     }}
                    >
                     <MenuItem
                        onClick={() => {
                        setOpenModal(true);
                        handleClose();
                      }}>
                    <VisibilityIcon sx={{ mr: 1 }} />
                     View
                   </MenuItem>
                   </Menu>
                  </TableCell>
                 </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6}>No rooms found</TableCell>
                </TableRow>
              )}
            </TableBody>

          </Table>
      </TableContainer>
      <Stack spacing={2} sx={{ mt: 2, alignItems: "center" }}>
      <Pagination
         count={Math.ceil(filteredbooking.length / rowsPerPage)}
         page={page}
         onChange={(e, value) => setPage(value)}
         color="primary"
       />
      </Stack>
     </Box>
      {/* ////////MODAL////////// */}
     
          <Dialog open={openModal} onClose={() => setOpenModal(false)} sx={{p:3}}>
             <DialogTitle variant="h5" sx={{borderBottom: "2px soild gray",fontWeight:"bold",backgroundColor:"#f5f5f5"}}>Booking Details</DialogTitle>
     
             <DialogContent sx={{py:5,width:"380px"}}>
               {selectedroom ?(
                 <>
                 <Typography variant="h6" sx={{mt:4}}>Room Number : {selectedroom.room?.roomNumber}</Typography>
                 <Typography variant="h6" sx={{mt:1}}>Client Name : {selectedroom.user?.userName}</Typography>
               <Typography variant="h6" sx={{mt:1}}>Price : {selectedroom.totalPrice}</Typography>
               <Typography variant="h6" sx={{mt:1}}>Room Status : {selectedroom.status}</Typography>
                 </>
               ): null}
               
             </DialogContent>
     
             <DialogActions>
               <Button onClick={() => setOpenModal(false)} variant="contained">OK</Button>
             </DialogActions>
           </Dialog>
        </>
    )
}
export default Booking;