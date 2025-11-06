import React from 'react';
import Person from './Components/Person';
import 'bootstrap/dist/css/bootstrap.min.css';

const App = () => {
    const contacts = [
        { name: 'John', lastName: 'Smith', number: '555-1234', id: 1 },
        { name: 'Mary', lastName: 'Johnson', number: '555-2345', id: 2 },
        { name: 'Michael', lastName: 'Williams', number: '555-3456', id: 3 },
        { name: 'Jennifer', lastName: 'Jones', number: '555-4567', id: 4 },
        { name: 'David', lastName: 'Miller', number: '555-5678', id: 5 },
        { name: 'Christopher', lastName: 'Davis', number: '555-6789', id: 6 },
        { name: 'Matthew', lastName: 'Garcia', number: '555-7890', id: 7 },
        { name: 'Jessica', lastName: 'Rodriguez', number: '555-8901', id: 8 },
        { name: 'Ashley', lastName: 'Martinez', number: '555-9012', id: 9 },
        { name: 'Joshua', lastName: 'Hernandez', number: '555-0123', id: 10 },
        { name: 'Amanda', lastName: 'Lopez', number: '555-1234', id: 11 },
        { name: 'Daniel', lastName: 'Gonzales', number: '555-2345', id: 12 }
    ];
    return (
        <div className="container">
            <h1 className='text-center my-3'>Rubrica dei miei contatti</h1>
            <div className='row row-cols-3 justify-content-center align-items-center g-3'>
                {contacts.map(({ name, lastName, number, id }) => {
                    return <Person
                        key={id}
                        name={name}
                        lastName={lastName}
                        number={number}
                    />
                })}
            </div>
        </div>
    );
}

export default App;