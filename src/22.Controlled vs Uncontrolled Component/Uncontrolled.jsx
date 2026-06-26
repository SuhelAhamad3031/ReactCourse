import React,{useRef} from 'react'

const App = () => {

  const name = useRef()

  function handleSubmit(){
    alert(name.current.value)
  }

  return (
    <div>
      <h1>Uncontrolled Component</h1>
      <input ref={name}/>
      <button onClick={handleSubmit}>Submit</button>
    </div>
  )
}

export default App