import React from 'react'
import "@fontsource/poppins/600.css";
import "./Navbar.css"
import OliveLogo from "./OliveLogo";

const ChevronDown = () => (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
)

const Navbar = () => {
    return (
        <nav className="navbar">
            <OliveLogo className="logo" />

            <ul className="navLinks">
                <li className="navItem">
                    <a href="#" className="navLink"> Solutions <ChevronDown /></a>
                </li>

                <li className="navItem">
                    <a href="#" className="navLink"> Features </a>
                </li>

                <li className="navItem">
                    <a href="#" className="navLink"> Pricing </a>
                </li>

                <li className="navItem">
                    <a href="#" className="navLink"> Blog <ChevronDown /></a>
                </li>

                <li className="navItem">
                    <a href="#" className="navLink"> Restaurants </a>
                </li>

                <li className="navItem">
                    <a href="#" className="navLink"> Food <ChevronDown /></a>
                </li>
            </ul>

            <div className="navActions">
                <a className="sign-in" href="#">Sign in</a>

                <a className="get-olive" href="#" target="_blank">
                    Get Olive
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14"></path>
                        <path d="M13 6l6 6-6 6"></path>
                    </svg>
                </a>
            </div>
        </nav>
    )
}

export default Navbar 
