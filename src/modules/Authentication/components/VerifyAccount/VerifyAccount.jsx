import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { AuthAPI } from "../../../../api/index";


export default function VerifyAccount() {
  const navigate = useNavigate();
  let {register, formState:{errors}, handleSubmit} = useForm();

  const onSubmit = async(data)=>{
    try {
      const response = await AuthAPI.VerifyAccount(data);
      console.log(response)
      toast.success(response?.data?.message);
      navigate('/')
    } catch (error) {
      toast.error(error.response.data.message)
    }
  }

  return (
    <>
      <div className="auth-title">
        <h3>verify Account</h3>
        <span className="text-muted">Please Enter Your Otp  or Check Your Inbox</span>
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="input-group mt-4">
          <span className="input-group-text border-0">
            <i className="fa-solid fa-mobile-screen"></i>
          </span>
          <input 
            type="email" 
            placeholder="Email" 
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
            {...register('code',{
              required:'OTP is required!'
            })}
          />
        </div>
        {errors.code && <span className="text-danger">{errors.code.message}</span>}
        <button className="btn w-100 my-4 text-white py-2" style={{backgroundColor:'#4AA35A',fontWeight:700}}>
          Send
        </button>
      </form>
    </>
  )
}

