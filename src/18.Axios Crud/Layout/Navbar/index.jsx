import React from 'react'
import Input from '../../Components/Input'
import { Link } from 'react-router-dom'
import './index.css'


const index = ({search,setSearch}) => {
  return (
    <div className='axios-nav'>
        <div className='nav-left'>
            <h1 className='logo'>AXIOS CRUD</h1>
        </div>
        <div className='nav-right'>
             <Input value={search} onChange={(e)=>setSearch(e.target.value)} placeholder={"Search User"}/>
            <Link to={'/create'}><button>ADD+</button></Link>
        </div>

    </div>
  )
}

export default index