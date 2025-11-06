import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBriefcase,
  faGraduationCap,
  faUserTie,
  faAddressCard,
} from '@fortawesome/free-solid-svg-icons';
import './CurriculumVitae.css';

function CurriculumVitae() {
  return (
    <div className="cv-container">
      <div className="header">
        <FontAwesomeIcon
          icon={faAddressCard}
          className="profile-image"
          size="5x"
        />
        <h1 className="name">Mario Rossi</h1>
      </div>
      <section className="experience">
        <h2>
          <FontAwesomeIcon icon={faBriefcase} /> Esperienza
        </h2>
        <ul>
          <li>
            <h3>Sviluppatore Frontend</h3>
            <p>ABC Corporation</p>
            <p>2019 - Presente</p>
          </li>
          <li>
            <h3>Web Designer</h3>
            <p>XYZ Studio</p>
            <p>2017 - 2019</p>
          </li>
        </ul>
      </section>
      <section className="skills">
        <h2>
          <FontAwesomeIcon icon={faUserTie} /> Competenze
        </h2>
        <ul>
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>React</li>
        </ul>
      </section>
      <section className="education">
        <h2>
          <FontAwesomeIcon icon={faGraduationCap} /> Istruzione
        </h2>
        <ul>
          <li>
            <h3>Laurea in Informatica</h3>
            <p>Università di Pisa</p>
            <p>2014 - 2017</p>
          </li>
        </ul>
      </section>
    </div>
  );
}

export default CurriculumVitae;