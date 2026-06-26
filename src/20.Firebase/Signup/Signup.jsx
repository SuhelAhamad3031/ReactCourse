import React, { useState } from 'react'
import { Link,useNavigate } from 'react-router-dom'
import {auth} from './firebase'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import './index.css'

const Signup = () => {

    const [email,setEmail] = useState("")
    const [password,setPassword]= useState("")
    const navigate = useNavigate()

    async function handleSubmit(e){
        try {
        e.preventDefault()
        const user = await createUserWithEmailAndPassword(auth,email,password)
        let accessToken = user.user.accessToken
        localStorage.setItem('acessToken',accessToken)
        navigate('/login')
        alert("Please Login")
        } catch (error) {
            alert(error)
        }
    }

  return (
    <div className='signup'>
        <form onSubmit={handleSubmit}>
            <h1>SIGNUP HERE</h1>
            <input value={email} name='email' placeholder='Enter Your Email Id' onChange={(e)=>setEmail(e.target.value)}/>
            <br/>
            <input value={password} name='password' placeholder='Enter Your Password' onChange={(e)=>setPassword(e.target.value)}/>
            <br/>
            <button>Signup</button>
            <br/>
           Already Have an Account <Link to={'/login'}> Login</Link>
        </form>
    </div>
  )
}

export default Signup