import React, { useEffect, useState } from 'react'

const App = () => {
  const [data,setData]=useState([])

  useEffect(()=>{
    fetch("https://www.themealdb.com/api/json/v1/1/categories.php")
    .then(res=>res.json())
    .then(d=>setData(d.categories))
  },[])
  console.log(data);
  
  return (
    <div className='App'>
      {
        data.map((item,index)=>{
          return(
            <div className="card" key={item.idCategory}>
              <img src={item.strCategoryThumb} alt="" />
              <h1>{item.strCategory}</h1>
              <h4>{item.strCategoryDescription}</h4>
            </div>
          )
        })
      }
    </div>
  )
}

export default App