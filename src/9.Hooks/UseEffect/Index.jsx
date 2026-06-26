import React, { useEffect, useState } from 'react'

const App = () => {
  const[count,setCount]=useState(0)
  const[input,setInput] = useState()

  useEffect(()=>{
    document.title=`${count}`
    console.log("Can you See My Rendering");
  },[])

  function handleIncrement(){
    setCount(count+1)
  }


  return (
    <div>
      <h1>{count} </h1>
      <h1>{input} </h1>
      <input onChange={(e)=>setInput(e.target.value)}/>
      <br />
      <button onClick={handleIncrement}>Increment</button>
    </div>
  )
}

export default App