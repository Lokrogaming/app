import { useState, useEffect } from 'react';
import apiService from '../services/api';

// Generic hook for API calls
export const useApi = (apiCall, dependencies = []) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const result = await apiCall();
        
        if (isMounted) {
          setData(result);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'An error occurred');
          console.error('API Error:', err);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, dependencies);

  return { data, loading, error };
};

// Specific hooks for different API endpoints
export const useProfile = () => {
  return useApi(() => apiService.getProfile());
};

export const useProjects = () => {
  return useApi(() => apiService.getProjects());
};

export const usePartners = () => {
  return useApi(() => apiService.getPartners());
};

export const useGames = (filters = {}) => {
  const filterString = JSON.stringify(filters);
  return useApi(() => apiService.getGames(filters), [filterString]);
};

export const useStats = () => {
  return useApi(() => apiService.getStats());
};

// Hook for search functionality
export const useSearch = () => {
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState(null);

  const search = async (query) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    try {
      setSearchLoading(true);
      setSearchError(null);
      const result = await apiService.search(query);
      setSearchResults(result.results || []);
    } catch (err) {
      setSearchError(err.message || 'Search failed');
      setSearchResults([]);
      console.error('Search Error:', err);
    } finally {
      setSearchLoading(false);
    }
  };

  const clearSearch = () => {
    setSearchResults([]);
    setSearchError(null);
  };

  return {
    searchResults,
    searchLoading,
    searchError,
    search,
    clearSearch
  };
};

// Hook for contact form
export const useContact = () => {
  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const submitContact = async (contactData) => {
    try {
      setSubmitLoading(true);
      setSubmitError(null);
      setSubmitSuccess(false);
      
      const result = await apiService.submitContact(contactData);
      setSubmitSuccess(true);
      return result;
    } catch (err) {
      setSubmitError(err.message || 'Failed to send message');
      throw err;
    } finally {
      setSubmitLoading(false);
    }
  };

  const resetContact = () => {
    setSubmitError(null);
    setSubmitSuccess(false);
  };

  return {
    submitContact,
    submitLoading,
    submitError,
    submitSuccess,
    resetContact
  };
};