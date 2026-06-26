import React,{useState} from 'react'

const App=()=>{
  const[count,setCount]=useState(0)
  const[open,setOpen]=useState(false)
  const[name,setName]=useState('')

  function handleIncrement(){
    setCount(count+1)
  }
  function handleToggle(){
    setOpen(!open)
  }
  function handleChange(e){
    setName(e.target.value)
  }


  return (
    <div>
      <input onChange={handleChange} />
      <h1>My Name Is {name}</h1>
      <h1>{count} </h1>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleToggle}> Open</button>
      {open &&(
        <div>
          <h1>Can U See Me</h1>
          <button onClick={handleToggle}>Close</button>
        </div>
      )}
    </div>
  )
}

export default App