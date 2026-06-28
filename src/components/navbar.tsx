import React from 'react';

const Navbar = () => {
  return (
    <nav className="p-4 bg-background border-b border-gray-800">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">Muhammad Hassan Siddiqui</h1>
        {/* Navigation links will go here */}
        <div className="space-x-4">
          <a href="#" className="hover:text-primary">Home</a>
          <a href="#" className="hover:text-primary">About</a>
          {/* ... other links */}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
