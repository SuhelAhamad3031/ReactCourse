import React, { useState } from 'react'
import {useNavigate} from 'react-router-dom'
import Input from '../../Components/Input'
import axios from 'axios'
import './index.css'

const index = () => {
    const[value,setValue] = useState({name:"",email:""})
    const navigate = useNavigate()

    function handleChange(e){
        setValue({...value,[e.target.name]:e.target.value})
    }

    function handleCreate(e){
        e.preventDefault()
        axios.post('http://localhost:3000/users',value)
        alert("Sucessfully Added Data")
        navigate('/')
    }


  return (
    <div className='create'>
        <form>
            <h1>Create Data Here</h1>
            <Input type='text' name='name' onChange={handleChange} placeholder='Enter Name'/>
            <br/>
            <Input type='email' name='email' onChange={handleChange} placeholder='Enter Email'/>
            <br/>
            <button onClick={handleCreate}>Create</button>
        </form>
    </div>
  )
}

export default index