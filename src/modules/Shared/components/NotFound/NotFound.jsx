import { useNavigate } from "react-router-dom"
import logo from "../../../../assets/images/logo.png"

export default function NotFound() {
  const navigate = useNavigate()
  return (
    <div className="container-fluid p-0">
      <div className="notFound-bg d-flex flex-column min-vh-100 px-3 px-md-5">
        <div className="pt-4">
          <img src={logo} alt="logo" className="img-fluid"/>
        </div>
        <div className="flex-grow-1 d-flex align-items-center">
          <div className="container p-0">
            <div className="row">
              <div className="col-12 col-md-7 col-lg-6 notFound-text">
                <h1 className="fw-bold display-4">Oops.... </h1>
                <h3 className="fw-normal mb-3" style={{ color: "#009247" }}>Page not found</h3>
                <p className="fs-5 mb-4" style={{ color: '#1F263E' }}>
                  This Page doesn’t exist or was removed! <br/>
                  We suggest you back to home.
                </p>
                <button
                  onClick={()=>navigate("/dashboard")}
                  className="btn py-3 px-5 fw-bold" 
                  style={{ backgroundColor: '#009247', color: '#FFF' }}>
                    <i className="fa-solid fa-arrow-left me-3" />
                    Back To Home
                </button>
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  )
}