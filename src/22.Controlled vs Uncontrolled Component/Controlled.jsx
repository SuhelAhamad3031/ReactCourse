import React, { useState } from 'react'

const App = () => {
  const[name,setName] = useState("")
  console.log(name);
  
  return (
    <div>
      <h1>Controlled Component</h1>
      <input onChange={(e)=>setName(e.target.value)}/>
      <h1>Name:{name}</h1>
    </div>
  )
}

export default App