import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Login from './Login'
import Signup from './Signup'
import Home from './Home'
import PrivateRoute from './PrivateRoute'

const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/login' element={<Login/>}/>
        <Route path='/' element={<Signup/>}/>
        <Route path='/home' element={
            <PrivateRoute>
				<Home/>
			</PrivateRoute>
        }/>
        <Route path='*' element={<h1>404 Error</h1>}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App