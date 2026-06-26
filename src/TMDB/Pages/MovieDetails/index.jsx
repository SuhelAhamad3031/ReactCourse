import React,{useState,useEffect} from 'react'
import YouTube from 'react-youtube';
import { useParams } from 'react-router-dom'
import { fetchMovieCast, fetchMovieDetails, fetchMovieTrailer } from '../../Services'
import {formatDate} from '../../utils/formatDate'
import Modal from '../../Components/Modal'
import useModal from '../../hooks/useModal'
import './index.scss'

const index = () => {
    const {id} = useParams()
    const[sepecificMovie,setSpecificMovie] = useState("")
    const[trailer,setTrailer] = useState({})
    const[cast,setCast] = useState([])
    const {isOpen, handleOpen, handleClose,handleToggle} = useModal()
    
 useEffect(() => {
  async function fetchData() {
    try {
      const [movieDetails, trailerData, castData] = await Promise.all([
        fetchMovieDetails({ id }),
        fetchMovieTrailer({ id }),
        fetchMovieCast({ id })
      ]);

      setSpecificMovie(movieDetails);
      setTrailer(trailerData);
      setCast(castData);
    } catch (error) {
      console.error("Error fetching movie data:", error);
    }
  };

  fetchData();
}, [id]);
    
  return (
    <div className='movieDetails'>
        <img className='details-img' src={`https://image.tmdb.org/t/p/original/${sepecificMovie.backdrop_path}`}/>
        <div className='details-title'>{sepecificMovie.original_title}</div>
        <div className='details-overview'>{sepecificMovie.overview}</div>
        <div className='details-date'>{formatDate(sepecificMovie.release_date)}</div>
        <button onClick={handleOpen}>Watch Trailer</button>

        <div className='cast-details'>
          {
          cast.map((item,index)=>{
            return(
              <img className='cast-img' key={item.id} src={`https://image.tmdb.org/t/p/original/${item.profile_path}`}/>
            )
          })
        }
        </div>



     {isOpen  && <Modal isOpen={isOpen} onClose={handleClose} title={"Watch Trailer"}>
      <YouTube videoId={trailer.key}/>
      </Modal>}

    </div>
  )
}

export default index