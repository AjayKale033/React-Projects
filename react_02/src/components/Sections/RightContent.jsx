import Card from './Card'
const RightContent = (props) => {
  return (
    <div className="h-full w-3/4  px-4 py-5 flex gap-5 flex-nowrap">
       {props.user.map(function(elem){
         return <Card index={elem.id} img={elem.img} para={elem.paragraph} buttontext={elem.buttonText} btnColor={elem.buttonColor}/>
       })}
    </div>
  )
}

export default RightContent