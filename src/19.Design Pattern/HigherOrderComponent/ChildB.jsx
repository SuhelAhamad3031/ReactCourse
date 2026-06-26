import React from 'react'
import WithCounter from './WithCounter'

const ChildB = ({count,handleIncrement}) => {


  return (
    <div>
         <h1>{count}</h1>
        <button onClick={handleIncrement}>increment</button>
    </div>
  )
}

export default WithCounter(ChildB)