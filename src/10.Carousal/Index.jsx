import React, { useState } from 'react'
import './index.css'

const App = () => {
  const images=[
    'https://akamaividz2.zee5.com/image/upload/w_1188,h_475,c_scale,f_avif,q_auto:eco/resources/0-0-2z5975606/cover/1920x7702550a421cb60434fb78288b7c1045702b311260553174074b52b40a12ebc20904cecaced1ab64928ae540cdb32fddd27.jpg',
    'https://akamaividz2.zee5.com/image/upload/w_1188,h_475,c_scale,f_avif,q_auto:eco/resources/0-0-1z5954042/cover/1920x7709a63baefe9984c6dba119fdcb7674857b8e6f4ea76d3478ba8a265bbd61b65b3.jpg',
    'https://akamaividz2.zee5.com/image/upload/w_1188,h_475,c_scale,f_avif,q_auto:eco/resources/0-101-10z5975610/cover/1920x77014ffbf5fdb3c3499eb14f5f8d8bea989f.jpg',
    'https://akamaividz2.zee5.com/image/upload/w_1188,h_475,c_scale,f_avif,q_auto:eco/resources/0-6-4z5910244/cover/1920x7702f30f3970e4e4f9a86b80ed7ca54e989a529c3faba714118a354db406c306332.jpg']
    
    const[currentIndex,setcurrentIndex] =useState(0)

    function handleNext(){
      setcurrentIndex((currentIndex+1)%images.length)
    }

    function handlePrev(){
      setcurrentIndex(((currentIndex - 1)+images.length)%images.length)
    }

  return (
    <div className='App'>
      <button onClick={handlePrev}>Prev</button>
      <img src={images[currentIndex]}/>
      <button onClick={handleNext}>Next</button>
    </div>
  )
}

export default App