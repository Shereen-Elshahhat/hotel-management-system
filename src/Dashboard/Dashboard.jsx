import { useEffect, useState } from "react";
import { Box, Card, CardContent, Divider, Grid, Paper, Skeleton, Stack, Typography, useTheme } from "@mui/material";
import { CampaignTwoTone, HotelTwoTone, StyleTwoTone } from "@mui/icons-material";
import { PieChart, ChartsLegend, ChartsTooltip } from "@mui/x-charts";

import { User_URL } from "../constants/api";
import {axiosInstance} from "../constants/URL";



const placeholderData = {
  rooms: 13,
  facilities: 145,
  bookings: { pending: 37, completed: 7 },
  ads: 7,
  users: { user: 634, admin: 225 },
};

export default function Dashboard() {
  const [data, setData] = useState(placeholderData);
  const [loading, setLoading] = useState(true);
  const theme = useTheme();



 useEffect(() => {
  const fetchData = async () => {
    try {
      const response = await axiosInstance.get(User_URL.DASHBOARD.GET_SUMMARY);
      setData(response.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  fetchData();
}, []);


  // PieChart data
  const userSeries = [
    {
      data: [
        { id: "users", value: data.users.user, label: "Regular Users" },
        { id: "admins", value: data.users.admin, label: "Administrators" },
      ],
      innerRadius: 60,
      outerRadius: 90,
    },
  ];

  const metricsSeries = [
    {
      data: [
        { id: "rooms", value: data.rooms, label: "Rooms" },
        { id: "facilities", value: data.facilities, label: "Facilities" },
        { id: "ads", value: data.ads, label: "Active Ads" },
        { id: "pendingBookings", value: data.bookings.pending, label: "Pending Bookings" },
        { id: "completedBookings", value: data.bookings.completed, label: "Completed Bookings" },
      ],
    },
  ];

  const userColors = [theme.palette.primary.main, theme.palette.secondary.main];
  const metricsColors = [theme.palette.success.main, theme.palette.warning.main, theme.palette.info.main, "#FF6B6B", "#6BCB77"];

  return (
    <Box sx={{ ml:5, mx: "auto", borderRadius: 3, p: { xs: 2, md: 2 },   display: "flex",alignItems:"center"  ,       
      flexDirection: "column",  backgroundColor: theme.palette.background.default, maxWidth: "90vw" }}>
      {/* Header */}
     

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ width:"100%", height:"160px",display:"flex", justifyContent:"space-evenly"}}  >
        <Grid item xs={12} md={4} width="280px ">
          <StatCard title="Total Rooms" sx={{  fontSize:"large"}} value={data.rooms} color={theme.palette.primary.main} loading={loading} icon={<HotelTwoTone fontSize="large" />} />
        </Grid>
        <Grid item xs={12} md={4} width="280px">
          <StatCard title="Facilities" value={data.facilities} color={theme.palette.secondary.main} loading={loading} icon={<StyleTwoTone fontSize="large" />} />
        </Grid>
        <Grid item xs={12} md={4} width="280px">
          <StatCard title="Active Ads" value={data.ads} color={theme.palette.success.main} loading={loading} icon={<CampaignTwoTone fontSize="large" />} />
        </Grid>
      </Grid>

      {/* PieCharts side by side */}
      <Grid container spacing={2}>
        {/* Users PieChart */}
        <Grid item xs={12} lg={6} sx={{mt:2}}>
          <Paper elevation={0} sx={{ p: 2, borderRadius: 4}}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              User Distribution
            </Typography>
            <Divider sx={{ mb: 5, }} />
            {loading ? (
              <Skeleton variant="rectangular" width="100%"   />
            ) : (
              <Box sx={{ maxheight:" 400" }}>
                <PieChart series={userSeries} colors={userColors} sx={{height:"200px"}}>
                  <ChartsTooltip />
                  <ChartsLegend position="bottom" />
                </PieChart>
              </Box>
            )}
          </Paper>
        </Grid>

        {/* Metrics PieChart */}
        <Grid item xs={12} lg={6} sx={{mt:2}}>
          <Paper elevation={0} sx={{ p: 2, borderRadius: 4,  }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Other Metrics
            </Typography>
            <Divider sx={{ mb: 5 }} />
            {loading ? (
              <Skeleton variant="rectangular" width="100%" />
            ) : (
              <Box sx={{ height:" 400 "}}>
                <PieChart series={metricsSeries} colors={metricsColors} sx={{height:"200px"}} >
                  <ChartsTooltip />
                  <ChartsLegend position="bottom" />
                </PieChart>
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}

// Stat Card Component
const StatCard = ({ title, value, color, icon, loading }) => (
  <Card
    sx={{
      height: "100%",
      borderRadius: 3,
      boxShadow: "0px 4px 12px rgba(0,0,0,0.05)",
      transition: "transform 0.3s, box-shadow 0.3s",
      "&:hover": { transform: "translateY(-4px)", boxShadow: "0px 8px 24px rgba(0,0,0,0.1)" },
    }}
  >
    <CardContent>
      <Stack direction="row" alignItems="center" spacing={2}>
        <Box
          sx={{
            width: 56,
            height: 56,
            borderRadius: "50%",
            bgcolor: `${color}10`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color,
          }}
        >
          {loading ? <Skeleton variant="circular" sx={{ width: "100%", height: "100%" }} /> : icon}
        </Box>
        <Box>
          <Typography variant="subtitle2" color="text.secondary">
            {loading ? <Skeleton width={100} /> : title}
          </Typography>
          <Typography variant="h4" fontWeight="bold" color={color}>
            {loading ? <Skeleton width={100} /> : value}
          </Typography>
        </Box>
      </Stack>
    </CardContent>
  </Card>
);