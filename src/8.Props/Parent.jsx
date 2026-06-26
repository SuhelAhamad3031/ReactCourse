import React from 'react'
import Child from './Child'

const Parent = () => {
    const Data1 = "Balasuriya"
    const Data2 = "Tamilnadu"

    function handledark(){
        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";
    }
    function handlelight(){
document.body.style.backgroundColor = "white";
        document.body.style.color = "black";
    }
  return (
    <div>
      <Child name={Data1} place={Data2} dark={handledark} light={handlelight}/>
    </div>
  )
}

export default Parent
