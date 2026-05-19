import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const isApplyPage = location.pathname === '/apply';

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-3">
              <div className="h-12 w-12 bg-uniboRed rounded-sm flex items-center justify-center text-white font-serif font-bold text-xl relative overflow-hidden">
                <div className="absolute inset-0 bg-black opacity-10 transform -rotate-45"></div>
                UNIBO
              </div>
              <div className="flex flex-col">
                <span className="text-uniboRed font-bold text-lg leading-tight uppercase tracking-wide font-serif">ALMA MATER STUDIORUM</span>
                <span className="text-gray-800 text-sm font-medium tracking-wider">UNIVERSITÀ DI BOLOGNA</span>
              </div>
            </Link>
          </div>
          <div>
            {isApplyPage ? (
              <Link 
                to="/" 
                className="inline-flex items-center gap-2 px-6 py-2 border border-gray-300 text-sm font-bold uppercase rounded-full shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-uniboRed transition-all duration-300 transform hover:scale-105"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                Back to Home
              </Link>
            ) : (
              <Link 
                to="/admin" 
                className="inline-flex items-center px-6 py-2 border border-transparent text-sm font-bold uppercase rounded-full shadow-sm text-white bg-uniboRed hover:bg-uniboDarkRed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-uniboRed transition-all duration-300 transform hover:scale-105"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
