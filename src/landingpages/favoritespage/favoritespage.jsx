import { Box, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { baseURL, FavRoom_URL } from "../../constants/api";
import axios from "axios";
import { toast } from "react-toastify";
import { Room } from "@mui/icons-material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

function FavPage(){
    const [Favs,setFavs] =useState([]);

    const getAllFav =async()=>{
        try {
            let response = await axios.get(`${baseURL}${FavRoom_URL.GETALLFAVROOM}`,{headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },})
            console.log(response.data.data.favoriteRooms[0].rooms)
            setFavs(response.data.data.favoriteRooms[0].rooms)
        } catch (error) {
             toast.error(error.response?.data?.message || "Something went wrong");
             console.log(error.response?.data);
        }
    }

    /////////remove fav//////////
    const deleteFav =async(roomId)=>{
        try {
            console.log('roomid:',roomId)
            let response =await axios.delete(`${baseURL}${FavRoom_URL.REMOVEFAV_ROOM}${roomId}`,{data: { roomId },headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },})
            console.log(response)
            toast.success("Room removed from Favs")
            getAllFav();
        } catch (error) {
            toast.error(error.response?.data?.message || "Something went wrong");
            
        }
    }
    ///////////////

      useEffect(() => {
        getAllFav();
      }, []);

    return(
        <>
        <Box sx={{mx:16,mb:5}}>
            <Box sx={{display:"flex",justifyContent:"center",alignItems:"center",mt:5}}><Typography variant="h4">Your Favorites</Typography></Box>
            <Box sx={{mt:4,mb:2}}>
                 <Typography>ALL Rooms </Typography>
            </Box>
            <Box sx={{display:"flex",gap:2,flexWrap: "wrap",}}>
                {Array.isArray(Favs) &&
                    Favs.map((fav)=>(
                    //    fav.rooms.map((room)=>(
                        <Box sx={{width:"23%",height:220,mb:4}} key={fav._id}>
                            <Box sx={{height:"90%",backgroundImage:`url(${fav.images?.[0]})`,backgroundSize: "cover",mb:1,borderRadius:5}}></Box>
                               <Box sx={{display:"flex",justifyContent:"space-between"}}>
                               <Box>
                                  <Typography>Room {fav.roomNumber}</Typography>
                                  <Typography variant="p">Price: {fav.price} L.E</Typography>
                                </Box>
                                <Box sx={{mt:1}}>
                                      <FavoriteBorderIcon onClick={()=>deleteFav(fav._id)} sx={{ fontSize: 30,color: "#ff0000" }} />
                                </Box>
                                </Box>
                            </Box>
                            
                                ))}
                        </Box>
        </Box>
        </>
    )
}
export default FavPage;