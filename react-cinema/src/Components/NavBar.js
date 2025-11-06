import React, { useContext } from 'react';
import { MovieContext } from './Cards';

const NavBar = () => {
  const { setSearchTerm } = useContext(MovieContext);

  //? 2. La funzione handleSearch viene chiamata ogni volta che l'utente modifica l'input. Questa funzione estrae il valore corrente dell'input (cioè, il termine di ricerca dell'utente) e lo passa alla funzione setSearchTerm.
  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  }; //? 3. setSearchTerm è una funzione dello stato di React (proveniente da un useState nel componente padre) che aggiorna il valore di searchTerm nel MovieContext.

  return (
    <>
      <nav className="navbar bg-body-tertiary">
        <div className="container-fluid">
          <a className="navbar-brand app-title">Cinema App</a>
          <form className="d-flex" role="search">
            <input className="form-control me-2" type="search" placeholder="Search movies or series..." aria-label="Search" onChange={handleSearch} />{/* 1. L'utente digita qualcosa nell'input di ricerca presente nel componente NavBar. */}
            <button className="btn btn-outline-success" type="submit">Search</button>
          </form>
        </div>
      </nav>
    </>
  );
}

export default NavBar;