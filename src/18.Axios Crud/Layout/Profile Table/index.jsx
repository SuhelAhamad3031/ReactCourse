import React from 'react'
import { Link } from 'react-router-dom'
import Button from '../../Components/Button'
import './index.css'

const index = ({data,handleDelete,search}) => {
  return (
    <table border={'1'}>
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {
            data.filter((item,index)=>item.name.toLowerCase().includes(search.toLowerCase())).map((item,index)=>{
              return(
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>{item.email}</td>
                  <td>
                    <Link to={`/edit/${item.id}`}><Button text={'Edit'}></Button></Link>
                    <Button text={"Delete"} onClick={()=>handleDelete(item.id)} ></Button>
                    <Button text={'Read'}></Button>
                  </td>
                </tr>
              )
            })
          }
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={'5'}>@ copy write Sudesh Gowda</td>
          </tr>
        </tfoot>
      </table>
  )
}

export default index