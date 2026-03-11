import React from "react";
import { Link, NavLink } from "react-router-dom";
import logo from '../logo.jpg';

function Header() {
    return (
        <>
            <nav className="bg-slate-50 shadow-sm w-full max-w-full border-b border-gray-200 sticky top-0 z-50 overflow-x-hidden">
                <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-12 md:h-16 ">
                    
                    <div className="flex items-center shrink-0">
                        <img src={logo} alt="Brand Logo" className="h-6 md:h-8 w-auto rounded" />
                        <span className="text-gray-900 font-bold text-sm md:text-lg ml-2">MyApp</span>
                    </div>

                    <div className="flex items-center gap-0.5 md:gap-4 min-w-0">
                        <NavLink 
                            to="/" 
                            end 
                            className={({ isActive }) => `px-1 md:px-4 py-1.5 rounded-md transition no-underline text-sm md:text-base 
                            ${isActive ? "text-blue-600 bg-blue-50" : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"}`}
                        >
                            Home
                        </NavLink>

                        <NavLink 
                            to="/gallery" 
                            className={({ isActive }) => `px-1 md:px-4 py-1.5 rounded-md transition no-underline text-sm md:text-base 
                            ${isActive ? "text-blue-600 bg-blue-50" : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"}`}
                        >
                            Gallery
                        </NavLink>

                        <NavLink 
                            to="/about" 
                            className={({ isActive }) => `px-1 md:px-4 py-1.5 rounded-md transition no-underline text-sm md:text-base 
                            ${isActive ? "text-blue-600 bg-blue-50" : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"}`}
                        >
                            About
                        </NavLink>

                        <NavLink 
                            to="/contact" 
                            className={({ isActive }) => `px-1 md:px-4 py-1.5 rounded-md transition no-underline text-sm md:text-base 
                            ${isActive ? "text-blue-600 bg-blue-50" : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"}`}
                        >
                            Contact
                        </NavLink>
                    </div>
                </div>
            </nav>
        </>
    );
}

export default Header;