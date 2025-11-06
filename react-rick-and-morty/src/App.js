import './App.css'
import React, { useState, useEffect } from 'react';
import CharacterCard from './CharacterCard';

function App() {
  const [characters, setCharacters] = useState([]);

  useEffect(() => { // % Chiamata API
    const fetchAPI = async () => {
      const charactersJSON = await fetch('https://rickandmortyapi.com/api/character');
      const characters = await charactersJSON.json();
      setCharacters(characters.results);
    };

    fetchAPI();
  }, []);

  return (
    <div className="App">
        <h1 id="page-title">Rick and Morty</h1>
        <div id="cards-container">

        {characters.map(({id, name, species, gender, image}) => (
            <CharacterCard
            key={id}
            name={name}
            species={species}
            gender={gender}
            image={image}
            />
            ))}
        </div>
    </div>
  );
}

export default App;

