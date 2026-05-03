import axiosClient from "../axiosClient"


export const Login = (data)=>{
   return axiosClient.post('/Users/Login', data);
}

export const Register = (data)=>{
   return axiosClient.post('/Users/Register', data);
}

export const VerifyAccount = (data)=>{
   return axiosClient.put('/Users/verify', data);
}

export const ForgetPassword = (data)=>{
   return axiosClient.post('/Users/Reset/Request', data);
}

export const ResetPassword = (data)=>{
   return axiosClient.post('/Users/Reset', data);
}

export const ChangePassword = (data)=>{
   return axiosClient.put('/Users/ChangePassword', data);
}