import React from 'react'
import { Navigate } from 'react-router-dom'

const PrivateRoute = ({children}) => {
    const accessToken = localStorage.getItem('acessToken')

    return accessToken ? children : <Navigate to='/' replace />
}

export default PrivateRoute