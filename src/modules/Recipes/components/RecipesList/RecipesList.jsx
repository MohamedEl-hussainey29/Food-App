import Header from "../../../Shared/components/Header/Header";
import headerImg from "../../../../assets/images/recipesHeader.png"
import noDataImg from '../../../../assets/images/noData.png'
import { useEffect, useState } from "react";
import { RecipesesAPI } from "../../../../api";
import NoData from "../../../Shared/components/NoData/NoData";
import Modal from 'react-bootstrap/Modal';
import { toast } from "react-toastify";
import DeleteConfirmation from "../../../Shared/components/DeleteConfirmation/DeleteConfirmation";
import { useNavigate } from "react-router-dom";


export default function RecipesList() {
  const navigate = useNavigate();

  const [recipeList , setRecipeList] = useState([]);
  const [recipeData , setRecipeData] = useState();

  const [loading, setLoading] = useState(true);
  
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = (recipe) =>{ 
    setRecipeData(recipe)
    setShow(true);
  }

  const deleteRecipe = async(id)=>{
    try {
      // eslint-disable-next-line no-unused-vars
      const response = await RecipesesAPI.DeleteRecipe(id)
      const updatedList = recipeList.filter((item)=> item.id != id)
      setRecipeList(updatedList)
      handleClose();
      toast.success('Recipe is deleted successfully!')
    } catch (error) {
      console.log(error)
    }
  }
  
  useEffect(() => {
    const getList = async () => {
      try {
        const response = await RecipesesAPI.GetRecipes();
        setRecipeList(response?.data?.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    getList();
  }, []);
  return (
    <>
      <div>
        <Header
          title={
            <>
              <strong style={{fontSize:'40px' , fontWeight:'700'}}>recipes </strong>items
            </>
          }
          description={"You can now add your items that any user can order it from the Application and you can edit"}
          imageUrl={headerImg}
        />
      </div>
      <div className="list-text d-flex justify-content-between my-4">
        <div>
          <h3>Recipes Table Details</h3>
          <span>You can check all details</span>
        </div>
        <div>
          <button className="btn btn-success py-3 px-5" onClick={()=>navigate("/dashboard/recipe-data")}>Add New Recipe</button>
        </div>
      </div>
      <DeleteConfirmation show={show} handleClose={handleClose} onDelete={deleteRecipe} item='Recipe' itemData={recipeData}/>
      <div>
        <table className={`table ${recipeList.length > 0 ? "table-striped" : ""}`}>
          <thead className="table-secondary text-center">
            <tr>
              <th scope="col">#</th>
              <th scope="col">Name</th>
              <th scope="col">Image</th>
              <th scope="col">Price</th>
              <th scope="col">Description</th>
              <th scope="col">Tag</th>
              <th scope="col">Category</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="8" className="text-center py-5">
                    <div className="spinner-border text-success" role="status"></div>
                  </td>
                </tr>
              ) :recipeList.length > 0 ? 
                  recipeList.map((item)=>(
                    <tr key={item?.id} className="text-center">
                      <td scope="row">{item?.id}</td>
                      <td>{item?.name}</td>
                      <td><img src={item?.imagePath ?`https://upskilling-egypt.com:3006/${item?.imagePath}`:noDataImg} className="table-img rounded"/></td>
                      <td>{item?.price}</td>
                      <td>{item?.description}</td>
                      <td>{item?.tag.name}</td>
                      <td>{item?.category[0]?.name}</td>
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
                              <span className="cursor-pointer" onClick={() => navigate(`/dashboard/recipe-data/${item.id}`)}>
                                <i className="fa-regular fa-pen-to-square" /> Edit
                              </span>
                            </li>
                            <li>
                              <span onClick={()=>handleShow(item)} className="cursor-pointer">
                                <i className="fa-regular fa-trash-can" /> Delete
                              </span>
                            </li>
                          </ul>
                        </div>
                      </td>
                    </tr>
                  )) :(
                    <tr>
                      <td colSpan="8" className="no-data-row">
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
