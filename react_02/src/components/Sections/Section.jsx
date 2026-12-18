import LeftContent from "./LeftContent"
import RightContent from "./RightContent"

const Section = (props) => {
  return (
    <div className="h-7/8 flex item-center justify-between gap-10 pb-5 px-10">
       <LeftContent/>
       <RightContent user={props.user}/>
    </div>
    
  )
}

export default Section
