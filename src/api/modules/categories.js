import axiosClient from "../axiosClient"


export const GetCategories = ()=>{
   return axiosClient.get('/Category');
}

// export const CreateCategory = (data)=>{
   
// }

// export const GetCategoryById = (id)=>{
   
// }

// export const UpdateCatgeory = (data)=>{
   
// }

export const DeleteCategory = (id)=>{
   return axiosClient.delete(`/Category/${id}`)
}