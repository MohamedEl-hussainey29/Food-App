import axiosClient from "../axiosClient"


export const GetRecipes = ()=>{
   return axiosClient.get('/recipe');
}
export const GetRecipeById = (id)=>{
   return axiosClient.get(`/recipe/${id}`);
}
export const CreateRecipe = (data)=>{
   return axiosClient.post('/recipe',data);
}

export const UpdateRecipe = (id , data)=>{
   return axiosClient.put(`/recipe/${id}`,data);
}

export const DeleteRecipe = (id)=>{
   return axiosClient.delete(`/Recipe/${id}`)
}