import React from 'react'
import './style.scss'

function index() {
  return (
    <div id='home'>
        <div className="hero-sec">
            <h2>Discover Movies That Match Your Mood</h2>
            <h5>Explore the latest blockbusters, trending hits, timeless classics, and hidden gems — all in one place. Search, browse, and enjoy detailed information about your favorite movies anytime.</h5>

            <div>
                <button className='watch-btn'><i className="fa-solid fa-play"></i> Watch</button>
                <button className='buy-btn'><i className="fa-solid fa-crown"></i> Buy Plan</button>
            </div>
        </div>
        <img src="./public/hero-bg.png" alt="" />
    </div>
  )
}

export default index