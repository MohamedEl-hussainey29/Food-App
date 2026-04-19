import axios from "axios";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function ResetPass() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();
  let {register, formState:{errors}, handleSubmit , getValues} = useForm();

  const onSubmit = async(data)=>{
    try {
      const response = await axios.post('https://upskilling-egypt.com:3006/api/v1/Users/Reset', data);
      toast.success(response.data.message);
      navigate('/login')
    } catch (error) {
      const errors = error.response?.data?.additionalInfo?.errors;
      if (errors) {
        Object.values(errors).forEach((fieldErrors) => {
          fieldErrors.forEach((message) => {
            toast.error(message);
          });
        });
      } else {
        toast.error(error.response?.data?.message || "Something went wrong");
      }
    }
  }

  return (
     <>
      <div className="auth-title">
        <h3>Reset Password</h3>
        <span className="text-muted">Please Enter Your Otp or Check Your Inbox</span>
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="input-group mt-4">
          <span className="input-group-text border-0">
            <i class="fa-regular fa-envelope"></i>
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
            type="text" 
            placeholder="OTP" 
            className="form-control"  
            aria-describedby="otpelpBlock"
            style={{backgroundColor:'#F7F7F7',border:0}}
            {...register('seed',{
              required:'OTP is required!'
            })}
          />
        </div>
        {errors.seed && <span className="text-danger">{errors.seed.message}</span>}
        <div className="input-group mt-4">
          <span className="input-group-text border-0">
            <i className="fa-solid fa-lock"></i>
          </span>
          <input 
            type={showPassword ? "text" : "password"} 
            placeholder="New Password" 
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
        <div className="input-group mt-4">
          <span className="input-group-text border-0">
            <i className="fa-solid fa-lock"></i>
          </span>
          <input 
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm New Password" 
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
        <button className="btn w-100 my-4 text-white py-2" style={{backgroundColor:'#4AA35A',fontWeight:700}}>
          Reset Password
        </button>
      </form>
    </>
  )
}
