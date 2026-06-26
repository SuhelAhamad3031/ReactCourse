import React, { useEffect, useState } from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import ProfileTable from './Layout/Profile Table'
import Navbar from './Layout/Navbar'
import Create from './Pages/Create'
import Edit from './Pages/Edit'
import axios from 'axios'

const App = () => {
  const[data,setData] = useState([])
  const[search,setSearch] = useState("")


  useEffect(()=>{
    axios.get('http://localhost:3000/users')
    .then(res=>setData(res.data))
  })


  function handleDelete(id){
    axios.delete(`http://localhost:3000/users/${id}`)
    alert("You Sucessfully Deleted Data")
  }


  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={
          <>
              <Navbar search={search} setSearch={setSearch}/>
              <ProfileTable search={search} handleDelete={handleDelete} data={data}/>
          </>
        }/>
        <Route path='/create' element={<Create/>}/>
        <Route path='/edit/:id' element={<Edit/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App