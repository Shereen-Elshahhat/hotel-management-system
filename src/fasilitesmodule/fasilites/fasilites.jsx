import { Box, Button,Menu, MenuItem, IconButton, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography, Dialog, DialogTitle, DialogContent, DialogActions } from "@mui/material";
import React, { useEffect, useState } from "react";
import axios from 'axios';
import { baseURL, Fasilities_URL} from "../../constants/api";
import { useTheme, useMediaQuery } from "@mui/material";
import { User_URL } from "../../constants/api";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from '@mui/icons-material/Search';
import { toast } from 'react-toastify';
import { useForm } from "react-hook-form";
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';




function Fasilities(){
  const {
      register,
      handleSubmit,
      reset,
      formState: { errors, isSubmitting },
    } = useForm();

////////////////get data/////////////////
    const [fasilities , setFasilities] = useState([]);
    const getAllFasilities =async()=>{
        try {
            let response = await axios.get(`${baseURL}${Fasilities_URL.GETALLFASILITIES}`,{headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },});
            console.log(response.data.data.facilities)
            setFasilities(response.data.data.facilities);
        } catch (error) {
            console.log(error)
            
        }
    }
    
    /////delete model/////
    const [openDelete, setOpenDelete] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    //////////////////delete////////
    const DeleteFas =async()=>{
      try {
        let response =await axios.delete(`${baseURL}${Fasilities_URL.DELETE_FASILITIES(selectedId)}`,{headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },})
        console.log("pppoooppp");
       setFasilities(prev => prev.filter(item => item._id !== selectedId));
        toast.success("Fasility deleted successfully")
      } catch (error) {
        console.log(error)
      }
    }

    ////////ADD UPDATE FAS//////////////
    const [openAdd ,setOpenAdd] = useState(false);
    const [selectedFacility, setSelectedFacility] = useState(null);

    
    const onSubmit =async(data)=>{
      if (selectedId) {
        try {
        let response =await axios.put(`${baseURL}${Fasilities_URL.UPDATE_FASILITIES(selectedId)}`,data,{headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },})
        // console.log(`${baseURL}${Fasilities_URL.CREATE_FASILITIES(selectedId)}`)
        toast.success("Fasility updated successfully")
        getAllFasilities()
      } catch (error) {
        console.log(error)
      }
        
      } else {
        try {
        let response =await axios.post(`${baseURL}${Fasilities_URL.CREATE_FASILITIES}`,data,{headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },})
        console.log(response.data)
        toast.success("Fasility added successfully")
        getAllFasilities()
      } catch (error) {
        console.log("aha")
      }
    }
      }
      


   ///////////drop down and view modal//////////
       const [anchorEl, setAnchorEl] = React.useState(null);
       const [menuId, setMenuId] = useState(null);
        const [openModal, setOpenModal] = React.useState(false);
        const [selectedfas,setSelectedfas] =useState(null)
        const open = Boolean(anchorEl);
        
          const handleClick = (event, fas) => {
             setAnchorEl(event.currentTarget);
             setMenuId(fas._id);
             setSelectedfas(fas);
          };
          const handleClose = () => {
              setAnchorEl(null);
              setMenuId(null);
            };
        //////////////////

      /////////filiteration///////////
      const [search, setSearch] = useState("");

      const filteredFasilities = fasilities.filter((item) =>
         item.name?.toLowerCase().includes(search.toLowerCase())
         );

     ////////////////pagination//////////////
     const [page, setPage] = useState(1);
     const rowsPerPage = 4; // عدد العناصر في الصفحة
     
     const startIndex = (page - 1) * rowsPerPage;
     const endIndex = startIndex + rowsPerPage;

     const paginatedFasilities = filteredFasilities.slice(startIndex, endIndex);

        


       const theme = useTheme();
       const isMobile = useMediaQuery(theme.breakpoints.down("sm"));


  useEffect(() => {
    getAllFasilities();
    if (selectedFacility) {
    reset({ name: selectedFacility.name });
  }
 
  },[selectedFacility, reset]);
    return(
        <>
        <Box sx={{
            display:"flex",
            justifyContent:"space-between",
            alignItems: "center",
        
            }}> 
        <Box>
            <Typography variant="h5" >Fasilities Table Details</Typography>
            <Typography variant="p" >You can check all details</Typography>
        </Box>
        <Box> 
          <Button 
             onClick={() => {
                  // setSelectedId(fas._id);
                          setOpenAdd(true);
                          setSelectedFacility(null);
                         reset({ name: "" });
                          }}
            variant="contained"
             sx={{mt:1,mx:1}}>
              Add new fasility
          </Button></Box>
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
            <TableRow sx={{backgroundColor: "rgba(248, 249, 251, 1)",}}>
              <TableCell>Fasility Name</TableCell>
              {!isMobile && <TableCell>Created BY</TableCell>}
              <TableCell>Created At</TableCell>
              {!isMobile && <TableCell>Updated At </TableCell>}
              <TableCell>Actions</TableCell>

            </TableRow>
          </TableHead>
         
           <TableBody>
            {fasilities && fasilities.length > 0 ? (
               paginatedFasilities.map((fas) => (
                 <TableRow key={fas._id}>
                     <TableCell>{fas.name}</TableCell>
                     {!isMobile && <TableCell>{fas.createdBy?.userName}</TableCell>}
                     <TableCell>{fas.createdAt}</TableCell>
                     {!isMobile && <TableCell>{fas.updatedAt}</TableCell>}
                  <TableCell>
                     <IconButton onClick={(e) => handleClick(e, fas)}>
                       <MoreVertIcon />
                    </IconButton>

                   <Menu
                      anchorEl={anchorEl}
                      open={menuId === fas._id} 
                      onClose={handleClose}
                       PaperProps={{
                      sx: {
                        boxShadow: '0px 1px 3px rgba(214, 214, 214, 0.2)', 
                        borderRadius: 1, 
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
                   <MenuItem onClick={() => {
                         setSelectedId(menuId);
                         setSelectedFacility(fas);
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
                  <TableCell colSpan={6}>No users found</TableCell>
                </TableRow>
              )}
            </TableBody>

          </Table>
      </TableContainer>
      <Stack spacing={2} sx={{ mt: 2, alignItems: "center" }}>
  <Pagination
    count={Math.ceil(filteredFasilities.length / rowsPerPage)}
    page={page}
    onChange={(e, value) => setPage(value)}
    color="primary"
  />
</Stack>

     </Box>
      {/* ////////VIEW MODAL////////// */}
     
          <Dialog open={openModal} onClose={() => setOpenModal(false)} sx={{p:3}}>
             <DialogTitle variant="h5" sx={{borderBottom: "2px soild gray",fontWeight:"bold",backgroundColor:"#f5f5f5"}}>User Details</DialogTitle>
     
             <DialogContent sx={{py:3}}>
               {selectedfas ?(
                 <>
                 <Typography variant="h6" sx={{mt:4}}>User Name : {selectedfas._id}</Typography>
               <Typography variant="h6" sx={{mt:1}}>Email : {selectedfas.name}</Typography>
               <Typography variant="h6" sx={{mt:1,mb:2}}>Country : {selectedfas.createdAt}</Typography>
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
             Are you sure you want to delete this Fasility?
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
           onClick={DeleteFas}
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
              {selectedId ? "Edit facility" : "Add facility"}
            </DialogTitle>


           <DialogContent sx={{width:"380px"}}>
               <Box
                  component="form"
                   // sx={{ width: { xs: "100%", md: "80%" } }}
                    onSubmit={handleSubmit(onSubmit)}
                     >
                      <TextField
                        fullWidth
                        label="fasility name"
                        placeholder="Please type here ..."
                        margin="normal"
                        size="small"
                        {...register("name", {
                          required: "name is required", 
                         })}
                        error={!!errors.name}
                        helperText={errors.name?.message}
                        />
                       

                        <DialogActions>
          <Button
                     color="error"
             onClick={() => setOpenAdd(false)}
           >
            Cancel
           </Button>

           <Button
               type="submit"
               variant="contained"
               >
             {selectedId ? "Update" : "Add"}
           </Button>


          
         </DialogActions>
                     </Box>
           </DialogContent>

           
        </Dialog>
        </>
    )
}
export default Fasilities;