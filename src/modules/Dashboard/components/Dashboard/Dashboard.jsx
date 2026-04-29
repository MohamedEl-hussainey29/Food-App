import Header from "../../../Shared/components/Header/Header";
import headerImg from "../../../../assets/images/dash-header.png"


export default function Dashboard({loginData}) {
  return (
    <>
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
    </>
  )
}
