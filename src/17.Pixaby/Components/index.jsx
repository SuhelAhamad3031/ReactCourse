import React, { useEffect, useState } from 'react';
import Navbar from './Layout/Navbar'
import Footer from './Layout/Footer';
import Card from './Layout/Card'
import './index.css'

const App = () => {
  const [data, setData] = useState([]);
  const[search,setSearch] = useState('')
  const[page,setPage] = useState(1)

  console.log(search);
  

  useEffect(() => {
    fetch(
      `https://pixabay.com/api/?key=56242302-95f8e9277effd8852741d661a&q=${search}&image_type=photo&page=${page}&per_page=15`
    )
      .then((res) => res.json())
      .then((d) => setData(d.hits));
  },[search,page]); 

  function handleNext(){
    setPage(page+1)
  }

  function handlePrevious(){
    setPage(page-1)
  }

  return (
	<div className='App'>
	<Navbar search={search} setSearch={setSearch}/>
	<Card data={data}/>
  <div className='pagination'>
    <button onClick={handlePrevious}>prev</button>
    <span>{page}</span>
    <button onClick={handleNext}>Next</button>
  </div>
	<Footer/>
	</div>
  );
};

export default App;