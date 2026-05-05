import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function FillRecipe({ page }) {
  const navigate = useNavigate();

  return (
    <div className="container-fluid px-0">
      <div className="py-4 mt-3 rounded-4 " style={{ backgroundColor: '#F0FFEF'}}>
        <div className="row justify-content-between align-items-center g-4 mx-0">
          <div className="col-12 col-md-8">
            <div className="px-3 px-lg-5">
              <h2 className="text-capitalize" style={{ fontSize: '24px',fontWeight:500 }}>
                fill the <span style={{ color: '#009247' }}>recipes</span> !
              </h2>
              <p className="py-2" style={{ lineHeight: "24px", color: '#1F263E' }}>
                You can now fill the meals easily using the table and form <br />
                click here and fill it with the table!
              </p>
            </div>
          </div>

          <div className="col-12 col-md-3 text-center text-md-end px-3 px-lg-5">
            <button
              onClick={() => navigate(page === "dashboard" ? "/dashboard/recipe-data" : "/dashboard/recipes")}
              className="btn py-3 px-4 px-xl-5 fw-bold w-100 w-md-auto" 
              style={{ backgroundColor: '#009247', color: '#FFF' }}
            >
              {page === "dashboard" ? "Fill Recipes" : "All Recipes"}
              <i className="fa-solid fa-arrow-right ms-2" />
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}