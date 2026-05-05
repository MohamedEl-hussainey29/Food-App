import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import MasterLayout from './modules/Shared/components/MasterLayout/MasterLayout'
import AuthLayout from './modules/Shared/components/AuthLayout/AuthLayout'
import NotFound from './modules/Shared/components/NotFound/NotFound'
import Login from './modules/Authentication/components/Login/Login'
import Register from './modules/Authentication/components/Register/Register'
import ForgetPass from './modules/Authentication/components/ForgetPass/ForgetPass'
import ResetPass from './modules/Authentication/components/ResetPass/ResetPass'
import VerifyAccount from './modules/Authentication/components/VerifyAccount/VerifyAccount'
import Dashboard from './modules/Dashboard/components/Dashboard/Dashboard'
import RecipesList from './modules/Recipes/components/RecipesList/RecipesList'
import RecipeData from './modules/Recipes/components/RecipeData/RecipeData'
import CategoriesList from './modules/Categories/components/CategoriesList/CategoriesList'
import UsersList from './modules/Users/components/UsersList/UsersList'
import FavList from './modules/Favourites/components/FavList/FavList'
import { ToastContainer } from 'react-toastify'
import { useState } from 'react'
import { jwtDecode } from 'jwt-decode'
import ProtectedRoutes from './modules/Shared/components/ProtectedRoutes/ProtectedRoutes'

function App() {
  //move them improve
  //lifting the state up

const [loginData, setLoginData] = useState(() => {
  const token = localStorage.getItem("token");

    if (!token) return null;

    try {
      return jwtDecode(token);
    } catch {
      localStorage.removeItem("token");
      return null;
    }
  });

  const saveLoginData = ()=>{
    let encodedToken = localStorage.getItem('token')
    let decodedToken = jwtDecode(encodedToken)
    setLoginData(decodedToken)
  }


  const routes = createBrowserRouter([
    {
      path:'',
      element:<AuthLayout/>,
      errorElement:<NotFound/>,
      children:[
        {index:true , element:<Login saveLoginData={saveLoginData}/>},
        {path:'login' , element:<Login saveLoginData={saveLoginData}/>},
        {path:'register' , element:<Register/>},
        {path:'forget-pass' , element:<ForgetPass/>},
        {path:'reset-pass' , element:<ResetPass/>},
        {path:'verify-account' , element:<VerifyAccount/>},
      ]
    },
    {
      path:'dashboard',
      element:<ProtectedRoutes loginData={loginData}><MasterLayout loginData={loginData} setLoginData={setLoginData}/></ProtectedRoutes>,
      errorElement:<NotFound/>,
      children:[
        {index:true , element:<Dashboard loginData={loginData}/>},
        {path:'recipes' , element:<RecipesList/>},
        {path:'recipe-data' , element:<RecipeData/>},
        {path:'recipe-data/:id' , element:<RecipeData/>},
        {path:'categories' , element:<CategoriesList/>},
        {path:'users' , element:<UsersList/>},
        {path:'favourites' , element:<FavList/>},
      ]
    }
  ])
  return (
    <>
      <ToastContainer/>
      <RouterProvider router={routes}></RouterProvider>
    </>
  )
}

export default App
