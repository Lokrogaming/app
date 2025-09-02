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
import { useSearch } from './hooks/useApi';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  
  const { searchResults, searchLoading, search, clearSearch } = useSearch();

  const handleSearch = async (query) => {
    if (query.trim().length > 0) {
      setShowSearchResults(true);
      await search(query);
    } else {
      setShowSearchResults(false);
      clearSearch();
    }
  };

  const closeSearchResults = () => {
    setShowSearchResults(false);
    setSearchQuery('');
    clearSearch();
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
          loading={searchLoading}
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