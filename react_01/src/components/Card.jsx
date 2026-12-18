import '../styles/Card.css'
import {Bookmark} from 'lucide-react'

const Card = (props) => {

  return (
      <div className="card">
       <div className="top">
          <img src={props.companyLogo} alt="companyLogo" />
          <button>save <Bookmark size={16} /></button>
       </div>
       <div className="center">
           <h3>{props.companyName} <span>{props.posted}</span></h3>
           <h2>{props.post}</h2>
           <div className="tag">
            <h4>{props.tag1}</h4>
            <h4>{props.tag2}</h4>
           </div>
       </div>
       <div className="bottom">
        <div className="price">
           <h3>{props.pay}</h3>
           <h4>{props.location}</h4>
        </div>
        <button>Apply Now</button>
       </div>
      </div>
  )
}

export default Card

