import React from 'react'
import './style.less'

function index() {

    
    async function cardFun(){
        let reply = await fetch("https://api.themoviedb.org/3/movie/popular?api_key=a3827c50f70b1109926e65e95181634b")
        let data = await reply.json()
        let finalData = data.results
        let cards = document.querySelector("#card-sec");

        finalData.map((item, index)=>{
            cards.innerHTML += `
                <div class="cards">
                    <div class="card-details">
                        <h4>${item.title}</h4>
                        <h5>Rating: ${item.vote_average}</h5>
                    </div>
                    <img src="https://image.tmdb.org/t/p/w1280${item.backdrop_path}"
                </div>
            `
        }) 
    }

    cardFun();

  return (
    <div id='cards'>
        <h2>Popular Movies</h2>
        <div className="cards-container" id='card-sec'>

        </div>

    </div>
  )
}

export default index