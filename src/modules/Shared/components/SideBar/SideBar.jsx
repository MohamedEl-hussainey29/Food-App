import { Menu, MenuItem, Sidebar } from "react-pro-sidebar";
import { NavLink, useNavigate } from "react-router-dom"
import logo from "../../../../assets/images/3.svg"
import { useState } from "react";
import ChangePass from "../../../Authentication/components/ChangePass/ChangePass";

export default function SideBar({setLoginData}) {
  const navigate = useNavigate();
  const [isCollapsed , setIsCollapsed] = useState(false);

  const toggleCollapsed = ()=>{
    setIsCollapsed(!isCollapsed);
  }

  const [changePasswordShow, setChangePasswordShow] = useState(false);
  const handleClose = () => setChangePasswordShow(false);
  const handleShow = () => setChangePasswordShow(true);

  const logout = ()=>{
    /*
      1-remove token from local storage
      2-set loginData to null
      3-navigate to login page
    */
   localStorage.removeItem('token')
   setLoginData(null)
   navigate('/login')
  }
  return (
    <>
      <div className="sidebar-container">
        <Sidebar collapsed={isCollapsed} >
          <div className="text-start my-4" onClick={toggleCollapsed}>
            <img src={logo} alt="logo" className="img-fluid" />
          </div>
          <Menu>
            <MenuItem icon={<i className="fa-regular fa-house" />} component={<NavLink to="/dashboard" end/>}> Home </MenuItem>
            <MenuItem icon={<i className="fa-solid fa-user-group" />} component={<NavLink to="/dashboard/users"/>}> Users </MenuItem>
            <MenuItem icon={<i className="fa-solid fa-table-list" />} component={<NavLink to="/dashboard/recipes"/>}> Recipes </MenuItem>
            <MenuItem icon={<i className="fa-regular fa-calendar-days" />} component={<NavLink to="/dashboard/categories"/>}> Categories </MenuItem>
            <MenuItem icon={<i className="fa-solid fa-unlock" />} onClick={handleShow}> Change Password </MenuItem>
            <MenuItem icon={<i className="fa-solid fa-right-from-bracket" />} onClick={logout}> Logout </MenuItem>
          </Menu>
        </Sidebar>
      </div>
      <ChangePass show={changePasswordShow} handleClose={handleClose}/>
    </>
  )
}
