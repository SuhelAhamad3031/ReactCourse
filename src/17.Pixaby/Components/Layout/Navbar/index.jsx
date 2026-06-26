import React, { useState } from 'react'
import Input from '../../Ui/Input'
import './index.css'


const index = ({search,setSearch}) => {
  const[inputValue,setInputValue] = useState('')

  function handleSearch(){
    setSearch(inputValue)
  }
  return (
    <div className='navbar'>
        <div className='nav-right'>
          <img src="https://cdn-icons-png.flaticon.com/512/3670/3670006.png" alt="" />
          <h1>PIXABY</h1>
          </div>
        <div className='nav-left'>
            <ul className='list'>
                {/* <li>Home</li>
                <li>About</li>
                <li>Contact</li> */}
                <li><Input placeholder={'search Image'} value={inputValue} onChange={(e)=>setInputValue(e.target.value)}/></li>
                <button className='navbutton' onClick={handleSearch}>Search</button>
            </ul>
        </div>
    </div>
  )
}

export default index