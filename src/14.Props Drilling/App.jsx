import React from 'react'
import ChildA from './ChildA'

const App = () => {

    const name = "Sudesh Gowda"
    const place = "Mysore"

  return (
    <div>
        <ChildA name={name} place={place}/>
    </div>
  )
}

export default App