import React, { useState } from 'react'
import { Link,useNavigate } from 'react-router-dom'
import {auth} from '../firebase'
import { signInWithEmailAndPassword } from 'firebase/auth'
import './login.css'

const Login = () => {

    const [email,setEmail] = useState("")
    const [password,setPassword]= useState("")
    const navigate = useNavigate()

    async function handleSubmit(e){
        try {
        e.preventDefault()
        const user = await signInWithEmailAndPassword(auth,email,password)
         let accessToken = user.user.accessToken
        localStorage.setItem('acessToken',accessToken)
        console.log(user)
        navigate('/home')
        alert("Sucessfully Logged in")
        } catch (error) {
            alert("You have Entered wrong credential")
        }
    }

  return (
    <div className='login'>
        <form onSubmit={handleSubmit}>
            <h1>Login HERE</h1>
            <input value={email} name='email' placeholder='Enter Your Email Id' onChange={(e)=>setEmail(e.target.value)}/>
            <br/>
            <input value={password} name='password' placeholder='Enter Your Password' onChange={(e)=>setPassword(e.target.value)}/>
            <br/>
            <button>Login</button>
            <br/>
            Doesn't Have an Account <Link to={'/'}>Signup</Link>
        </form>
    </div>
  )
}

export default Login