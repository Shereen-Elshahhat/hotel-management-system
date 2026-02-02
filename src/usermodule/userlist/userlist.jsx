import { Box, Button,Menu, MenuItem, IconButton, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography, Dialog, DialogTitle, DialogContent, DialogActions } from "@mui/material";
import React, { useEffect, useState } from "react";
import axios from 'axios';
import { baseURL} from "../../constants/api";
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








function UserList(){
    const [users , setUsers] = useState([]);
    
    const getAllUsers =async()=>{
        try {
            let response = await axios.get(`${baseURL}${User_URL.GET_ALL_USER}`,{headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },});
            console.log(response.data.data.users)
            setUsers(response.data.data.users);
        } catch (error) {
            console.log(error)
            
        }
    }

    const [anchorEl, setAnchorEl] = React.useState(null);
    const [openModal, setOpenModal] = React.useState(false);
    const [selectedUser,setSelectedUser] =useState(null)

        const open = Boolean(anchorEl);
    
      const handleClick = (event, user) => {
         setAnchorEl(event.currentTarget);
         setSelectedUser(user);
      };

    
        const handleClose = () => {
          setAnchorEl(null);
        };
  /////////filiteration///////////
       const [search, setSearch] = useState("");
         
      const filteredusers = users.filter((item) =>
           item.userName?.toLowerCase().includes(search.toLowerCase())
       );
 ////////////////pagination//////////////
      const [page, setPage] = useState(1);
      const rowsPerPage = 4; // عدد العناصر في الصفحة
      
       const startIndex = (page - 1) * rowsPerPage;
       const endIndex = startIndex + rowsPerPage;
  
       const paginatedusers= filteredusers.slice(startIndex, endIndex);
         
////////////////////////       
    

const theme = useTheme();
const isMobile = useMediaQuery(theme.breakpoints.down("sm"));


  useEffect(() => {
    getAllUsers();
  }, []);
    return(
        <>
        <Box sx={{
            display:"flex",
            justifyContent:"space-between",
            alignItems: "center",
        
            }}> 
        <Box>
            <Typography variant="h5" >Users Table Details</Typography>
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
              <TableCell>User Number</TableCell>
              {!isMobile && <TableCell>phoneNumber</TableCell>}
              <TableCell>Country</TableCell>
              {!isMobile && <TableCell>Email</TableCell>}
              <TableCell>Actions</TableCell>

            </TableRow>
          </TableHead>
         
           <TableBody>
            {users && users.length > 0 ? (
               paginatedusers.map((user) => (
                 <TableRow key={user._id}>
                     <TableCell>{user.userName}</TableCell>
                     {!isMobile && <TableCell>{user.phoneNumber}</TableCell>}
                     <TableCell>{user.country}</TableCell>
                     {!isMobile && <TableCell>{user.email}</TableCell>}
                  <TableCell>
                    <IconButton onClick={(e) => handleClick(e, user)}>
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
                  <TableCell colSpan={6}>No users found</TableCell>
                </TableRow>
              )}
            </TableBody>

          </Table>
      </TableContainer>
      <Stack spacing={2} sx={{ mt: 2, alignItems: "center" }}>
      <Pagination
         count={Math.ceil(filteredusers.length / rowsPerPage)}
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
          {selectedUser ?(
            <>
            <Typography variant="h6" sx={{mt:4}}>User Name : {selectedUser.userName}</Typography>
          <Typography variant="h6" sx={{mt:1}}>Email : {selectedUser.email}</Typography>
          <Typography variant="h6" sx={{mt:1,mb:2}}>Country : {selectedUser.country}</Typography>
            </>
          ): null}
          
        </DialogContent>

        <DialogActions >
          <Button onClick={() => setOpenModal(false)} variant="contained">OK</Button>
        </DialogActions>
      </Dialog>
        </>
    )
}
export default UserList;