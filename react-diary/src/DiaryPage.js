import React from 'react';

const DiaryPage = ({ entry, editRow }) => {
  return (
    <div className="entry">
      <h2>{entry.title}</h2>
      <p>{entry.date}</p>
      <p>{entry.text}</p>
      <button onClick={() => editRow(entry)}
        className='btn btn-warning'>Edit</button>
    </div>
  );
};

export default DiaryPage;