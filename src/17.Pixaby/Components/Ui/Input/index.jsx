import React from 'react'
import './index.css'

const index = ({placeholder,value,onChange}) => {
  return (
    <input 
    className='input'
    placeholder={placeholder}
    onChange={onChange}
    value={value}
     />
  )
}

export default index