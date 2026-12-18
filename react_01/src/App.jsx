import Card from './components/Card.jsx'
import './styles/Card.css'

const App = () => {
 const jobOpening = [
  {
    id: 1,
    companyLogo: "https://i.pinimg.com/1200x/45/20/dd/4520ddfc56208707045c56232e946f7f.jpg",
    companyName: "Google",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "On-site",
    posted: "5 days ago",
    pay: "$120/hr",
    location: "Mumbai, India"
  },
  {
    id: 2,
    companyLogo: "https://i.pinimg.com/736x/b7/18/e4/b718e41616355ec689f5a55e8b3ca990.jpg",
    companyName: "Amazon",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Remote",
    posted: "2 days ago",
    pay: "$140/hr",
    location: "Bangalore, India"
  },
  {
    id: 3,
    companyLogo: "https://i.pinimg.com/736x/4b/0b/ac/4b0bacadee2847ccf95730127a1c8cb0.jpg",
    companyName: "Meta",
    post: "Frontend Engineer",
    tag1: "Part Time",
    tag2: "Hybrid",
    posted: "1 day ago",
    pay: "$100/hr",
    location: "Hyderabad, India"
  },
  {
    id: 4,
    companyLogo: "https://i.pinimg.com/1200x/a7/8c/40/a78c406e4ad95f68bd8b014582ef3ece.jpg",
    companyName: "Apple",
    post: "UI Developer",
    tag1: "Full Time",
    tag2: "On-site",
    posted: "3 days ago",
    pay: "$130/hr",
    location: "Pune, India"
  },
  {
    id: 5,
    companyLogo: "https://i.pinimg.com/1200x/72/a0/50/72a0500ff35991d147a6b48e4bffc721.jpg",
    companyName: "Netflix",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Remote",
    posted: "Today",
    pay: "$160/hr",
    location: "Mumbai, India"
  },
  {
    id: 6,
    companyLogo: "https://i.pinimg.com/736x/f1/93/74/f19374abb5f6c89476c077776a8f7f39.jpg",
    companyName: "Microsoft",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Hybrid",
    posted: "4 days ago",
    pay: "$110/hr",
    location: "Bangalore, India"
  },
  {
    id: 7,
    companyLogo: "https://i.pinimg.com/1200x/62/3c/b6/623cb67a352ad783bfa394952dc56af2.jpg",
    companyName: "Adobe",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "On-site",
    posted: "6 days ago",
    pay: "$125/hr",
    location: "Noida, India"
  },
  {
    id: 8,
    companyLogo: "https://i.pinimg.com/736x/d7/c6/46/d7c646ca649f00deb94e11bf6e2c3eef.jpg",
    companyName: "NVIDIA",
    post: "Web Developer",
    tag1: "Internship",
    tag2: "Hybrid",
    posted: "1 week ago",
    pay: "$90/hr",
    location: "Pune, India"
  },
  {
    id: 9,
    companyLogo: "https://i.pinimg.com/736x/0e/91/e6/0e91e6c53e2a7ac9b6465f5e5bbf8989.jpg",
    companyName: "Uber",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Remote",
    posted: "2 weeks ago",
    pay: "$115/hr",
    location: "Gurgaon, India"
  },
  {
    id: 10,
    companyLogo: "https://i.pinimg.com/1200x/6a/00/58/6a0058967f2b38eeee8b219669e814e0.jpg",
    companyName: "Spotify",
    post: "React Developer",
    tag1: "Part Time",
    tag2: "Remote",
    posted: "3 days ago",
    pay: "$135/hr",
    location: "Mumbai, India"
  }
]; 
  return (
  <div className="parent">
   {jobOpening.map(function(elem){
    return <Card companyLogo={elem.companyLogo} companyName={elem.companyName} post={elem.post} posted={elem.posted} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location}/>
   })} 
  </div>
  )
}

export default App
