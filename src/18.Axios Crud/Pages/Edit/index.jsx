import React, { useEffect, useState } from 'react'
import {useNavigate, useParams} from 'react-router-dom'
import Input from '../../Components/Input'
import axios from 'axios'
import './index.css'

const index = () => {
    const[value,setValue] = useState({name:"",email:""})
    const navigate = useNavigate()
    const {id} = useParams()

   

    function handleChange(e){
        setValue({...value,[e.target.name]:e.target.value})
    }

    useEffect(()=>{
        axios.get(`http://localhost:3000/users/${id}`)
        .then((res)=>{
            setValue(res.data)
            console.log(res.data)
        })
    },[])

   

    function handleCreate(e){
        e.preventDefault()
        axios.put(`http://localhost:3000/users/${id}`,value)
        alert("Sucessfully Edited Data")
        navigate('/')
    }


  return (
    <div className='create'>
        <form>
            <h1>Edit Data Here</h1>
            <Input type='text' name='name' value={value.name} onChange={handleChange} placeholder='Enter Name'/>
            <br/>
            <Input type='email' name='email' value={value.email} onChange={handleChange} placeholder='Enter Email'/>
            <br/>
            <button onClick={handleCreate}>Edit</button>
        </form>
    </div>
  )
}

export default index