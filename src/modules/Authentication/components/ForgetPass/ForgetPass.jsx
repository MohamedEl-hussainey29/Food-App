import axios from "axios";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function ForgetPass() {
  const navigate = useNavigate();
  let {register, formState:{errors}, handleSubmit} = useForm();

  const onSubmit = async(data)=>{
    try {
      const response = await axios.post('https://upskilling-egypt.com:3006/api/v1/Users/Reset/Request', data);
      toast.success(response.data.message);
      navigate('/reset-pass')
    } catch (error) {
      toast.error(error.response.data.message)
    }
  }

  return (
   <>
      <div className="auth-title">
        <h3>Forgot Your Password?</h3>
        <span className="text-muted">No worries! Please enter your email and we will send a password reset link</span>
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
        <button className="btn w-100 my-5 text-white py-2" style={{backgroundColor:'#4AA35A',fontWeight:700}}>
          Submit
        </button>
      </form>
    </>
  )
}
