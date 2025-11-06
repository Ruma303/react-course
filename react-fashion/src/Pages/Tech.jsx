import React from 'react';
import Images from '../assets/store';

const Tech = () => {
    return (
        <div className='text-center'>
            <h1 className='page-title' id='tech-title'>Tech</h1>
            <div id="carouselExample" className="carousel slide" data-bs-ride="carousel">
                <div className="carousel-inner carousel-images">
                    {Images.tech.map((img, i) => (
                    <div className={`carousel-item ${i === 0 ? 'active' : ''}`} key={i}>
                            <img src={img} className="carousel-img" alt={`tech ${i}`} />
                        </div>
                    ))}
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div>
        </div>
    );
};

export default Tech;