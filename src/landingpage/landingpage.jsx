import { Box, InputAdornment, Typography,Button } from "@mui/material";
import React, { useEffect, useState } from "react";
import dayjs from "dayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { IconButton, TextField, Stack } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { DateRangePicker } from "@mui/x-date-pickers-pro/DateRangePicker";
import img from "../assets/image 3.png";
import h1img from "../assets/h1.png";
import h2img from "../assets/h2.png";
import h3img from "../assets/h3.png";
import h4img from "../assets/h4.png";
import ho1img from "../assets/ho1.png";
import ho2img from "../assets/ho2.png";
import ho3img from "../assets/ho3.png";
import ho4img from "../assets/ho4.png";
import familyimg from "../assets/family.png";
import { Rating } from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { toast } from "react-toastify";
import { baseURL, FavRoom_URL } from "../constants/api";





function LandingPage(){
    const [date, setDate] = useState(dayjs());
    const [value, setValue] = React.useState([null, null]);
    const [guests, setGuests] = useState(1 );
    const [ads,setADS] = useState([]);
    const [addfav ,setAddFav] =useState([]);
    const [bookingroom,setBookingRoom] = useState([]);
    const [reviews,setReviews] = useState([]);
    const navigate = useNavigate();

/////////////ads/////
    const getAllAds=async()=>{
      try {
        let response = await axios.get("https://upskilling-egypt.com:3000/api/v0/portal/ads")
        setADS(response.data.data.ads)
      } catch (error) {
        console.log(error)
      }
    }
//////////booking room////////

//////////////////
const handleExplore = () => {
  if (!value[0] || !value[1]) return toast.error("Please select dates");

  const startDate = value[0].format("YYYY-MM-DD");
  const endDate = value[1].format("YYYY-MM-DD");

  navigate(`/explorepage?startDate=${startDate}&endDate=${endDate}`);
};
/////////////////////////
    const increase = () => setGuests((prev) => prev + 1);
     const decrease = () => {
       if (guests > 1) setGuests((prev) => prev - 1);
     };

     const startDate = value[0]
        ? value[0].format("YYYY-MM-DD")
        : null;

     const endDate = value[1]
         ? value[1].format("YYYY-MM-DD")
        : null;
//////////////////////////
////////Add to favs/////////////
     const AddToFav =async(roomId)=>{
       try {
         if (!roomId) {
           toast.error("Room id not found");
         return;
         }
         let response =await axios.post(`${baseURL}${FavRoom_URL.ADDTOFAV_ROOM}`,{roomId},{headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },})
         console.log("Added to fav:",response.data)
         if (response.data?.success === false) {
            toast.info(response.data.message);
            return;
         }
         toast.success("This room added to your favourites")
         navigate('/favoritespage')
       } catch (error) {
        toast.error(error.response?.data?.message || "Something went wrong");
        console.log(error.response?.data);
        
       }
     }
 
     ////////////////reviews///////////
     const getAllReviews =async()=>{
      try {
        let response = await axios.get("https://upskilling-egypt.com:3000/api/v0/portal/room-reviews/68a7c33dccc448ef85a1e2a6",{headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },})
        console.log("kkk")
        console.log(response.data.data.roomReviews)
        setReviews(response.data.data.roomReviews)
      } catch (error) {
        toast.error(error.response?.data?.message || "Something went wrong");
        console.log(error.response?.data);
        
      }
     }
    
    
    useEffect(()=>{
      getAllAds();
      // getAllBookingRooms();
      getAllReviews();
    },[])


    return(
        <>
        {/* //////hero section//// */}
        <Box sx={{minHeight: "90vh",display:"flex",flexDirection:{xs:"column",md:"row"},gap:{xs:4,md:8},alignItems:"center",justifyContent:"center",px: { xs: 2, sm:4, md: 10 },pt:{md:6,xs:3}}}>
            <Box sx={{width:{xs:"90%",md:"40%"},mt: { xs: 4, md: 0 },height: { xs: 280, md: 480 },}}>
                <Typography variant="h4" >
                    Forget Busy Work,<br/>
                    Start Next Vacation
                 </Typography>
                 <Typography variant="p" sx={{mt:3,color:"gray"}}>
                    We provide what you need to enjoy your holiday<br/> with family. Time to make another memorable moments.
                 </Typography>
                 <Box>
                    <Box>
                       <Box sx={{mb:1,mt:3}}><Typography >Start Booking</Typography></Box>
                       <LocalizationProvider dateAdapter={AdapterDayjs}>
                         <DateRangePicker
                             value={value}
                             sx={{width:"75%"}}
                             minDate={dayjs()} 
                             onChange={(newValue) => setValue(newValue)}
                             renderInput={(startProps, endProps) => (
                               <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                                 <TextField {...startProps} fullWidth />
                                 <TextField {...endProps} fullWidth />
                               </Stack>
                             )}
                            />
                        </LocalizationProvider>
                    
                    </Box>

                     <Box>
                         <Box sx={{mb:1,mt:2}}><Typography >Capacity</Typography></Box>
                         <Stack direction="row"  alignItems="center"  >
                           <IconButton onClick={decrease} sx={{background:"red",borderRadius:0,color:"white"}}>
                             <RemoveIcon />
                             </IconButton>
     
                             <TextField
                               value={`${guests} person`}
                               size="small"
                               sx={{
                                 width: "58%",
                                 "& .MuiInputBase-input": {
                                   textAlign: "center",
                                   fontWeight: 500,
                                 },
                               }}
                               InputProps={{
                                 readOnly: true, // لو مش عايزة المستخدم يكتب
                               }}
                             />

                          <IconButton onClick={increase} sx={{background:"green",borderRadius:0,color:"white"}}>
                            <AddIcon />
                          </IconButton>
                          </Stack>
                       </Box>
                       <Button sx={{width:"60%",background:"blue",mt:6,color:"white"}} onClick={handleExplore}>
                        Explore
                       </Button>
                 </Box>
            </Box>
            <Box sx={{width: { xs: "90%", md: "40%" },position: "relative",height: { xs: 350, md: 480 },mt: { xs: 15, md: 0 } ,mb:{xs:2}}}>
                 <Box sx={{width:"77%",height:"84%",position: "absolute",border:1,borderColor:"rgba(229, 229, 229, 1)",borderRadius:5,borderTopLeftRadius:65,mt:7,mx:15}}></Box>
                 <Box sx={{width:"77%",height:"84%",position: "absolute",border:0,borderRadius:5,borderTopLeftRadius:65,mx:10,backgroundImage:`url(${img})`,backgroundSize: "cover",mt:2}}></Box>
            </Box>
        </Box>
        
        {/* ///////main section//// */}
        <Box sx={{ minHeight: "100vh",mx: { xs: 2, md: 16 }}}>
          <Box sx={{mb:2}}>
            <Typography variant="h6">Most popular ads</Typography>
          </Box>
          {ads.length > 0 && (
          <Box sx={{display:"flex",flexDirection: { xs: "column", md: "row" },gap:2}}>
            <Box 
            sx={{width: { xs: "100%", md: "35%" },
            height:450,
            borderRadius:5,
            backgroundImage:`url(${ads[3]?.room?.images?.[0]})`,
            backgroundSize: "cover",
            position: "relative",
            overflow: "hidden",
            cursor: "pointer",

            "&:hover .overlay": {
           opacity: 1,
            },}}
            >
              <Box
                className="overlay"
                sx={{
                   position: "absolute",
                   inset: 0,
                   backgroundColor: "rgba(0,0,0,0.45)",
                   display: "flex",
                   justifyContent: "center",
                   alignItems: "center",
                   gap: 2,
                   opacity: 0,
                   transition: "0.3s ease",
                 }}
                >
                <Box 
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <FavoriteBorderIcon onClick={()=>AddToFav(ads[3]?.room?._id)} sx={{ fontSize: 38,color: "#ffffff" ,"&:hover": { color: "#ff0000" },}} />
                </Box>
                <Box
                  sx={{
                     display: "flex",
                     alignItems: "center",
                     justifyContent: "center",
                     
                   }}>
                    <VisibilityIcon onClick={()=> navigate(`/detailspage/${ad[3]?.room?._id}`)} sx={{ fontSize: 38,color: "#ffffff" ,"&:hover": { color: "#c7c7c7" },}} />
                </Box>
              </Box>
            </Box>

            <Box sx={{width: { xs: "100%", md: "65%" }}}>
              <Box sx={{display:"flex",gap:2,mb:2 ,flexWrap: "wrap"}}>
                {ads.slice(1, 3).map((ad, index) => (
                <Box
                 key={index}
                 sx={{width: { xs: "100%", sm: "48%" },
                 height:215,
                 borderRadius:5,
                 backgroundImage:`url(${ad.room?.images?.[0]})`,
                 backgroundSize: "cover",
                 position: "relative",
                 overflow: "hidden",
                 cursor: "pointer",

                "&:hover .overlay": {
                opacity: 1,
                 }}}
                 >
                 <Box
                className="overlay"
                sx={{
                   position: "absolute",
                   inset: 0,
                   backgroundColor: "rgba(0,0,0,0.45)",
                   display: "flex",
                   justifyContent: "center",
                   alignItems: "center",
                   gap: 2,
                   opacity: 0,
                   transition: "0.3s ease",
                 }}
                >
                <Box 
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <FavoriteBorderIcon onClick={()=>AddToFav(ad?.room?._id)} sx={{ fontSize: 38,color: "#ffffff" ,"&:hover": { color: "#ff0000" },}} />
                </Box>
                <Box
                  sx={{
                     display: "flex",
                     alignItems: "center",
                     justifyContent: "center",
                     
                   }}>
                    <VisibilityIcon onClick={()=> navigate(`/detailspage/${ad?.room?._id}`)} sx={{ fontSize: 38,color: "#ffffff" ,"&:hover": { color: "#c7c7c7" },}} />
                </Box>
              </Box>
                 </Box>
                ))}
              </Box>
              <Box sx={{display:"flex",gap:2,flexWrap: "wrap"}}>
                {ads.slice(1, 3).map((ad, index) => (
                <Box
                 key={index}
                 sx={{width: { xs: "100%", sm: "48%" },
                 height:215,
                 borderRadius:5,
                 backgroundImage:`url(${ad.room?.images?.[0]})`,
                 backgroundSize: "cover",
                position: "relative",
                 overflow: "hidden",
                 cursor: "pointer",

                "&:hover .overlay": {
                opacity: 1,
                 }}}
                 >
                <Box
                className="overlay"
                sx={{
                   position: "absolute",
                   inset: 0,
                   backgroundColor: "rgba(0,0,0,0.45)",
                   display: "flex",
                   justifyContent: "center",
                   alignItems: "center",
                   gap: 2,
                   opacity: 0,
                   transition: "0.3s ease",
                 }}
                >
                <Box 
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <FavoriteBorderIcon onClick={()=>AddToFav(ad?.room?._id)} sx={{ fontSize: 38,color: "#ffffff" ,"&:hover": { color: "#ff0000" },}} />
                </Box>
                <Box
                  sx={{
                     display: "flex",
                     alignItems: "center",
                     justifyContent: "center",
                     
                   }}>
                    <VisibilityIcon onClick={()=> navigate(`/detailspage/${ad?.room?._id}`)} sx={{ fontSize: 38,color: "#ffffff" ,"&:hover": { color: "#c7c7c7" },}} />
                </Box>
              </Box>
                 </Box>
                ))}
              </Box>
            </Box>
          </Box>
            )}

          
          {/* ////////// */}
           <Box sx={{mt:8,mb:1}}>
            <Typography>Houses with beauty backyard</Typography>
          </Box>
          <Box sx={{display:"flex",flexWrap:"wrap",gap:2,mb:14 }}>
            <Box sx={{width: { xs: "48%", md: "23.5%" },mb:{xs:3},height:180}}>
              <Box sx={{height:"90%",backgroundImage:`url(${h1img})`,backgroundSize: "cover",mb:1,borderRadius:5}}></Box>
              <Typography>Tabby Town</Typography>
              <Typography variant="p">nhvcu</Typography>
            </Box>

            <Box sx={{width: { xs: "48%", md: "23.5%" },height:180}}>
              <Box sx={{height:"90%",backgroundImage:`url(${h2img})`,backgroundSize: "cover",mb:1,borderRadius:5}}></Box>
              <Typography>Anggana</Typography>
              <Typography variant="p">nhvcu</Typography>

            </Box>

            <Box sx={{width: { xs: "48%", md: "23.5%" },height:180}}>
              <Box sx={{height:"90%",backgroundImage:`url(${h3img})`,backgroundSize: "cover",mb:1,borderRadius:5}}></Box>
              <Typography>Seattle Rain</Typography>
              <Typography variant="p">nhvcu</Typography>

            </Box>

            <Box sx={{width: { xs: "48%", md: "23.5%" },height:180}}>
              <Box sx={{height:"90%",backgroundImage:`url(${h4img})`,backgroundSize: "cover",mb:1,borderRadius:5}}></Box>
              <Typography>Wodden Pit</Typography>
              <Typography variant="p">nhvcu</Typography>
            </Box>   
          </Box>

          {/* /////////// */}
           <Box sx={{mt:8,mb:1}}>
            <Typography>Hotels with large living room</Typography>
          </Box>
          <Box sx={{display:"flex",flexWrap:"wrap",gap:2,mb:14 }}>
            <Box sx={{width: { xs: "48%", md: "23.5%" },mb:{xs:3},height:180}}>
              <Box sx={{height:"90%",backgroundImage:`url(${ho1img})`,backgroundSize: "cover",mb:1,borderRadius:5}}></Box>
              <Typography>Tabby Town</Typography>
              <Typography variant="p">nhvcu</Typography>
            </Box>

            <Box sx={{width: { xs: "48%", md: "23.5%" },height:180}}>
              <Box sx={{height:"90%",backgroundImage:`url(${ho2img})`,backgroundSize: "cover",mb:1,borderRadius:5}}></Box>
              <Typography>Anggana</Typography>
              <Typography variant="p">nhvcu</Typography>

            </Box>

            <Box sx={{width: { xs: "48%", md: "23.5%" },height:180}}>
              <Box sx={{height:"90%",backgroundImage:`url(${ho3img})`,backgroundSize: "cover",mb:1,borderRadius:5}}></Box>
              <Typography>Seattle Rain</Typography>
              <Typography variant="p">nhvcu</Typography>

            </Box>

            <Box sx={{width: { xs: "48%", md: "23.5%" },height:180}}>
              <Box sx={{height:"90%",backgroundImage:`url(${ho4img})`,backgroundSize: "cover",mb:1,borderRadius:5}}></Box>
              <Typography>Wodden Pit</Typography>
              <Typography variant="p">nhvcu</Typography>

            </Box>
            
          </Box>

          <Box sx={{mt:12,mb:1}}>
            <Typography>Ads</Typography>
          </Box>
          <Box sx={{display:"flex",flexWrap:"wrap",gap:2}}>
           {Array.isArray(ads) &&
            ads.slice(0, 4).map((adds,index)=>(

            <Box sx={{width:{ xs: "48%", md: "23.5%" },mb:{xs:3},height:180}} key={index}>
              <Box sx={{height:"90%",backgroundImage:`url(${adds.room?.images?.[0]})`,backgroundSize: "cover",mb:1,borderRadius:5}}></Box>
              <Typography>Room {adds.room.roomNumber}</Typography>
              <Typography variant="p">Capacity: {adds.room.capacity} persons</Typography>
            </Box>

            ))}
            
            
          </Box>

          <Box sx={{display:"flex",mt:{xs:2,md:10}}}>
            <Box sx={{width:{ xs: "80%", md: "48%" },position: "relative",height:480}}>
                 <Box sx={{width:{ xs: "70%", md: "70%" },height:"84%",position: "absolute",border:1,borderColor:"rgba(229, 229, 229, 1)",borderRadius:3,borderBottomRightRadius:65,mt:3,mx:10}}></Box>
                 <Box sx={{width:{ xs: "70%", md: "70%" },height:"84%",position: "absolute",border:0,borderRadius:3,borderBottomRightRadius:65,mx:10,backgroundImage:`url(${familyimg})`,backgroundSize: "cover",mt:7,mx:15}}></Box>
            </Box>
            <Box sx={{width:{ xs: "48%", md: "48%" },mx:{xs:6,md:5}}}>
              {reviews?.length >0 && (
              <Box sx={{mt:12,mb:5}}>
                <Typography>Happy family</Typography>
                <Rating sx={{mt:2,mb:2}} value={reviews[0].rating} readOnly />
                <Typography variant="h5">{reviews[0].review}</Typography>
                <Typography sx={{mt:1}}>{reviews[0].user?.userName}</Typography>

                <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
                   {/* <ArrowBackIosNewIcon sx={{ fontSize: 28, color: "#B0B0B0" }} /> */}
                   {/* <ArrowForwardIosIcon sx={{ fontSize: 28, color: "#B0B0B0" }} /> */}
               </Box>

              </Box>
              )}
            </Box>
          </Box>
        </Box>

        {/* ////////////footer//////// */}
        <Box sx={{width:"100%",mt:5,px: { xs: 2, sm: 4, md: 16 },borderTop:1,borderColor:"rgb(190, 190, 190)"}}>
          <Box sx={{display:"flex",flexWrap:"wrap",gap:{xs:0,md:9}}}>
           <Box sx={{ width: { xs: "50%", sm: "50%", md: "20%" }, mt: 4, mb: 4}}> 
            <Typography variant="h6" sx={{mb:1}}>StayCation</Typography>
            <Typography variant="p" color="gray">
              We kaboom your beauty <br/>holiday
                instantly and memorable.
            </Typography>
           </Box>
           <Box  sx={{ width: { xs: "50%", sm: "50%", md: "20%" }, mt: 4, mb: 4 }}>
            <Typography variant="h6" sx={{mb:2}}>For Beginners</Typography>
            <Typography variant="p" color="gray" sx={{display:"block"}}>New Account</Typography>
            <Typography variant="p" color="gray"  sx={{display:"block",mt:1,mb:1}}>Start Booking a Room</Typography>
            <Typography variant="p" color="gray" sx={{display:"block"}} onClick={()=> navigate("/detailspage")}>Use Payments</Typography>

           </Box>
           <Box  sx={{ width: { xs: "50%", sm: "50%", md: "20%" }, mt: 4, mb: 4 }}>
            <Typography variant="h6" sx={{mb:2}}>Explore Us</Typography>
            <Typography variant="p" color="gray" sx={{display:"block"}}>Our Careers</Typography>
            <Typography variant="p" color="gray" sx={{display:"block",mt:1,mb:1}}>Privacy</Typography>
            <Typography variant="p" color="gray" sx={{display:"block"}}>Terms & Conditions</Typography>


           </Box>
           <Box  sx={{ width: { xs: "50%%", sm: "50%", md: "20%" }, mt: 4, mb: 4 }}>
            <Typography variant="h6" sx={{mb:2}}>Connect Us</Typography>
            <Typography variant="p" color="gray" sx={{display:"block"}}>support@staycation.id</Typography>
            <Typography variant="p" color="gray" sx={{display:"block",mt:1,mb:1}}>021 - 2208 - 1996</Typography>
            <Typography variant="p" color="gray" sx={{display:"block"}}>Staycation, Kemang, Jakarta</Typography>
           </Box>
       
        </Box>
        <Box sx={{ textAlign: "center", mt: 3, mb: 5 }}>
          <Typography variant="p" color="gray">
             Copyright 2019 • All rights reserved • Staycation
          </Typography>
        </Box>
      </Box>

        


        </>
    )
}

export default LandingPage;