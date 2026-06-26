import React from 'react'

const Child = ({name, place, dark, light}) => {
  return (
    <div>
      <h1>My NAme is {name}</h1>
      <h2>I am from {place}</h2>
      <button onClick={dark} onDoubleClick={light}>Dark</button>
    </div>
  )
}

export default Child
