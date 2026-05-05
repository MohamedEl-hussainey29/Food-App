import Header from "../../../Shared/components/Header/Header";
import headerImg from "../../../../assets/images/dash-header.png"
import FillRecipe from "../../../Recipes/components/FillRecipe/FillRecipe";


export default function Dashboard({loginData}) {
  return (
    <>
      <div>
        <Header 
          title={
            <>
              <strong style={{fontSize:'40px' , fontWeight:'700'}}>Welcome </strong>
              {loginData?.userName}
            </>
          }
          description={"This is a welcoming screen for the entry of the application , you can now see the options"}
          imageUrl={headerImg}
        />
      </div>
      <div>
        <FillRecipe page={"dashboard"}/>
      </div>
    </>
  )
}
