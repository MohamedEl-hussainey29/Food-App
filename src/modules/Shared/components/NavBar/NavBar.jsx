import avatar from "../../../../assets/images/avatar.png"
export default function NavBar({loginData}) {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-light rounded-4">
        <div className="container-fluid">
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center">
              <li className="nav-item d-flex">
                
                <a className="nav-link active" aria-current="page" href="#">
                  <img src={avatar} alt="avatar" className="avatar-img mx-1" />
                  {loginData?.userName}
                </a>
              </li>
              <li className="nav-item dropdown mx-2">
                <a className="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                </a>
                <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="navbarDropdown">
                  <li><a className="dropdown-item" href="#">Action</a></li>
                  <li><a className="dropdown-item" href="#">Another action</a></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li><a className="dropdown-item" href="#">Something else here</a></li>
                </ul>
              </li>
              <li>
                <div className="me-2">
                  <i className="fa-solid fa-bell" />
                </div>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  )
}
