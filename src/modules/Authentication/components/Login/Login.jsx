import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { AuthAPI } from "../../../../api/index";


export default function Login({saveLoginData}) {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  let {register, formState:{errors}, handleSubmit} = useForm();

  const onSubmit = async(data)=>{
    try {
      const response = await AuthAPI.Login(data);
      console.log(response)
      localStorage.setItem('token',response.data.token);
      saveLoginData();
      toast.success("Logged in!");
      navigate('/dashboard')
    } catch (error) {
      toast.error(error.response.data.message)
    }
  }

  return (
    <>
      <div className="auth-title">
        <h3>Log In</h3>
        <span className="text-muted">Welcome Back! Please enter your details</span>
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="input-group mt-4">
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
        <div className="input-group mt-4">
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
        <div className="links d-flex justify-content-between my-1">
          <Link to='/register' className="text-decoration-none" style={{color:'#3A3A3D'}}>Register Now?</Link>
          <Link to='/forget-pass' className="text-decoration-none" style={{color:'#4AA35A'}}>Forgot Password??</Link>
        </div>
        <button className="btn w-100 my-4 text-white py-2" style={{backgroundColor:'#4AA35A',fontWeight:700}}>
          Login
        </button>
      </form>
    </>
  )
}

