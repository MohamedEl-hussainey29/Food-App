import { Outlet } from "react-router-dom";
import logo from '../../../../assets/images/logo.png'

export default function AuthLayout() {
  return (
    <>
      <div className="auth-container">
        <div className="container-fluid bg-overlay">
          <div className="row vh-100 justify-content-center align-items-center">
            <div className="col-lg-5 col-md-6 bg-white rounded rounded-3 px-5 py-3">
              <div className="logo-container text-center my-2">
                <img src={logo} alt="logo" className="w-75" />
              </div>
              <Outlet/>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
