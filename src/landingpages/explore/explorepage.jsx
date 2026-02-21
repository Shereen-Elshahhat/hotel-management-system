import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { Box, Typography } from "@mui/material";

const ExplorePage = () => {
  const location = useLocation();
  const [rooms, setRooms] = useState([]);

  // قراءة query params
  const params = new URLSearchParams(location.search);
  const startDate = params.get("startDate");
  const endDate = params.get("endDate");

  const getAllRooms=async()=>{
    try {
        let response =await axios.get("https://upskilling-egypt.com:3000/api/v0/portal/rooms/available",{
            params: { page: 1, size: 10, startDate, endDate },
        })
        console.log(response.data.data.rooms)
        setRooms(response.data.data.rooms)
        
    } catch (error) {
        console.log(error)
        
    }
  }

  useEffect(() => {
    getAllRooms();
  }, []);

  return (
    <>
    <Box sx={{mx:16,mb:5}}>
        <Box sx={{display:"flex",justifyContent:"center",alignItems:"center",mt:5}}><Typography variant="h4">Explore All Rooms</Typography></Box>
        <Box sx={{mt:4,mb:2}}>
             <Typography>ALL Rooms </Typography>
        </Box>
             <Box sx={{display:"flex",gap:2,flexWrap: "wrap",}}>
                   {Array.isArray(rooms) &&
                   rooms.map((room,index)=>(
        
                    <Box sx={{width:"23%",height:220,mb:4}} key={index}>
                      <Box sx={{height:"90%",backgroundImage:`url(${room?.images?.[0]})`,backgroundSize: "cover",mb:1,borderRadius:5}}></Box>
                      <Typography>Room {room.roomNumber}</Typography>
                      <Typography variant="p">Capacity: {room.capacity} persons</Typography>
                    </Box>
        
                    ))}
                    </Box>
    </Box>
    </>
  );
};

export default ExplorePage;
