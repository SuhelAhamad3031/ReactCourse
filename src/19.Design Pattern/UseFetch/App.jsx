import React from 'react'
import useFetch from './19.Design Pattern/UseFetch/useFetch'

const App = () => {

  const{data} = useFetch({url: "https://makeup-api.herokuapp.com/api/v1/products.json?brand=maybelline"})
  console.log(data)

  return (
    <div>App</div>
  )
}

export default App