import React from 'react'
import './index.css'

export const Card = ({children}) => {
  return (
    <div className='card'>{children}</div>
  )
}

export const CardTitle = ({title})=>{
    return(
        <div className='card-title'>{title}</div>
    )
}



export const CardDescription = ({description})=>{
    return(
        <div className='card-description'>{description}</div>
    )
}

export const CardImage = ({Image})=>{
    return(
        <img src={Image}/>
    )
}

export const CardPrice = ({price})=>{
    return(
        <div className='price'>Price: {price} Rs</div>
    )
}