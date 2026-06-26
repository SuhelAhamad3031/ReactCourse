import React, { useContext } from 'react'
import {ThemeContext} from './App'

const nAVBAR = () => {

    const {theme,handleTheme} = useContext(ThemeContext)

  return (
    <div>
        <button onClick={handleTheme}>{theme}</button>
    </div>
  )
}

export default nAVBAR