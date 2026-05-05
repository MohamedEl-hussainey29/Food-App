import { useEffect, useState } from "react";
import FillRecipe from "../FillRecipe/FillRecipe";
import { CategoriesAPI, RecipesesAPI, TagsAPI } from "../../../../api";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";

export default function RecipeData() {

  let {register, formState:{errors}, handleSubmit , reset , control} = useForm();
  const selectedImage = useWatch({
  control,
  name: "recipeImage"
});

  const [imgPreview, setImgPreview] = useState(null);

  const[categoriesList , setCategoriesList] = useState([]);
  const[tagsList , setTagsList] = useState([]);
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = !!id;


  const getCategories = async () => {
    try {
      const response = await CategoriesAPI.GetCategories();
      setCategoriesList(response?.data?.data);
    } catch (error) {
      console.log(error);
    }
  };
  const getTags = async () => {
    try {
      const response = await TagsAPI.GetTags();
      setTagsList(response?.data);
    } catch (error) {
      console.log(error);
    }
  };

  const getRecipeById = async () => {
  try {
    const response = await RecipesesAPI.GetRecipeById(id);
    const recipe = response?.data;

    setImgPreview(recipe.imagePath); 

    reset({
      name: recipe.name,
      description: recipe.description,
      price: recipe.price,
      tagId: recipe.tag?.id,
      categoriesIds: recipe.category?.[0]?.id,
    });
  } catch (error) {
    console.log(error);
  }
};
  
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getCategories();
    getTags();
    if (isEditMode) getRecipeById();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const appendToFormData = (data) => {
  const formData = new FormData();
  formData.append("name", data.name);
  formData.append("price", data.price);
  formData.append("description", data.description);
  formData.append("tagId", data.tagId);
  formData.append("categoriesIds", data.categoriesIds);

  if (data.recipeImage && data.recipeImage[0]) {
    formData.append("recipeImage", data.recipeImage[0]);
  } 
  
  return formData;
};

  const onSubmit = async (data) => {
    const recipeData = appendToFormData(data);
    try {
      if (isEditMode) {
        await RecipesesAPI.UpdateRecipe(id, recipeData);
        toast.success("Recipe Updated Successfully!");
      } else {
        await RecipesesAPI.CreateRecipe(recipeData);
        toast.success("Recipe Created Successfully!");
      }
      navigate('/dashboard/recipes');
    } catch (error) {
      toast.error(error.response?.data?.message || "An error occurred");
    }
  }

  return (
    <>
      <div>
        <FillRecipe page={"recipeData"}/>
      </div>
      <div className="w-75 m-auto mt-5">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="input-group my-2">
            <input 
              type="text" 
              placeholder="Recipe Name" 
              className="form-control"  
              aria-describedby="recipeNameelpBlock"
              style={{backgroundColor:'#F7F7F7',border:0}}
              {...register('name', {required:'Recipe Name is required!'})}
            />
          </div>
          {errors.name && <span className="text-danger">{errors.name.message}</span>}
          <div className="input-group my-2">
            <select 
              className="form-control" 
              style={{backgroundColor:'#F7F7F7',border:0}}
              {...register('tagId', {required:'Tag is required!'})}
            >
              <option value="">Tag</option>
              {tagsList.map(tag=><option key={tag.id} value={tag.id}>{tag.name}</option>)}
            </select>
          </div>
          {errors.tagId && <span className="text-danger">{errors.tagId.message}</span>}
          <div className="input-group my-2">
            <input 
              type="number" 
              placeholder="Price" 
              className="form-control"  
              aria-describedby="priceelpBlock"
              style={{backgroundColor:'#F7F7F7',border:0}}
              {...register('price', {required:'Price is required!'})}
            />
          </div>
          {errors.price && <span className="text-danger">{errors.price.message}</span>}
          <div className="input-group my-2">
            <select 
              className="form-control" 
              style={{backgroundColor:'#F7F7F7',border:0}}
              {...register('categoriesIds', {required:'Category is required!'})}
            >
              <option value="">Category</option>
              {categoriesList.map(category=><option key={category.id} value={category.id}>{category.name}</option>)}
            </select>
          </div>
          {errors.categoriesIds && <span className="text-danger">{errors.categoriesIds.message}</span>}
          <div className="input-group my-2">
            <textarea 
              placeholder="description"
              className="form-control"
              style={{backgroundColor:'#F7F7F7',border:0}}
              {...register('description', {required:'Description is required!'})}
            >
            </textarea>
          </div>
          {errors.description && <span className="text-danger">{errors.description.message}</span>}
          <div className="upload-container my-3">
            <label 
              htmlFor="recipeImage" 
              className="d-flex flex-column justify-content-center align-items-center p-2 rounded-3 w-100"
              style={{
                backgroundColor: '#F1FFF0',
                border: '2px dashed #4ca75f',
                cursor: 'pointer',
              }}
            >
              {/* CASE 1: User just picked a NEW file */}
              {selectedImage && selectedImage[0] ? (
                <div className="text-center">
                  <i className="fa-solid fa-circle-check fs-2 text-success mb-2"></i>
                  <p className="mb-0 text-dark fw-bold">{selectedImage[0].name}</p>
                  <span className="text-muted small">File Selected Successfully</span>
                </div>
              ) 
              /* CASE 2: No new file, but we have an OLD image (Edit Mode) */
              : isEditMode && imgPreview ? (
                <div className="text-center">
                  <img 
                    src={`https://upskilling-egypt.com:3006/${imgPreview}`} 
                    alt="current" 
                    style={{ width: '80px', borderRadius: '8px', marginBottom: '10px' }} 
                  />
                  <p className="mb-0 text-muted small">Current Recipe Image</p>
                  <span className="text-success fw-bold">Click to change</span>
                </div>
              ) 
              /* CASE 3: Default Empty State */
              : (
                <>
                  <i className="fa-solid fa-arrow-up-from-bracket fs-2 mb-2 text-muted" />
                  <p className="mb-0 text-center">
                    Drag & Drop or <span className="text-success fw-bold">Choose a Item Image</span> to Upload
                  </p>
                </>
              )}

              <input 
                type="file" 
                id="recipeImage"
                className="d-none"
                {...register('recipeImage')}
              />
            </label>
          </div>
          {errors.recipeImage && <span className="text-danger">{errors.recipeImage.message}</span>}
          <div className="w-100 border-bottom border-3 mt-4"></div>
          <div className="btns d-flex justify-content-end align-items-center mt-4">
            <button type="button" className="btn btn-outline-success mx-2 px-4" onClick={()=>navigate('/dashboard/recipes')}>Cancel</button>
            <button type="submit" className="btn btn-success px-4">Save</button>
          </div>
        </form>
      </div>
    </>
  )
}
