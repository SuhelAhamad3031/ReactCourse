import React, { useRef } from 'react'

const App = () => {
  const nameRef = useRef()
  const emailRef = useRef()

  function handleCollectData(){
    console.log(emailRef.current.value);
    console.log(nameRef.current.value);
  }

  console.log('App Rendered');
  

  return (
    <div>
      <input ref={nameRef} placeholder='name' type='text' />
      <br />
      <input ref={emailRef} type="email"  placeholder='Email'/>
      <br />
      <button onClick={handleCollectData}>Submit</button>
    </div>
  )
}

export default App