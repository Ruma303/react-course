import { useState, useEffect } from 'react';

function apiFetching() {
    const allData = 'http://www.omdbapi.com/?apikey=';
    const myApiKey = '2aa7b6a4';

    //* URL per tutti i film
    return allData + myApiKey + '&s=movies';

    //? URL finale = http://www.omdbapi.com/?apikey=2aa7b6a4&s=movies
}

export const useFetchMovies = () => { //* Chiamata AJAX per Film
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [errors, setErrors] = useState(null);

    const url = apiFetching(); //* Impostare la dipendenza

    useEffect(() => {
        async function fetchMoviesData() {
            try {
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }
                const data = await response.json();
                setMovie(data);
                setLoading(false);
            } catch (error) {
                setErrors(error);
                setLoading(false);
            }
        }
        fetchMoviesData();
    }, [url]);

    return { movie, loading, errors };
}