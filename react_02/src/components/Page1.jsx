import TheNavbar from './Navbar/TheNavbar'
import Section from './Sections/Section'
const Page1 = (props) => {
  
  return (
    <div className=' h-screen bg-blue-50 '>
      <TheNavbar/>
      <Section user={props.user}/>
    </div>
  )
}

export default Page1