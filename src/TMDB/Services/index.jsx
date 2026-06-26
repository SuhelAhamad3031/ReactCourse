import axios from 'axios'

const baseUrl = 'https://api.themoviedb.org/3'
const api_key = import.meta.env.VITE_API_KEY

export async function fetchPopularMovies({page}){
    const response =  await axios.get(`${baseUrl}/movie/popular`,{
        params:{
            api_key:api_key,
            page:page,
        }
     })
     return response.data.results
}



export async function fetchUpcoming({page}){
    const response =  await axios.get(`${baseUrl}/movie/upcoming`,{
        params:{
            api_key:api_key,
            page:page
        }
     })
     return response.data.results
}

export async function fetchSearchMovie({page,search}){
    const response =  await axios.get(`${baseUrl}/search/movie`,{
        params:{
            api_key:api_key,
            page:page,
            query:search
        }
     })
     return response.data.results
}


export async function fetchMovieDetails({id}){
    const response =  await axios.get(`${baseUrl}/movie/${id}`,{
        params:{
            api_key:api_key,
        }
     })
     return response.data
}

export async function fetchMovieTrailer({id}){
    const response =  await axios.get(`${baseUrl}/movie/${id}/videos`,{
        params:{
            api_key:api_key,
        }
     })
     return response.data.results[0]
}


export async function fetchMovieCast({id}){
    const response =  await axios.get(`${baseUrl}/movie/${id}/credits`,{
        params:{
            api_key:api_key,
        }
     })
     return response.data.cast.slice(0,6)
}