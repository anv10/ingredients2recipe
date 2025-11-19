import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-secondary/95 backdrop-blur-sm border-b border-primary-light shadow-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-3xl">🐝</span>
            <h1 className="text-2xl font-bold">
              <span className="text-accent-coral">Bite</span>
              <span className="text-accent-orange">Buzz</span>
            </h1>
          </Link>
          <div className="flex items-center space-x-6">
            <Link 
              to="/" 
              className={`text-neutral-700 hover:text-accent-coral transition font-medium ${
                location.pathname === '/' ? 'text-accent-coral font-bold' : ''
              }`}
            >
              Home
            </Link>
            <Link 
              to="/my-recipes" 
              className={`text-neutral-700 hover:text-accent-coral transition font-medium ${
                location.pathname === '/my-recipes' ? 'text-accent-coral font-bold' : ''
              }`}
            >
              My Recipes
            </Link>
            <Link 
              to="/shopping-list" 
              className={`bg-accent-coral hover:bg-accent-orange text-white px-5 py-2 rounded-full transition shadow-soft font-medium ${
                location.pathname === '/shopping-list' ? 'ring-2 ring-white ring-offset-2' : ''
              }`}
            >
              🛒 Shopping List
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
