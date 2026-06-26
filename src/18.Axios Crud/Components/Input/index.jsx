import React from 'react'
import './index.css'

const index = ({type,onChange,placeholder,value,name}) => {
  return (
    <input type={type} onChange={onChange} name={name} placeholder={placeholder} value={value}/>
  )
}

export default index