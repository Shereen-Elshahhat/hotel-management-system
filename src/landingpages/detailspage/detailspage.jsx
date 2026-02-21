import { Box, Button, Divider, Grid, Rating, TextField, Typography } from "@mui/material";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { baseURL } from "../../constants/api";
import { toast } from "react-toastify";
import img1 from '../../assets/bgimg.png';
import img2 from '../../assets/simg.png';
import img3 from '../../assets/ssimg.png';
import icon1 from '../../assets/icon1.png';
import icon2 from '../../assets/icon2.png';
import icon3 from '../../assets/icon3.png';
import icon4 from '../../assets/icon4.png';
import icon5 from '../../assets/icon5.png';
import icon6 from '../../assets/icon6.png';
import icon7 from '../../assets/icon7.png';
import icon8 from '../../assets/icon8.png';
import  FavoriteBorderIcon  from '@mui/icons-material/FavoriteBorder';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DateRangePicker } from "@mui/x-date-pickers-pro/DateRangePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import { useAuth } from "../../Store/Context/AuthContext";


function DetailsPage(){
    const [roomdetails,setRoomDetails] = useState([]);
    const [value, setValue] = React.useState([null, null]);
    const {loginData} = useAuth();
    console.log("login role", loginData?.role)
    const [rating,setRating] =useState(4.5);
    const [message,setMassage]=useState('');
    const [comment,setComment]=useState("");
    const navigate = useNavigate();

    

    const {id}=useParams();
    console.log("room id:", id);

    const getRoomDeatils =async()=>{
        try {
            let response =await axios.get(`${baseURL}/portal/rooms/${id}`)
            console.log(response.data.data.room)
            setRoomDetails(response.data.data.room)
        } catch (error) {
            toast.error(error.response?.data?.message || "Something went wrong");
             console.log(error.response?.data);
        }
    }
  ///////////////
   const addRoomReview = async () => {
    if (!id || !rating || !message.trim()) return;
    try {
      const res = await axios.post(`${baseURL}/portal/room-reviews`,
        { roomId : id , rating: rating , review: message  },
        {headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },}
      );
      console.log(res);
      toast.success("Review sent successfully");
      setMassage("");
    } catch (error) {
      console.error("Error adding Review:", error);
      toast.error("Failed to send Review");
      console.log(error.response?.data);
    }
  };
  ////////////////////
   const addRoomComment = async () => {
    if (!id || !comment.trim()) return;
    try {
      const res = await axios.post(`${baseURL}/portal/room-comments`,
        { roomId : id , comment : comment },
        {headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },}
      );
      console.log(res);
      toast.success("Comment sent successfully");
      setComment("");
    } catch (error) {
      console.error("Error adding comment:", error);
      toast.error("Failed to send comment");
    }
  };
  //////////create booking/////////
  const createBooking = async()=>{
     if (!value[0] || !value[1]) {
       toast.error("Please select date range");
        return;
      } 

      const startDate = value[0].format("YYYY-MM-DD");
      const endDate = value[1].format("YYYY-MM-DD");

     const days = value[1].diff(value[0], "day");
     const totalPrice = days * roomdetails.price; // عدلي حسب اسم السعر عندك

   
    try {
      const res = await axios.post(`${baseURL}/portal/booking`,
        { startDate: startDate, endDate: endDate, room : id , totalPrice: totalPrice},
        {headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },}
      );
      console.log(res.data);
      toast.success("booking created successfully");
      navigate(`/paymentpage/${res.data.data.booking._id}`);
    } catch (error) {
      console.error("Error adding comment:", error);
      
    }
    
  }

  ////////////////////////
       useEffect(()=>{
          if(id)
            getRoomDeatils();
        },[id])
    
    return(
        <>
        <Box sx={{mx:{md:16,xs:2}}}>
                <Box sx={{display:"flex",justifyContent:"center",alignItems:"center",mt:3}}><Typography variant="h4">{roomdetails.roomNumber}</Typography></Box>
                <Box sx={{mt:2,mb:1}}>
                     <Typography>ALL Rooms </Typography>
                </Box>
                <Box sx={{display:"flex",gap:2,mb:5}}>
                    <Box sx={{width:"54%",height:"455px",borderRadius:5,backgroundImage:`url(${img1})`,backgroundSize: "cover",}}></Box>
                    <Box sx={{width:"45%",}}>
                        <Box sx={{width:"100%",height:"220px",mb:2,borderRadius:5,backgroundImage:`url(${img2})`,backgroundSize: "cover",}}></Box>
                        <Box sx={{width:"100%",height:"220px",borderRadius:5,backgroundImage:`url(${img3})`,backgroundSize: "cover",}}></Box>
                    </Box>
                </Box>

                {/* //////next section/////// */}
               <Box sx={{display:"flex",width:"100%",height:"580px",mt:5}}>
                        <Box sx={{width:"50%"}}>
                            <Typography sx={{pt:3,color:"gray",maxHeight: { xs: 280, md: "auto" },overflowY: { xs: "auto", md: "visible" ,fontSize: { xs: "0.8rem", sm: "0.9rem", md: "1rem" }}}}>
                                Minimal techno is a minimalist subgenre of techno music. It is<br/> characterized by a stripped-down aesthetic that exploits the use of repetition and understated development. Minimal techno is thought to have been originally developed in the early 1990s by Detroit-based producers Robert Hood and Daniel Bell.<br/>
                                Such trends saw the demise of the soul-infused techno that typified the original Detroit sound. Robert Hood has noted that he and Daniel Bell both realized something was missing from techno in the post-rave era.<br/>
                                Design is a plan or specification for the construction of an object or system or for the implementation of an activity or process, or the result of that plan or specification in the form of a prototype, product or process. The national agency for design: enabling Singapore to use design for economic growth and to make lives better.
                            </Typography>
                            <Box sx={{display:'flex',width:"100%",gap:3,mt:{md:10,xs:5}}}>
                                 <Box sx={{width:"17%"}}>
                                    <Box sx={{width:"45%",height:"40px",mb:1,backgroundImage:`url(${icon1})`,backgroundSize: "cover"}}></Box> 
                                     <Typography variant="span">5</Typography>
                                     <Typography variant="span" color="gray"> bedroom</Typography>
                                 </Box>
                                  <Box sx={{width:"17%"}}>
                                    <Box sx={{width:"50%",height:"40px",mb:1,backgroundImage:`url(${icon2})`,backgroundSize: "cover"}}></Box> 
                                     <Typography variant="span">1</Typography>
                                     <Typography variant="span" color="gray"> living room</Typography>
                                 </Box>
                                  <Box sx={{width:"17%"}}>
                                    <Box sx={{width:"54%",height:"40px",mb:1,backgroundImage:`url(${icon3})`,backgroundSize: "cover"}}></Box> 
                                     <Typography variant="span">3</Typography>
                                     <Typography variant="span" color="gray"> bathroom</Typography>
                                 </Box>
                                  <Box sx={{width:"17%"}}>
                                    <Box sx={{width:"55%",height:"40px",mb:1,backgroundImage:`url(${icon4})`,backgroundSize: "cover"}}></Box> 
                                     <Typography variant="span">1</Typography>
                                     <Typography variant="span" color="gray"> dining room</Typography>
                                 </Box>
                            </Box>
                            <Box sx={{display:'flex',width:"100%",gap:3,mt:3}}>
                                 <Box sx={{width:"17%"}}>
                                    <Box sx={{width:{md:"40%",xs:"90%"},height:"35px",mb:1,backgroundImage:`url(${icon5})`,backgroundSize: "cover"}}></Box> 
                                     <Typography variant="span">10</Typography>
                                     <Typography variant="span" color="gray"> mbp/s</Typography>
                                 </Box>
                                  <Box sx={{width:"17%"}}>
                                    <Box sx={{width:{md:"35%",xs:"90%"},height:"35px",mb:1,backgroundImage:`url(${icon6})`,backgroundSize: "cover"}}></Box> 
                                     <Typography variant="span">7</Typography>
                                     <Typography variant="span" color="gray"> unit ready</Typography>
                                 </Box>
                                  <Box sx={{width:"17%"}}>
                                    <Box sx={{width:{md:"39%",xs:"90%"},height:"38px",mb:1,backgroundImage:`url(${icon7})`,backgroundSize: "cover"}}></Box> 
                                     <Typography variant="span">2</Typography>
                                     <Typography variant="span" color="gray"> refigrator</Typography>
                                 </Box>
                                  <Box sx={{width:"17%"}}>
                                    <Box sx={{width:{md:"42%",xs:"90%"},height:"40px",mb:1,backgroundImage:`url(${icon8})`,backgroundSize: "cover"}}></Box> 
                                     <Typography variant="span">4</Typography>
                                     <Typography variant="span" color="gray"> television</Typography>
                                 </Box>
                            </Box>
                        </Box>
                        <Box sx={{width:{md:"38%",mx:"38%"},px:{md:7,xs:2},pt:4,border:1,borderColor:"rgb(225, 225, 225)",mx:{md:9,xs:3},mt:1}}>
                          <Box>
                            <Typography sx={{mt:4,mb:1}}>Start Booking</Typography>
                            <Typography variant="span" sx={{fontSize:25,color:"green"}}>$ {roomdetails.price}</Typography>
                            <Typography variant="span" sx={{fontWeight:12,fontSize:35,color:"rgb(191, 191, 191)"}}> per night</Typography>
                            <Typography  sx={{color:"red",mt:0}}>Discount {roomdetails.discount}% off</Typography>
                          </Box>
                          <Box>
                                <Box sx={{mb:2,mt:18}}><Typography >pack a date</Typography></Box>
                                     <LocalizationProvider dateAdapter={AdapterDayjs}>
                                         <DateRangePicker
                                            value={value}
                                             sx={{width:"100%"}}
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
                                        <Box mt={1}>
                                            <Typography variant="span" color="gray">we will pay</Typography>
                                            <Typography variant="span"> ${roomdetails.price} USD</Typography>
                                            <Typography variant="span" color="gray"> per </Typography>
                                            <Typography variant="span">  {roomdetails.capacity} person</Typography>
                                        </Box>
                                        <Button onClick={createBooking} sx={{width:"60%",background:"blue",mt:3,mx:8,color:"white"}}>Continue Book </Button>      
                                </Box>
                          
                          <Box>

                          </Box>
                        </Box>
                        
                    </Box>
                  {/* ////////////review saction////////// */}
                {loginData?.role && (
                  <Box sx={{display:"flex",mt:4}}>
                    <Box sx={{width:"50%",height:"300px",borderRight:1,borderColor:"#ddd"}}>
                        <Box>
                            <Typography>Rate</Typography>
                            <Rating name="rating" value={rating} precision={0.5} onChange={(_, value) => setRating(value)} sx={{ color: "#f4c150" }} />
                        </Box>
                        <Box>
                            <Typography mt={3} mb={1}>Message</Typography>
                           <TextField fullWidth multiline minRows={4} variant="outlined" 
                           value={message} onChange={(e) => setMassage(e.target.value)}
                            sx={{ "& fieldset": { borderColor: "#ddd" }, borderRadius: "10px" ,width:"95%"}} />

                          <Button  onClick={addRoomReview} size="large" variant="contained" sx={{ borderRadius: 1, textTransform: "none", px: 6, py: 1, mt: 2, bgcolor: "#1a73e8", boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)" }}>
                              Rate
                           </Button>
                        </Box>
                    </Box>
                    <Box sx={{width:"50%",height:"300px",mt:9.5,ml:3.5 }}>
                         <Typography  >Add Your Comment</Typography>
                         <TextField fullWidth multiline minRows={4} variant="outlined" 
                         value={comment} onChange={(e) => setComment(e.target.value)} 
                         sx={{ mt: 1, "& fieldset": { borderColor: "#ddd" }, borderRadius: "10px"}} />

                      <Button onClick={addRoomComment} size="large" variant="contained" sx={{ borderRadius: 1, textTransform: "none", px: 6, py: 1, mt: 2, bgcolor: "#1a73e8", boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)" }}>
                        Send
                      </Button>
                    </Box>
                  </Box> 
             )}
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
export default DetailsPage;