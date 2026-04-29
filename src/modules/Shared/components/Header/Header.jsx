export default function Header({title , description , imageUrl }) {
  return (
    <>
      <div className="container-fluid px-0 mt-3 rounded rounded-4 text-white header-bg">
        <div className="row align-items-center">
          <div className="col-md-8 d-flex align-items-center">
              <div className="px-5 w-75">
                <h2  className="text-capitalize" style={{fontSize:'32px' , fontWeight:400}}>
                  {title}
                </h2>
                <p className="py-2"style={{lineHeight:"24px",letterSpacing:'0.04em'}}>
                  {description}
                </p>
              </div>
            </div>
            <div className="col-md-4 text-end px-5">
              <img src={imageUrl} alt="headerImage" className="img-fluid" />
            </div>
        </div>
      </div>
      
    </>
  )
}
