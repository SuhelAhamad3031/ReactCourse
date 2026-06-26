import React, { useLayoutEffect, useRef, useState,useEffect } from 'react'

const App = () => {

    const[text,setText] = useState('InitialText')
    const boxRef = useRef(null)

    useLayoutEffect(()=>{

        if(boxRef.current){
            const boxWidth = boxRef.current.getBoundingClientRect().width
            if(boxWidth > 200){
                setText('Box is too wide')
            }else{
                setText('Box is fine')
            }
        }
    })

  return (
    <div ref={boxRef} style={{width:'300px', height:'100px', backgroundColor:'lightblue'}}>
    <h1>{text}</h1>
    </div>
  )
}

export default App