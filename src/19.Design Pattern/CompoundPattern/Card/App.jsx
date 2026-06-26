import React from 'react'
import useFetch from './19.Design Pattern/UseFetch/useFetch'
import { Card,CardTitle,CardImage,CardDescription,CardPrice } from './19.Design Pattern/CompoundPattern/Card'

const App = () => {

  const{data} = useFetch({url: "https://makeup-api.herokuapp.com/api/v1/products.json?brand=maybelline"})


  return (
    <div>
      {
        data.map((item,index)=>{
          return(
            <div>
              <Card>
                 <CardTitle title={item.name}/>
                 <CardImage Image={item.image_link}/>
                 <CardDescription description={item.description}/>
                 <CardPrice price={item.price}/>
              </Card>
            </div>
          )
        })
      }
    </div>
  )
}

export default App