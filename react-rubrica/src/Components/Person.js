import React from 'react';

const Person = ({ name, lastName, number }) => {
    return (
        <div className="col">
            <div className="card text-bg-white mb-3 border-dark h-100">
                <div className="card-body">
                    <h4 className="card-title">Full Name: {`${name} ${lastName}`}</h4>
                    <p className="card-text">Cell Number: {number}</p>
                </div>
            </div>
        </div>
    );
}

export default Person;