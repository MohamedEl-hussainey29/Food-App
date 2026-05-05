import Header from "../../../Shared/components/Header/Header";
import headerImg from "../../../../assets/images/recipesHeader.png"
import { CategoriesAPI } from "../../../../api";
import { useEffect, useState } from "react";
import NoData from "../../../Shared/components/NoData/NoData";
import { toast } from "react-toastify";
import DeleteConfirmation from "../../../Shared/components/DeleteConfirmation/DeleteConfirmation";
import CategoryData from "../CategoryData/CategoryData";

export default function CategoriesList() {
  const [categoriesList , setCategoriesList] = useState([]);
  const [categoryData , setCategoryData] = useState();

  const [isEdit, setIsEdit] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const [loading, setLoading] = useState(true);

  const [showDelete, setShowDelete] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);
  const handleShowDelete = (category) =>{ 
    setCategoryData(category)
    setShowDelete(true);
  }

  const [showForm, setShowForm] = useState(false);

  const handleCloseForm = () => setShowForm(false);
  const handleShowAdd = () => {
    setIsEdit(false);
    setSelectedCategory(null);
    setShowForm(true);
  };

  const handleShowEdit = (category) => {
    setIsEdit(true);
    setSelectedCategory(category);
    setShowForm(true);
  };

  const deleteCategory = async(id)=>{
    try {
      // eslint-disable-next-line no-unused-vars
      const response = await CategoriesAPI.DeleteCategory(id);
      const updatedList = categoriesList.filter((item)=> item.id != id)
      setCategoriesList(updatedList)
      handleCloseDelete();
      toast.success('Category is deleted successfully!')
    } catch (error) {
      toast.error(error)
    }
  }

      const getList = async () => {
      try {
        const response = await CategoriesAPI.GetCategories();
        setCategoriesList(response?.data?.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getList();
  }, []);

  return (
    <>
      <div>
        <Header
          title={
            <>
              <strong style={{fontSize:'40px' , fontWeight:'700'}}>categories </strong>item
            </>
          }
          description={"You can now add your items that any user can order it from the Application and you can edit"}
          imageUrl={headerImg}
        />
      </div>
      <div className="list-text d-flex justify-content-between my-4">
        <div>
          <h3>Categories Table Details</h3>
          <span>You can check all details</span>
        </div>
        <div>
          <button className="btn btn-success py-3 px-5" onClick={handleShowAdd}>Add New Category</button>
        </div>
      </div>
      <CategoryData show={showForm} handleClose={handleCloseForm} refreshList={getList} isEdit={isEdit} categoryData={selectedCategory}/>
      <DeleteConfirmation show={showDelete} handleClose={handleCloseDelete} onDelete={deleteCategory} item='Category' itemData={categoryData}/>
      <div>
        <table className={`table ${categoriesList.length > 0 ? "table-striped" : ""}`}>
          <thead className="table-secondary text-center">
            <tr>
              <th scope="col">#</th>
              <th scope="col">Name</th>
              <th scope="col">Creation Date</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="4" className="text-center py-5">
                    <div className="spinner-border text-success" role="status"></div>
                  </td>
                </tr>
              ) :categoriesList.length > 0 ? 
                  categoriesList.map((item)=>(
                    <tr key={item?.id} className="text-center">
                      <td scope="row">{item?.id}</td>
                      <td>{item?.name}</td>
                      <td>{item?.creationDate}</td>
                      <td>
                        <div className="dropdown">
                          <i className="fa-solid fa-ellipsis" id="dropdownMenuButton1" data-bs-toggle="dropdown" aria-expanded="false"/>
                          <ul className="dropdown-menu rounded-4 p-2" aria-labelledby="dropdownMenuButton1">
                            <li>
                              <span className="cursor-pointer">
                                <i className="fa-regular fa-eye" /> View
                              </span>
                            </li>
                            <li className=" my-3">
                              <span onClick={()=>handleShowEdit(item)} className="cursor-pointer">
                                <i className="fa-regular fa-pen-to-square" /> Edit
                              </span>
                            </li>
                            <li>
                              <span onClick={()=>handleShowDelete(item)} className="cursor-pointer">
                                <i className="fa-regular fa-trash-can" /> Delete
                              </span>
                            </li>
                          </ul>
                        </div>
                      </td>
                    </tr>
                  )) :(
                    <tr>
                      <td colSpan="4" className="no-data-row">
                        <NoData />
                      </td>
                    </tr>
                  )}
            </tbody>
        </table>
      </div>
    </>
  )
}
