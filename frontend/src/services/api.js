const API_BASE = process.env.REACT_APP_BACKEND_URL + '/api';

class ApiService {
  async request(endpoint, options = {}) {
    try {
      const response = await fetch(`${API_BASE}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`API Request failed for ${endpoint}:`, error);
      throw error;
    }
  }

  // Profile API
  async getProfile() {
    return this.request('/profile');
  }

  // Projects API
  async getProjects() {
    return this.request('/projects');
  }

  // Partners API
  async getPartners() {
    return this.request('/partners');
  }

  // Games API
  async getGames(filters = {}) {
    const queryParams = new URLSearchParams();
    
    Object.keys(filters).forEach(key => {
      if (filters[key] && filters[key] !== 'all') {
        queryParams.append(key, filters[key]);
      }
    });

    const queryString = queryParams.toString();
    const endpoint = queryString ? `/games?${queryString}` : '/games';
    
    return this.request(endpoint);
  }

  // Search API
  async search(query) {
    if (!query.trim()) {
      return { results: [], total: 0 };
    }
    
    return this.request(`/search?q=${encodeURIComponent(query.trim())}`);
  }

  // Contact API
  async submitContact(contactData) {
    return this.request('/contact', {
      method: 'POST',
      body: JSON.stringify(contactData),
    });
  }

  // Stats API
  async getStats() {
    return this.request('/stats');
  }
}

// Create and export a singleton instance
const apiService = new ApiService();
export default apiService;