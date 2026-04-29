import { Outlet } from "react-router-dom";
import Header from "../Header/Header";
import NavBar from "../NavBar/NavBar";
import SideBar from "../SideBar/SideBar";

export default function MasterLayout({loginData,setLoginData}) {
  return (
    <>
      <div className="d-flex">
        <div>
          <SideBar setLoginData={setLoginData}/>
        </div>
        <div className="w-100 m-3">
          <NavBar loginData={loginData}/>
          <Outlet/>
        </div>
      </div>
    </>
  )
}
