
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




function App() {
  const routes = createBrowserRouter([
    {
      path:'',
      element:<Authlayout/>,
      errorElement:<Notfound/>,
      children:[
        {index:true,element:<Login/>},
        {path:'login',element:<Login/>},
        {path:'register',element:<Register/>},
        {path:'resetpass',element:<Resetpass/>},
        {path:'forgetpass',element:<Forgetpass/>},
        
      ]
    },

      {
      path: "dashboard",
      element: (
         <ProtectedRoute>
          <MasterLayout />
         </ProtectedRoute>
      ) ,
      errorElement: <Notfound />,
      children: [
        { index: true, element: <Dashboard /> },

       
      ],
    },

  ])

  return (

    <>
   
          <RouterProvider router={routes}></RouterProvider>
          <ToastContainer />
      
    </>
  )
}

export default App;
