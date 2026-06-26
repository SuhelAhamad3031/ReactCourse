import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
    const navigate = useNavigate()

    function handleBack(){
        navigate(-1)
    }

  return (
    <div>
        Home
        <button onClick={handleBack}>Back</button>

    </div>
  )
}

export default Home