import React from 'react'
import './style.less'

function index() {
    return (
        <div className='footer'>
            <h3>Download Apps</h3>
            <div className="img">
                <img className='google-img' src="./src/assets/Google play.png" alt="" />
                <img className='apple-img' src="./src/assets/Apple store.png" alt="" />
            </div>

            <div className="footer-nav-sec">
                <div>
                    <h4>Explore More</h4>
                    <ul>
                        <li><a href=""><h6>Trending Movies</h6></a></li>
                        <li><a href=""><h6>Popular Movies</h6></a></li>
                        <li><a href=""><h6>Upcoming Movies</h6></a></li>
                        <li><a href=""><h6>Marvel Movies</h6></a></li>
                        <li><a href=""><h6>DC Movies</h6></a></li>
                    </ul>
                </div>
                <div>
                    <h4>Web Series</h4>
                    <ul>
                        <li><a href=""><h6>Money Heist</h6></a></li>
                        <li><a href=""><h6>Game of Thrones</h6></a></li>
                        <li><a href=""><h6>Stranger Things</h6></a></li>
                        <li><a href=""><h6>Breaking Bad</h6></a></li>
                        <li><a href=""><h6>Loki</h6></a></li>
                        <li><a href=""><h6>Wednesday</h6></a></li>
                        <li><a href=""><h6>Squid Game</h6></a></li>
                    </ul>
                </div>
                <div>
                    <h4>Company</h4>
                    <ul>
                        <li><a href=""><h6>About</h6></a></li>
                        <li><a href=""><h6>Partners</h6></a></li>
                        <li><a href=""><h6>Careers</h6></a></li>
                        <li><a href=""><h6>Contact Us</h6></a></li>
                    </ul>
                </div>
            </div>

            <hr />

        </div>
    )
}

export default index