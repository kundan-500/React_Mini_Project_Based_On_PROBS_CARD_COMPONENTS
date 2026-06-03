import React from 'react'
import { Bookmark} from "lucide-react";

const card = (probs) => {
  return (
    <div className="card">
     <div> <div className="top">
       <img src={probs.logo} alt="" /> 
      <button>Save <Bookmark  size={14}/></button>
      </div>
      <div className="center">
        <h3>{probs.company}<span> {probs.datePosted}</span></h3>
        <h2>{probs.post}</h2>
        <div>
         <h4>{probs.tag1}</h4> 
         <h4>{probs.tag2}</h4>
        </div>
      </div></div>
      <div className="bottom">
        <div>
        
            <h3>{probs.pay}</h3>
            <p>{probs.location}</p>
         
           </div>

          <button>Apply Now</button>
       
      </div>
    </div>
  )
}

export default card
