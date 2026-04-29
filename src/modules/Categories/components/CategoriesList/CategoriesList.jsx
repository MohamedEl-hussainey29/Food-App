import Header from "../../../Shared/components/Header/Header";
import headerImg from "../../../../assets/images/recipesHeader.png"

export default function CategoriesList() {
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
    </>
  )
}
