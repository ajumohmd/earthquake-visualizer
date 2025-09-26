import React from "react";

function Header() {
  return (
     <header className="bg-sky-500 text-white p-4 flex space-x-4 sticky top-0 z-50">
     




      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between">
        <h1 className="text-2xl font-bold mb-2 sm:mb-0">🌍 Earthquake Visualizer</h1>
        <nav className="space-x-4 flex flex-wrap justify-center">
          <a href="#filters" className="hover:text-yellow-300 active:text-yellow-500 transition-colors">Filters</a>
          <a href="#map" className="hover:text-yellow-300 active:text-yellow-500 transition-colors">Map</a>
          <a href="#charts" className="hover:text-yellow-300 active:text-yellow-500 transition-colors">Charts</a>
          <a href="#list" className="hover:text-yellow-300 active:text-yellow-500 transition-colors">List</a>
          <a href="#footer" className="hover:text-yellow-300 active:text-yellow-500 transition-colors">Info</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
