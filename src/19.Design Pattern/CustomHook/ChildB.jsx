import React,{useState} from 'react'
import useCounter from './useCounter'

const ChildB = () => {
    
     const {count,handleIncrement} = useCounter()

  return (
    <div>
         <h1>{count}:ChildB</h1>
        <button onClick={handleIncrement}>Increment</button>
    </div>
  )
}

export default ChildB