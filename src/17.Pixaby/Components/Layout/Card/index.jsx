import React from 'react'
import './index.css'

const index = ({data}) => {
  return (
    <div className="gallery">
      {data.map((item) => (
        <div className="card" key={item.id}>
          <img src={item.webformatURL} alt={item.tags} />
           <div className="card-details">
            <h3>{item.user}</h3>        
            <p>{item.tags}</p>           
            <p>Likes: {item.likes}</p>    
            <p>Views: {item.views}</p>    
          </div>
        </div>
      ))}
    </div>
  )
}

export default index