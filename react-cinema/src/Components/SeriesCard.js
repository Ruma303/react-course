import React from 'react';

const SeriesCard = ({ movie }) => {
    return (
        <div className="card" key={movie.imdbID} style={{
            width: '18rem',
            height: '28rem'
            }}>
            <img src={movie.Poster} alt={movie.Title}
                className="card-img-top" />
            <div className="card-body">
                <h5 className="card-text">{movie.Title}</h5>
                <p className="card-text">Year: {movie.Year}</p>
            </div>
        </div>
    )
}

export default SeriesCard;