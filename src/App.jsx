
import './App.css'
import Authlayout from './layouts/Authlayout/Authlayout';
import Login from './AuthenticationModuel/components/login/login';
import Register from './AuthenticationModuel/components/register/register';
import Resetpass from './AuthenticationModuel/components/resetpass/resetpass';
import Forgetpass from './AuthenticationModuel/components/forgetpass/forgetpass';
import Notfound from './sharedmoduel/Notfound/Notfound';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import MasterLayout from './MasterLayout/MasterLayout';
import Dashboard from './Dashboard/Dashboard';
import ProtectedRoute from './sharedmoduel/ProtectedRouting/ProtectedRouting';
import Rooms from './RoomModule/Rooms/Rooms';
import RoomData from './RoomModule/Room-data/Room-data';
import Ads from './Adsmodule/Ads/Ads';
import Fasilites from './fasilitesmodule/fasilites/fasilites';
import UserList from './usermodule/userlist/userlist';
import Booking from './bookingmodule/booking/booking';
import ChangePass from './AuthenticationModuel/components/changepass/changepass';
import AuthProvider from './Store/Context/AuthContext';
import Landinglayout from './landinglayout/landinglayout';
import LandingPage from './landingpage/landingpage';
import ExplorePage from './landingpages/explore/explorepage';
import FavPage from './landingpages/favoritespage/favoritespage';
import DetailsPage from './landingpages/detailspage/detailspage';
import AdminProtectedRoute from './sharedmoduel/AdminProtectedRoute/AdminProtectedRoute';
import UserProtectedRoute from './sharedmoduel/UserProtectedRoute/UserProtectedRoute';
import PaymentPage from './payment/paymentpage';
import CheckoutForm from './components/payment/checkout';
import PaymentSuccess from './payment/paymentsuccess';
// import { loadStripe } from '@stripe/stripe-js';


// const stripePromise = loadStripe("pk_test_51OTjURBQWp069pqTmqhKZHNNd3kMf9TTynJtLJQIJDOSYcGM7xz3DabzCzE7bTxvuYMY0IX96OHBjsysHEKIrwCK006Mu7mKw8");



function App() {
  const routes = createBrowserRouter([
    {
      path:'',
      element:
        <UserProtectedRoute>
           <Landinglayout/>
        </UserProtectedRoute>
      ,errorElement:<Notfound/>,
      children:[
        {index:true,element:<LandingPage/>},
        {path:"landingpage",element:<LandingPage/>},
        {path:"explorepage",element:<ExplorePage/>},
        {path:"favoritespage",element:<FavPage/>},
        {path:"detailspage/:id",element:<DetailsPage/>},
        {path:"paymentpage/:id",element:<PaymentPage/>},
        {path:"paymentsuccess/:id",element:<PaymentSuccess/>},
        {path:"checkout",element:<CheckoutForm/>},
      ]
    },
    {
      path:'auth',
      element:<Authlayout/>,
      errorElement:<Notfound/>,
      children:[
        // {index:true,element:<Login/>},
        {path:'login',element:<Login/>},
        {path:'register',element:<Register/>},
        {path:'resetpass',element:<Resetpass/>},
        {path:'forgetpass',element:<Forgetpass/>},
        {path:'changepass',element:<ChangePass/>},
        
      ]
    },

      {
      path: "dashboard",
      element: 
        <AdminProtectedRoute>
          <MasterLayout />
        </AdminProtectedRoute>
       ,
      errorElement: <Notfound />,
      children: [
        { index: true, element: <Dashboard /> },
        { path:'dashboard',element:<Dashboard />},
        { path:'rooms',element:<Rooms/>},
        { path:'userlist',element:<UserList/>},
        { path:'room-data',element:<RoomData/>},
        { path:'room-data/:id',element:<RoomData/>},
        { path:'ads',element:<Ads/>},
        { path:'fasilites',element:<Fasilites/>},
        { path:'booking',element:<Booking/>}

       
      ],
    },

  ])

  return (

    <>
      <AuthProvider >  
          <RouterProvider router={routes}></RouterProvider>
          <ToastContainer />
      </AuthProvider>
    </>
  )
}

export default App;
