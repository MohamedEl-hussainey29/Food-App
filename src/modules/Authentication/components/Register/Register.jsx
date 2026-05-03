import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { AuthAPI } from "../../../../api/index";


export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();
  let {register, formState:{errors}, handleSubmit , getValues} = useForm();

  const onSubmit = async(data)=>{
    try {
      const response = await AuthAPI.Register(data);
      toast.success(response?.data?.message);
      navigate('/verify-account')
    } catch (error) {
        const response = error.response.data;

        // Case 1: Validation errors (400)
        if (response.additionalInfo?.errors) {
          Object.values(response.additionalInfo.errors).forEach((fieldErrors) => {
            fieldErrors.forEach((msg) => {
              toast.error(msg);
            });
          });
        } 
        // Case 2: Conflict error (409)
        else {
          toast.error(response.message);
        }
      }
  }

  return (
    <>
      <div className="auth-title">
        <h3>Register</h3>
        <span className="text-muted">Welcome! Please enter your details</span>
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-6 mt-4">
              <div className="input-group">
                <span className="input-group-text border-0">
                  <i className="fa-solid fa-mobile-screen"></i>
                </span>
                <input 
                  type="text" 
                  placeholder="Username" 
                  className="form-control"
                  aria-describedby="userNameelpBlock"
                  style={{backgroundColor:'#F7F7F7',border:0}}
                  {...register('userName', {
                    required:'Username is required!'
                  })}
                />
              </div>

              {errors.userName && (
                <span className="text-danger">{errors.userName.message}</span>
              )}
            </div>
            <div className="mt-4 col-md-6">
              <div className="input-group">
                <span className="input-group-text border-0">
                  <i className="fa-solid fa-mobile-screen"></i>
                </span>
                <input 
                  type="email" 
                  placeholder="Enter you E-mail" 
                  className="form-control"  
                  aria-describedby="emailelpBlock"
                  style={{backgroundColor:'#F7F7F7',border:0}}
                  {...register('email', {
                    required:'Email is required!',
                    pattern:{
                      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                      message:'Email is not valid!'
                    }
                  })}
                />
              </div>
              {errors.email && <span className="text-danger">{errors.email.message}</span>}
            </div>
            <div className="mt-4 col-md-6">
              <div className="input-group">
                <span className="input-group-text border-0">
                  <i className="fa-solid fa-lock"></i>
                </span>
                <input 
                  type="text" 
                  placeholder="Country" 
                  className="form-control"  
                  aria-describedby="countryelpBlock"
                  style={{backgroundColor:'#F7F7F7',border:0}}
                  {...register('country', {
                    required:'Country is required!'
                  })}
                />
              </div>
              {errors.country && <span className="text-danger">{errors.country.message}</span>}
            </div>
            <div className="mt-4 col-md-6">
              <div className="input-group">
                <span className="input-group-text border-0">
                  <i className="fa-solid fa-mobile-screen"></i>
                </span>
                <input 
                  type="text" 
                  placeholder="Phone Number" 
                  className="form-control"  
                  aria-describedby="phoneNumberelpBlock"
                  style={{backgroundColor:'#F7F7F7',border:0}}
                  {...register('phoneNumber', {
                    required:'Phone Number is required!'
                  })}
                />
              </div>
              {errors.phoneNumber && <span className="text-danger">{errors.phoneNumber.message}</span>}
            </div>
            <div className="mt-4 col-md-6">
              <div className="input-group">
                <span className="input-group-text border-0">
                  <i className="fa-solid fa-lock"></i>
                </span>
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="Password" 
                  className="form-control"  
                  aria-describedby="passwordelpBlock"
                  style={{backgroundColor:'#F7F7F7',border:0}}
                  {...register('password',{
                    required:'Password is required!',
                    minLength:{
                      value:8,
                      message:'Password should be at least 8 characters!'
                    }
                  })}
                />
                <span 
                  className="input-group-text border-0 pass-toggle"
                  style={{ backgroundColor:'#F7F7F7', cursor:'pointer' }}
                  onClick={() => setShowPassword(prev => !prev)}
                >
                  <i className={`fa-solid ${showPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
                </span>
              </div>
              {errors.password && <span className="text-danger">{errors.password.message}</span>}
            </div>
            <div className="mt-4 col-md-6">
              <div className="input-group">
                <span className="input-group-text border-0">
                  <i className="fa-solid fa-lock"></i>
                </span>
                <input 
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm-Password" 
                  className="form-control"  
                  aria-describedby="passwordelpBlock"
                  style={{backgroundColor:'#F7F7F7',border:0}}
                  {...register('confirmPassword',{
                    required:'Confirm Password is required!',
                    validate:(value)=>{
                      value === getValues('password') || "Passwords do not match"
                    }
                  })}
                />
                <span 
                  className="input-group-text border-0 pass-toggle"
                  style={{ backgroundColor:'#F7F7F7', cursor:'pointer' }}
                  onClick={() => setShowConfirmPassword(prev => !prev)}
                >
                  <i className={`fa-solid ${showConfirmPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
                </span>
              </div>
              {errors.confirmPassword && <span className="text-danger">{errors.confirmPassword.message}</span>}
            </div>
        <div className="links d-flex justify-content-end my-1">
          <Link to='/' className="text-decoration-none" style={{color:'#4AA35A'}}>Login Now?</Link>
        </div>
          </div>
        </div>
        <button className="btn w-100 my-4 text-white py-2" style={{backgroundColor:'#4AA35A',fontWeight:700}}>
          Register
        </button>
      </form>
    </>
  )
}

