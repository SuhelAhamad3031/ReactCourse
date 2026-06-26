import React, { useEffect, useState } from 'react'
import './index.css'

const App = () => {
    const[data,setData] = useState([])
    useEffect(()=>{
        fetch('https://fakestoreapi.com/products')
        .then(res=>res.json())
        .then(d=>setData(d))
    },[])
  return (
    <div className='App'>
        {
            data.map((item,index)=>{
                return(
                    <div className='card' key={item.id}>
                        <img src={item.image} />
                        <h3>{item.title}</h3>
                        <br />
                        <div>{item.price}</div>
                        <br />
                        <div>{item.rating.rate}</div>
                    </div>
                )
            })
        }
        <button id='dark'>Dark</button>
    </div>
  )
}

export default App