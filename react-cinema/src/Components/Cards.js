import React, { useContext, createContext, useMemo } from 'react';
import MovieCard from './MovieCard';
import SeriesCard from './SeriesCard';

export const MovieContext = createContext(); //* Creazione contesto.
//? MovieContext è stato creato per condividere le informazioni sui film e il termine di ricerca tra i componenti NavBar e Cards.

const Cards = () => {
    const { movie, loading, errors, searchTerm } = useContext(MovieContext);
    //? Utilizziamo useContext(MovieContext) per accedere ai valori del contesto dai componenti figli. In questo caso, Cards accede ai valori del contesto. Molto simile a come faremmo con le props.

    //? 5. useMemo viene utilizzato per filtrare i film e le serie in base al termine di ricerca. Poiché searchTerm è stato modificato, useMemo ri-computerà i film e le serie filtrati.
    const movies = useMemo(() =>
        movie?.Search.filter((item) => item.Type === 'movie' && item.Title.includes(searchTerm)),  //* Optional chaining: movie? verifica se movie esiste e non è null o undefined.
        [movie, searchTerm]
    );

    const series = useMemo(() =>
        movie?.Search.filter((item) => item.Type === 'series' && item.Title.includes(searchTerm)),
        [movie, searchTerm]
    );


    //? 6. Questo processo risulta in un aggiornamento del componente Cards con i film e le serie filtrati in base al termine di ricerca dell'utente.
    return (
        <>
            {!loading && !errors && movie &&
                <>
                    {movies.length > 0 &&
                        <div className='movies-container'>
                            <h1 className='fw-1'>Movie List</h1>
                            <ul className='d-flex flex-wrap justify-content-center align-items-center gap-3'>
                                {movies.map((movie) => (
                                    <li key={movie.imdbID}>
                                        <MovieCard movie={movie} />
                                    </li>
                                ))}
                            </ul>
                        </div>
                    }
                    {series.length > 0 &&
                        <div className='series-container'>
                            <h1 className='fw-1'>Series List</h1>
                            <ul className='d-flex flex-wrap justify-content-center align-items-center gap-3'>
                                {series.map((movie) => (
                                    <li key={movie.imdbID}>
                                        <SeriesCard movie={movie} />
                                    </li>
                                ))}
                            </ul>
                        </div>
                    }
                </>
            }
        </>
    )
}

export default Cards;