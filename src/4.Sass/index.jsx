import React from 'react'
import './index.scss'

function index() {
  return (
    <div className='Sass'>
        <form>
            <h1 className='Saas-from-title'>Registration Form</h1>
            <br />
            <input type="text" placeholder='Username' required />
            <br />
            <input type="email" placeholder='Email' required />
            <br />
            <input type="password"  placeholder='Passward' required />
            <br />
            <button>submit</button>
        </form>
    </div>
  )
}

export default index