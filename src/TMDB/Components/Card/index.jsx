import React from 'react'
import './index.scss'

export const Card = ({children}) => {
  return (
    <div className='Card'>{children}</div>
  )
}

export const CardImage = ({src,alt})=>{
    return(
        <img src={src} alt={alt}/>
    )
}

export const CardTitle = ({title})=>{
    return(
        <div className='title'>{title}</div>
    )
}

export const CardDescription = ({description})=>{
    return(
        <div className='description'>{description}</div>
    )
}