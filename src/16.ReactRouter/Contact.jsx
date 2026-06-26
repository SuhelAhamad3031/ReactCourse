import React from 'react'
import { useNavigate } from 'react-router-dom'

const Contact = () => {
    const navigate = useNavigate()

    function handleBack(){
        navigate(-1)
    }

  return (
    <div>
        Contact
        <button onClick={handleBack}>Back</button>

    </div>
  )
}

export default Contact