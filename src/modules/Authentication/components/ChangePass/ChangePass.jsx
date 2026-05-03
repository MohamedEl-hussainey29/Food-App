import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import logo from '../../../../assets/images/logo.png'
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { AuthAPI } from '../../../../api';
import { toast } from 'react-toastify';


export default function ChangePass({show , handleClose}) {
    const [showOldPassword, setShowOldPassword] = useState(false);
      const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false);

  let {register, formState:{errors}, handleSubmit , getValues} = useForm();

  const onSubmit = async(data)=>{
      try {
        const response = await AuthAPI.ChangePassword(data)
        toast.success(response?.data?.message)
        handleClose();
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
      <Modal show={show} onHide={handleClose} size='lg'>
        <Modal.Body>
          <div className="container-fluid">
          <div className="row justify-content-center align-items-center">
            <div className="bg-white rounded rounded-3 px-5">
              <div className="logo-container text-center my-2">
                <img src={logo} alt="logo" className="w-75" />
              </div>
              <div className="auth-title">
        <h3>Change Your Password</h3>
        <span className="text-muted">Enter your details below</span>
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="input-group mt-4">
          <span className="input-group-text border-0">
            <i className="fa-solid fa-lock"></i>
          </span>
          <input 
            type={showOldPassword ? "text" : "password"} 
            placeholder="Old Password" 
            className="form-control"  
            aria-describedby="oldPasswordelpBlock"
            style={{backgroundColor:'#F7F7F7',border:0}}
            {...register('oldPassword',{
              required:'Old Password is required!',
              minLength:{
                value:8,
                message:'Old Password should be at least 8 characters!'
              }
            })}
          />
          <span 
            className="input-group-text border-0 pass-toggle"
            style={{ backgroundColor:'#F7F7F7', cursor:'pointer' }}
            onClick={() => setShowOldPassword(prev => !prev)}
          >
            <i className={`fa-solid ${showOldPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
          </span>
        </div>
        {errors.oldPassword && <span className="text-danger">{errors.oldPassword.message}</span>}
        <div className="input-group mt-4">
          <span className="input-group-text border-0">
            <i className="fa-solid fa-lock"></i>
          </span>
          <input 
            type={showNewPassword ? "text" : "password"} 
            placeholder="New Password" 
            className="form-control"  
            aria-describedby="newPasswordelpBlock"
            style={{backgroundColor:'#F7F7F7',border:0}}
            {...register('newPassword',{
              required:'New Password is required!',
              minLength:{
                value:8,
                message:'New Password should be at least 8 characters!'
              }
            })}
          />
          <span 
            className="input-group-text border-0 pass-toggle"
            style={{ backgroundColor:'#F7F7F7', cursor:'pointer' }}
            onClick={() => setShowNewPassword(prev => !prev)}
          >
            <i className={`fa-solid ${showNewPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
          </span>
        </div>
        {errors.newPassword && <span className="text-danger">{errors.newPassword.message}</span>}
        <div className="input-group mt-4">
          <span className="input-group-text border-0">
            <i className="fa-solid fa-lock"></i>
          </span>
          <input 
            type={showConfirmNewPassword ? "text" : "password"}
            placeholder="Confirm New Password" 
            className="form-control"  
            aria-describedby="confirmNewPasswordelpBlock"
            style={{backgroundColor:'#F7F7F7',border:0}}
            {...register('confirmNewPassword',{
              required:'Confirm New Password is required!',
              validate:(value)=>{
                value === getValues('newPassword') || "Passwords do not match"
              }
            })}
          />
          <span 
            className="input-group-text border-0 pass-toggle"
            style={{ backgroundColor:'#F7F7F7', cursor:'pointer' }}
            onClick={() => setShowConfirmNewPassword(prev => !prev)}
          >
            <i className={`fa-solid ${showConfirmNewPassword ? "fa-eye-slash" : "fa-eye"}`}></i>
          </span>
        </div>
        {errors.confirmNewPassword && <span className="text-danger">{errors.confirmNewPassword.message}</span>}
        <button className="btn w-100 my-4 text-white py-2" style={{backgroundColor:'#4AA35A',fontWeight:700}}>
          Change Password
        </button>
      </form>
            </div>
          </div>
        </div>
        </Modal.Body>
      </Modal>
    </>
  )
}
