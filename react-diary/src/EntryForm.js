import React, { useState, useEffect } from 'react';

//* Il componente EntryForm riceve tre props: addEntry(), currentEntry() e updateEntry(). Queste funzioni vengono passate dal componente padre App e vengono utilizzate per modificare lo stato delle voci del diario.
const EntryForm = ({ addEntry, currentEntry, updateEntry }) => {
    const initialFormState = { id: null, title: '', date: '', text: '' };
    const [entry, setEntry] = useState(initialFormState); //* Viene utilizzato per creare una variabile di stato locale entry che rappresenta la voce del diario attualmente in fase di modifica nel modulo.

    //* In questo caso, useEffect viene utilizzato per aggiornare la voce del diario nel modulo ogni volta che currentEntry() cambia. Se currentEntry.id è diverso da null, allora currentEntry() viene impostato come entry. Questo significa che quando un utente seleziona una voce da modificare, quella voce viene caricata nel modulo.
    useEffect(() => {
        if (currentEntry.id !== null) {
            setEntry(currentEntry);
        }
    }, [currentEntry]);

    //* Funzione che viene chiamata ogni volta che l'utente cambia il valore di uno degli input del modulo. Prende l'evento come argomento e usa il nome e il valore dell'input per aggiornare la proprietà corrispondente in entry.
    const handleInputChange = (event) => {
        const { name, value } = event.target;
        setEntry({ ...entry, [name]: value }); //* Questa è una funzionalità che permette di definire dinamicamente le proprietà di un oggetto. In questo caso, [name]: value aggiungerà una nuova proprietà all'oggetto con il nome specificato dalla variabile name e il valore specificato dalla variabile value.
    };

    //* Funzione che viene chiamata ogni volta che l'utente cambia il valore di uno degli input del modulo. Prende l'evento come argomento e usa il nome e il valore dell'input per aggiornare la proprietà corrispondente in entry.
    const handleSubmit = (event) => {
        event.preventDefault();
        if (!entry.title || !entry.date || !entry.text) return; //* Se non ci sono modifiche, esci dalla funzione, altrimenti, prosegui per il prossimo if.
        if (entry.id === null) {
            addEntry(entry);
        } else {
            updateEntry(entry);
        }
        setEntry(initialFormState);
    };

    return (
        <form onSubmit={handleSubmit} className='d-flex flex-column'>
            <label className='fs-5 fw-semibold'>Title</label>
            <input type="text" name="title" value={entry.title} onChange={handleInputChange} />
            <label className='fs-5 fw-semibold'>Date</label>
            <input type="date" name="date" value={entry.date} onChange={handleInputChange} />
            <label className='fs-5 fw-semibold'>Text</label>
            <textarea name="text" value={entry.text} onChange={handleInputChange} />
            <button type="submit" className={`btn btn-primary mt-3 ${entry.id ? 'btn-warning' : 'btn-primary'}`}>
                {entry.id ? 'Update' : 'Add'} Page</button>
        </form>
    );
};

export default EntryForm;