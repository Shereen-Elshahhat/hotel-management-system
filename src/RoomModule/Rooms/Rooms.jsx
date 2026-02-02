import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Menu, MenuItem, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import axios  from 'axios';
import { baseURL, Room_URL } from "../../constants/api";
import { useTheme, useMediaQuery } from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from '@mui/icons-material/Search';
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';





function Rooms(){
    const [rooms , setRooms] = useState([]);
    const navigate =useNavigate();

   
    
    const getAllRooms =async()=>{
        try {
            let response = await axios.get(`${baseURL}${Room_URL.GETALLROOMS}`,{headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },});
            console.log(response.data.data.rooms)
            setRooms(response.data.data.rooms);
        } catch (error) {
            console.log(error)
            
        }
    }

    
/////delete model/////
    const [openDelete, setOpenDelete] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    //////////////////delete////////
    const DeleteRoom =async()=>{
      try {
        let response =await axios.delete(`${baseURL}${Room_URL.DELETE_ROOM(selectedId)}`,{headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },})
        console.log("pppoooppp");
        setRooms(prev => prev.filter(item => item._id !== selectedId));
        toast.success("Room deleted successfully")
      } catch (error) {
         console.log(error.response?.data); // ده غالبًا فيه رسالة خطأ من الباك
          toast.error(error.response?.data?.message || "Something went wrong");
      }
    }
/////////filiteration///////////
       const [search, setSearch] = useState("");
         
      const filteredrooms = rooms.filter((item) =>
           item.roomNumber?.toLowerCase().includes(search.toLowerCase())
       );

////////////////pagination//////////////
        const [page, setPage] = useState(1);
         const rowsPerPage = 4; // عدد العناصر في الصفحة
            
        const startIndex = (page - 1) * rowsPerPage;
         const endIndex = startIndex + rowsPerPage;
       
            const paginatedRooms = filteredrooms.slice(startIndex, endIndex);
       
         
////////////////////////
 const [anchorEl, setAnchorEl] = React.useState(null);
    const [menuId, setMenuId] = useState(null);
    const [openModal, setOpenModal] = React.useState(false);
     const [selectedroom,setSelectedroom] =useState(null);
     
    const open = Boolean(anchorEl);

    const handleClick = (event,room) => {
      setAnchorEl(event.currentTarget);
      setMenuId(room._id);
      setSelectedroom(room);
    };

    const handleClose = () => {
      setAnchorEl(null);
      setMenuId(null);
    };


const theme = useTheme();
const isMobile = useMediaQuery(theme.breakpoints.down("sm"));


  useEffect(() => {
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
            <Typography variant="h5" >Rooms Table Details</Typography>
            <Typography variant="p" >You can check all details</Typography>
        </Box>
        <Box> <Button variant="contained" sx={{mt:1,mx:1}} onClick={()=>{navigate("/dashboard/room-data")}}>Add new room</Button></Box>
        </Box>
    <Box>
      {/* 🔍 Search Section */}
      <Box
        sx={{ display: "flex", gap: 2, mt: 3, mb: 1, }}>
        <TextField
          label="Search"
          variant="outlined"
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{
            flexGrow: 1,
            maxWidth: 480,
           }}/>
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
              <TableCell>Price</TableCell>
              {!isMobile && <TableCell>Discount</TableCell>}
              {!isMobile &&<TableCell>Capacity</TableCell>}
              <TableCell>Category</TableCell>
              <TableCell>Actions</TableCell>

            </TableRow>
          </TableHead>

          
          <TableBody>
            
            {rooms && rooms.length > 0 ? (
               paginatedRooms.map((room) => (
                <TableRow key={room._id}>
                <TableCell>{room.roomNumber}</TableCell>
                <TableCell>{room.price} L.E</TableCell>
                {!isMobile &&<TableCell>{room.discount}%</TableCell>}
                {!isMobile &&<TableCell>{room.capacity}</TableCell>}
                <TableCell>{room.facilities?.map(f => f.name).join(" , ")}</TableCell>
                <TableCell>
                    <IconButton onClick={(e) => handleClick(e, room)}>
                     <MoreVertIcon />
                    </IconButton>

                   <Menu
                    anchorEl={anchorEl}
                    open={menuId === room._id} 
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

               <MenuItem onClick={handleClose}>
               <EditIcon sx={{ mr: 1 }} />
                <Link
               to={`/dashboard/room-data/${room._id}`}
                style={{ textDecoration: "none", color: "inherit" }}
               >
               Edit
              </Link>
              </MenuItem>

               <MenuItem onClick={() => {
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
             </TableRow>))
               ) : (
                 <TableRow>
                   <TableCell colSpan={6}>No Rooms found</TableCell>
                 </TableRow>
               )}
                
          </TableBody>
        </Table>
      </TableContainer>
      <Stack spacing={2} sx={{ mt: 2, alignItems: "center" }}>
  <Pagination
    count={Math.ceil(filteredrooms.length / rowsPerPage)}
    page={page}
    onChange={(e, value) => setPage(value)}
    color="primary"
  />
</Stack>

     </Box>

      {/* ////////VIEW MODAL////////// */}
          
               <Dialog open={openModal} onClose={() => setOpenModal(false)} sx={{p:3}}>
                  <DialogTitle variant="h5" sx={{borderBottom: "2px soild gray",fontWeight:"bold",backgroundColor:"#f5f5f5"}}>Rooms Details</DialogTitle>
          
                  <DialogContent sx={{py:3,width:"380px"}} >
                    {selectedroom ?(
                      <>
                      <Typography variant="h6" sx={{mt:4}}>Room Num : {selectedroom.roomNumber}</Typography>
                    <Typography variant="h6" sx={{mt:1}}>Price : {selectedroom.price} L.E</Typography>
                    <Typography variant="h6" sx={{mt:1,mb:2}}>Discount : {selectedroom.discount} %</Typography>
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
                             Are you sure you want to delete this Room ?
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
                           onClick={DeleteRoom}
                           >
                           Delete
                           </Button>
                         </DialogActions>
                        </Dialog>
        </>
    )
}
export default Rooms;