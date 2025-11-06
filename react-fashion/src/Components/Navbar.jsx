import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-sm bg-body-tertiary">
            <div className="container-fluid">
                <ul className="navbar-nav mx-auto">
                    <li className="nav-item">
                        <NavLink className="nav-link" to="/">Fashion</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link" to="/man">Man</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link" to="/woman">Woman</NavLink>
                    </li>
                </ul>
            </div>
        </nav>
    )
}

export default Navbar;