import React, { useState } from 'react';
import { useFetchMovies } from './API/FetchingComponent.js';
import Cards, { MovieContext } from './Components/Cards';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import NavBar from './Components/NavBar.js';

function App() {
    const { movie, loading, errors } = useFetchMovies();
    const [searchTerm, setSearchTerm] = useState('');

    return (
        //? Utilizziamo MovieContext.Provider per passare i valori desiderati. In questo caso, movie, loading, errors, searchTerm e setSearchTerm sono passati come valori del contesto. Questi valori sono ora accessibili a tutti i componenti figli di MovieContext.Provider.
        <MovieContext.Provider value={{ movie, loading, errors, searchTerm, setSearchTerm }}>
            <NavBar />
            <div className="App container-fluid px-4 py-3">
                <Cards />  {/* 4. L'aggiornamento del valore di searchTerm causa la ri-renderizzazione dei componenti che dipendono da esso. In questo caso, il componente Cards è dipendente da searchTerm. */}
            </div>
        </MovieContext.Provider>
    );
}

export default App;