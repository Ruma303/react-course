import React from 'react';

const CharacterCard = ({name, species, gender, image}) => {

  return (
    <div className='character-card'>
      <h2>{name}</h2>
      <img src={image} />
      <h3>Species: {species}</h3>
      <h4>Gender: {gender}</h4>
    </div>
  )
}
export default CharacterCard;