import React, {useContext } from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Pagination from './TMDB/Components/Pagination'
import {MovieContext} from './TMDB/Context/MovieContext'
import Home from './TMDB/Pages/Home'
import Upcoming from './TMDB/Pages/Upcoming'
import Navbar from './TMDB/UiLayouts/Navbar'
import Footer from './TMDB/UiLayouts/Footer'
import MovieDetails from './TMDB/Pages/MovieDetails'
import { fetchMovieDetails } from './TMDB/Services'
import './App.css'


const App = () => {
	
const{data,search,setSearch,handleNext,handlePrev,currentPage}  = useContext(MovieContext)


  return (
	<div className='App'>
		<BrowserRouter>
		<Navbar search={search} setSearch={setSearch}/>
		<Routes>
			<Route path='/' element={<Home data={data} currentPage={currentPage} handleNext={handleNext} handlePrev={handlePrev} />}/>
			<Route path='/upcoming' element={<Upcoming/>}/>
			<Route path='/movie/:id' element={<MovieDetails/>}/>
		</Routes>
		<Footer/>
		</BrowserRouter>
	</div>
  )
}
export default App