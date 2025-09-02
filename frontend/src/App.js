import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import SearchResults from './components/SearchResults';
import Projects from './components/Projects';
import Partners from './components/Partners';
import Games from './components/Games';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Toaster } from './components/ui/toaster';
import { searchItems } from './data/mock';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);

  const handleSearch = (query) => {
    const results = searchItems(query);
    setSearchResults(results);
    setShowSearchResults(query.trim().length > 0);
  };

  const closeSearchResults = () => {
    setShowSearchResults(false);
    setSearchQuery('');
  };

  return (
    <div className="App bg-black min-h-screen">
      <Header 
        onSearch={handleSearch}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      
      {showSearchResults && (
        <SearchResults 
          results={searchResults}
          query={searchQuery}
          onClose={closeSearchResults}
        />
      )}
      
      <main>
        <Hero />
        <Projects />
        <Partners />
        <Games />
        <Contact />
      </main>
      
      <Footer />
      <Toaster />
    </div>
  );
}

export default App;