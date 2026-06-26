import React, { createContext, useState, useEffect } from 'react';
import useDebounce from '../hooks/useDebounce';
import { fetchPopularMovies, fetchSearchMovie } from '../Services';

export const MovieContext = createContext();

const MovieProvider = ({ children }) => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState('');
  const[currentPage,setCurrentPage] = useState(1)  

  const { debouncevalue } = useDebounce({ search });

  function handleNext(){
		setCurrentPage((prev)=>prev+1)
	}

	function handlePrev(){
		setCurrentPage((prev)=>prev-1)
	}

  

  useEffect(() => {
    if (debouncevalue === '') {
      fetchPopularMovies({ page: currentPage })
        .then(res => setData(res));
    } else {
      fetchSearchMovie({
        page: currentPage,
        search: debouncevalue
      }).then(res => setData(res));
    }
  }, [debouncevalue, currentPage]);

  return (
    <MovieContext.Provider
      value={{
        data,
        search,
        setSearch,
        debouncevalue,
        currentPage,
        handleNext,
        handlePrev
      }}
    >
      {children}
    </MovieContext.Provider>
  );
};

export default MovieProvider;