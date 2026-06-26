import React from 'react'
import './index.scss'


const index = ({handleNext,handlePrev,currentPage}) => {

  return (
    <div className='pagination'>
    <button onClick={handlePrev}>Prev</button>
		<span>{currentPage}</span>
		<button onClick={handleNext}>Next</button>
    </div>
  )
}

export default index