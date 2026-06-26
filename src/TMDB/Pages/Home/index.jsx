import React from 'react'
import { Card, CardTitle, CardImage, CardDescription } from '../../Components/Card'
import Pagination from '../../Components/Pagination'
import { Link } from 'react-router-dom'

const Index = ({ data, currentPage, handleNext, handlePrev }) => {
  return (
    <div className='Home'>
      <div className='Card-mainContainer'>
        {data.map((item) => (
          <Card key={item.id}>
            <Link to={`/movie/${item.id}`}>
              <CardImage
                src={`https://image.tmdb.org/t/p/original/${item.poster_path}`}
              />
            </Link>

            <CardTitle title={item.original_title} />
            <CardDescription
              description={item.overview.slice(0, 100)}
            />
          </Card>
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        handleNext={handleNext}
        handlePrev={handlePrev}
      />
    </div>
  )
}

export default Index