import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {
    const navigate = useNavigate()

    function handleBack(){
        navigate(-1)
    }

  return (
    <div>
        About
        <button onClick={handleBack}>Back</button>

    </div>
  )
}

export default About