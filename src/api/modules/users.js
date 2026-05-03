import axiosClient from "../axiosClient";

export const GetUsers = ()=>{
   return axiosClient.get('/users');
}

export const DeleteUser = (id)=>{
   return axiosClient.delete(`/users/${id}`)
}