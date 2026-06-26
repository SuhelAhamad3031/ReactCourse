import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './16.ReactRouter/Home'
import About from './16.ReactRouter/About'
import Contact from './16.ReactRouter/Contact'
import Navbar from './16.ReactRouter/Navbar'

const App = () => {
  return (
	<div>
		<BrowserRouter>
		 <Navbar/>
		  <Routes>
			<Route path='/' element={<Home/>}/>
			<Route path='/about' element={<About/>}/>
			<Route path='/contact' element={<Contact/>}/>
			<Route path='*' element={<h1>Page Not Found</h1>}/>
		  </Routes>
		</BrowserRouter>
	</div>
  )
}

export default App