import React from 'react'
import './style.scss'


function index() {
    return (
        <nav className='nav'>
            <div className='nav-content'>
                <h1>MOVIES</h1>
                <ul>
                    <li><a href="#hero">Hero</a></li>
                    <li><a href="#cards">Cards</a></li>
                </ul>
                <div className="search">
                    <i className="fa-solid fa-magnifying-glass"></i>
                    <input type="text" placeholder='Search Trending Movies' />
                </div>
                <button>Get Started</button>
            </div>
        </nav>
    )
}

export default index