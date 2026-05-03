import Header from "../../../Shared/components/Header/Header";
import headerImg from "../../../../assets/images/recipesHeader.png"
import DeleteConfirmation from "../../../Shared/components/DeleteConfirmation/DeleteConfirmation";
import { useEffect, useState } from "react";
import { UsersAPI } from "../../../../api";
import { toast } from "react-toastify";
import NoData from "../../../Shared/components/NoData/NoData";
import noDataImg from '../../../../assets/images/noData.png'


export default function UsersList() {

  const [usersList , setUsersList] = useState([]);
    const [usersData , setUsersData] = useState();
  
    const [loading, setLoading] = useState(true);
  
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = (category) =>{ 
      setUsersData(category)
      setShow(true);
    }
  
    const deleteCategory = async(id)=>{
      try {
        // eslint-disable-next-line no-unused-vars
        const response = await UsersAPI.DeleteUser(id);
        const updatedList = usersList.filter((item)=> item.id != id)
        setUsersList(updatedList)
        handleClose();
        toast.success('User is deleted successfully!')
      } catch (error) {
        toast.error(error)
      }
    }
  
  
    useEffect(() => {
      const getList = async () => {
        try {
          const response = await UsersAPI.GetUsers();
          console.log(response);
          setUsersList(response?.data?.data)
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
              <strong style={{fontSize:'40px' , fontWeight:'700'}}>users </strong>list
            </>
          }
          description={"You can now add your items that any user can order it from the Application and you can edit"}
          imageUrl={headerImg}
        />
      </div>
      <div className="list-text d-flex justify-content-between my-4">
              <div>
                <h3>Users Table Details</h3>
                <span>You can check all details</span>
              </div>
            </div>
            <DeleteConfirmation show={show} handleClose={handleClose} onDelete={deleteCategory} item='User' itemData={usersData}/>
            <div>
              <table className={`table ${usersList.length > 0 ? "table-striped" : ""}`}>
                <thead className="table-secondary text-center">
                  <tr>
                    <th scope="col">#</th>
                    <th scope="col">User Name</th>
                    <th scope="col">Image</th>
                    <th scope="col">Email</th>
                    <th scope="col">Phone Number</th>
                    <th scope="col">Country</th>
                    <th scope="col">Creation Date</th>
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
                    ) :usersList.length > 0 ? 
                        usersList.map((item)=>(
                          <tr key={item?.id} className="text-center">
                            <td scope="row">{item?.id}</td>
                            <td>{item?.userName}</td>
                            <td><img src={item?.imagePath ?`https://upskilling-egypt.com:3006/${item?.imagePath}`:noDataImg} className="table-img rounded"/></td>
                            <td>{item?.email}</td>
                            <td>{item?.phoneNumber}</td>
                            <td>{item?.country}</td>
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
                                  <li className="mt-3">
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
