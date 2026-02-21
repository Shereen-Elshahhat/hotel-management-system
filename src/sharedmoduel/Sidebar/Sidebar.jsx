import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import { NavLink, useNavigate } from "react-router-dom";

import HomeIcon from "@mui/icons-material/Home";
import PeopleIcon from "@mui/icons-material/People";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from '@mui/icons-material/Logout';
import ViewListIcon from '@mui/icons-material/ViewList';
import DescriptionIcon from '@mui/icons-material/Description';
import LockIcon from '@mui/icons-material/Lock';
import RoomPreferencesIcon from '@mui/icons-material/RoomPreferences';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import DateRangeIcon from '@mui/icons-material/DateRange';
import { useContext } from "react";
import { AuthContext } from "../../Store/Context/AuthContext";





const menuItems = [
  { text: "Dashboard", icon: <HomeIcon /> ,path:"/Dashboard" },
  { text: "Users", icon: <PeopleIcon /> ,path:"/dashboard/userlist"  },
  { text: "Rooms", icon: <RoomPreferencesIcon /> ,path:"/dashboard/rooms" },
  { text: "Ads", icon: <DateRangeIcon /> ,path:"/dashboard/ads" },
  { text: "Booking", icon: <FormatListBulletedIcon />,path:"/dashboard/booking"  },
  { text: "Facilities", icon: <DescriptionIcon /> ,path:"/dashboard/fasilites" },
  { text: "Change Password", icon: <LockIcon /> ,path:"/changepass" },
  { text: "Logout", icon: <LogoutIcon />, action: "logout"},
];

function Sidebar({ collapsed, drawerWidth }) {
    let navigate =useNavigate();
   let {loginData,logOutUser} =useContext(AuthContext);
  const handleLogout =()=>{
    logOutUser();
    navigate("/auth/login",{replace:true});
  }

    return(
        <>
          <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        transition: "width 0.3s",
        [`& .MuiDrawer-paper`]: {
          width: drawerWidth,
          transition: "width 0.3s",
          backgroundColor: "#1e3dd8",
          color: "#fff",
          borderRight: "none",
          pt:1,
          
          

        },
      }}
    >
      <List sx={{ mt: 2 }}>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.text}
            component={item.action === "logout"? "button" :NavLink}
           to={item.path}
           onClick={item.action ==="logout"? handleLogout : undefined}
            sx={{
              justifyContent: collapsed ? "center" : "flex-start",
              px: collapsed ? 2 : 3,
              fontSize: 12,
            }}
          >
            <ListItemIcon
              sx={{
                color: "#fff",
                minWidth: 48,
                mr: collapsed ? 0 : 1,
                display:"flex",
                alignItems:"center",
                justifyContent: "center",
                mb:1
                
              }}
            >
              {item.icon}
            </ListItemIcon>

            {!collapsed && (
              <ListItemText primary={item.text} sx={{fontSize:8}}/>
            )}
          </ListItemButton>
        ))}
      </List>
    </Drawer>
        </>

    )
}
export default Sidebar;