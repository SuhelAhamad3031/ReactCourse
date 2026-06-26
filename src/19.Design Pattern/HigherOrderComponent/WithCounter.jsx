import React,{useState} from 'react'

const WithCounter = (OrignalComponent) => {

      function NewComponent(){
         const[count,setCount] = useState(0)
        
            function handleIncrement(){
                setCount(count+1)
            }
             
        return(
            <OrignalComponent count={count} handleIncrement={handleIncrement}/>
        )
      }
      return NewComponent
}


export default WithCounter