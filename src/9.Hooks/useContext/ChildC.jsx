import React, { useContext } from 'react'
import {Data1} from './App'

 const Childc = () => {
    
    const {name,place} = useContext(Data1)

  return (
    <div>
        <h1>My name {name} is  and i am from {place}   </h1>
    </div>
  )
}

export default Childc
