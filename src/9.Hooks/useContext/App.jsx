import React, { createContext } from 'react'
import Childc  from './ChildC'


const Data1 = createContext()

const App = () => {

    const name = "Vikas Shetty"
    const place = "Manglore"

  return (
    <div>
       <Data1.Provider value={{name,place}}>
        <Childc/>
       </Data1.Provider>
    </div>
  )
}

export  {Data1}
export default App
