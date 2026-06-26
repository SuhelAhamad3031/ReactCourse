import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {

    const navigate = useNavigate()

    function handleLogout(){
        localStorage.clear()
        alert("You are logging out ")
        navigate('/')
    }

  return (
    <div>
        <h1>Home</h1>
        <button onClick={handleLogout}>Logout</button>
    </div>
  )
}

export default Home