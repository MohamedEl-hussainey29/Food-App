import { Modal } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { CategoriesAPI } from "../../../../api";
import { toast } from "react-toastify";
import { useEffect } from "react";

export default function CategoryData({show , handleClose, refreshList , isEdit , categoryData}) {

  let {register, formState:{errors}, handleSubmit , reset} = useForm();

  useEffect(() => {
    if (show) {
      if (isEdit && categoryData) {
        reset({
          name: categoryData.name
        });
      } else {
        reset({
          name: ""
        });
      }
    }
  }, [show, isEdit, categoryData, reset]);

  const onSubmit = async(data)=>{
    if (isEdit && (!categoryData || !categoryData.id)) {
    toast.error("Critical Error: Category ID is missing!");
    console.error("categoryData is:", categoryData); // Check your console!
    return;
  }
    try {
      let response;
      if(isEdit){
        response = await CategoriesAPI.UpdateCatgeory(categoryData.id , data);
        toast.success(`${response?.data?.name} is Updated Successfully`)
      }else{
        response = await CategoriesAPI.CreateCategory(data);
        toast.success(`${response?.data?.name} is Added Successfully`)
      }
      reset();
      handleClose();
      refreshList();
    } catch (error) {
      toast.error(error.response.data.message || "An error occurred")
    }
  }
  
  return (
    <>
      <Modal show={show} onHide={handleClose} centered>
        <div className="d-flex justify-content-between align-items-center px-5 py-4">
          <div className="header-text">
            <h3 style={{color:'#494949'}}>{isEdit ? 'Update Category' : 'Add Category'}</h3>
          </div>
          <button className="btn btn-outline-danger rounded-circle fw-bold" onClick={handleClose}>X</button>
        </div>
        <Modal.Body className="mt-5 pt-5">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="input-group px-4">
              <input 
                type="text" 
                placeholder="Category Name" 
                className="form-control"  
                aria-describedby="categoryNameelpBlock"
                style={{backgroundColor:'#F7F7F7',border:0}}
                {...register('name', {
                  required:'Category Name is required!',
                })}
              />
            </div>
            <div className="px-4 mt-2">
              {errors.name && <span className="text-danger">{errors.name.message}</span>}
            </div>
            <div className="w-100 border-bottom mt-4"></div>
            <div className="d-flex justify-content-end">
              <button className="btn mt-4 text-white py-2 px-4" style={{backgroundColor:'#4AA35A',fontWeight:700}}>
                Save
              </button>
            </div>
          </form>
        </Modal.Body>
      </Modal>
    </>
  )
}
