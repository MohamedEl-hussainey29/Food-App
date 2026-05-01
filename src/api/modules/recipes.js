import axiosClient from "../axiosClient"


export const GetRecipes = ()=>{
   return axiosClient.get('/recipe');
}

export const DeleteRecipe = (id)=>{
   return axiosClient.delete(`/Recipe/${id}`)
}