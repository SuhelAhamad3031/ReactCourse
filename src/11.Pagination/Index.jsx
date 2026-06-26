import React,{useState} from 'react'
import Data from './data.json'


const App = () => {
     const recordsPerPage =10;
     const TotalPage =Math.ceil(Data.length/recordsPerPage)
     const [currentPage,SetCurrentPage]=useState(1)

     function getRecords(){
        const startIndex = (currentPage-1)*recordsPerPage
        const EndIndex = startIndex + recordsPerPage
        return Data.slice(startIndex,EndIndex)
     }

     function handlePrev(){
        SetCurrentPage(currentPage-1)
     }

     function handleNext(){
        SetCurrentPage(currentPage+1)
     }
  return (
    <div>
        <table border={1} cellPadding={10} cellSpacing={0}>
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>City</th>
                </tr>
            </thead>
            <tbody>
            {getRecords().map((item,index)=>{
                return(
                    <tr>
                        <td>{item.id}</td>
                        <td>{item.name}</td>
                        <td>{item.email}</td>
                        <td>{item.city}</td>
                    </tr>
                )
            })}
            </tbody>
        </table>
         <button  disabled={currentPage===1} onClick={handlePrev}>Prev</button>
         <span>{currentPage}/{TotalPage}</span>
         <button disabled={currentPage===TotalPage} onClick={handleNext}>Next</button>
    </div>
  )
}

export default App