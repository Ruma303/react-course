import React, { useState } from 'react';
import EntryForm from './EntryForm';
import DiaryPage from './DiaryPage';
import 'bootstrap/dist/css/bootstrap.min.css';

const App = () => {
    const initialFormState = { id: null, title: '', date: '', text: '' };
    const [entries, setEntries] = useState([]); //* Array che contiene tutte le pagine del diario.
    const [currentEntry, setCurrentEntry] = useState(initialFormState); //* É un oggetto che contiene la voce del diario attualmente selezionata per la modifica.


    //* Funzione che prende una voce del diario come argomento, assegna un id univoco ad essa e aggiorna lo stato entries aggiungendo la nuova voce.
    const addEntry = (entry) => {
        entry.id = entries.length + 1;
        setEntries([...entries, entry]);
    };

    //* Funzione che prende una voce del diario come argomento e la imposta come currentEntry, indicando che questa voce è quella che l'utente vuole modificare.
    const editRow = (entry) => {
        setCurrentEntry({ id: entry.id, title: entry.title, date: entry.date, text: entry.text });
    };

    //* Funzione che prende una voce del diario aggiornata come argomento, trova la voce corrispondente in entries e la sostituisce con la voce aggiornata.
    const updateEntry = (updatedEntry) => {
        setEntries(entries.map((entry) => (entry.id === updatedEntry.id ? updatedEntry : entry)));
        setCurrentEntry(initialFormState); //* Poi, resetta currentEntry allo initialFormState, indicando che non ci sono più voci selezionate per la modifica.
    };

    return (
        <div className="container">
            <h1 className='text-center fw-bold'>My Diary App</h1>
            <div className="flex-row">
                <div className="flex-large">
                    {/* //* Componente che gestisce la creazione e la modifica delle voci del diario. Riceve addEntry(), currentEntry() e updateEntry() come props, che usa per svolgere queste operazioni. */}
                    <EntryForm addEntry={addEntry} currentEntry={currentEntry} updateEntry={updateEntry} />
                </div>

                <div className="flex-large">
                    {/* //*La lista di DiaryPage è creata mappando ogni voce in entries a un componente DiaryPage. Ogni DiaryPage riceve una voce del diario e la funzione editRow() come props. */}
                    {entries.map((entry) => (
                        <DiaryPage key={entry.id} entry={entry} editRow={editRow} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default App;