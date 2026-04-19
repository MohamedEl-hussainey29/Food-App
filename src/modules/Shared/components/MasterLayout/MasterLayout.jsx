import { Outlet } from "react-router-dom";
import Header from "../Header/Header";
import NavBar from "../NavBar/NavBar";
import SideBar from "../SideBar/SideBar";

export default function MasterLayout() {
  return (
    <>
      <div className="d-flex">
        <SideBar/>
        <div className="w-100">
          <NavBar/>
          <Header/>
          <Outlet/>
        </div>
      </div>
    </>
  )
}
