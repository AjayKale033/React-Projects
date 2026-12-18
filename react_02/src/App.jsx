import './App.css'
import Page1 from './components/Page1'



function App() {
  const users = [
  {
    id: 1,
    img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    paragraph: "The overall experience was excellent. Everything worked smoothly!",
    buttonText: "Satisfied",
    buttonColor: "blue"
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1507206130118-b5907f817163?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    paragraph: "The service was average. There is still room for improvement.",
    buttonText: "Underserved",
    buttonColor: "green"
  },
  {
    id: 3,
    img: "https://images.unsplash.com/photo-1733348137468-90b917d2ebf1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    paragraph: "I'm happy with the support and the quality of the service.",
    buttonText: "Very Satisfied",
    buttonColor: "red"
  }
];
  return (
    <>
     <Page1 user={users}/>
    </>
  )
}

export default App
