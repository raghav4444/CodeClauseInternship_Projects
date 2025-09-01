// Advanced search functionality
class SearchManager {
  constructor() {
    this.searchInput = null;
    this.searchResults = [];
    this.originalPosts = [];
    this.init();
  }
  
  init() {
    this.searchInput = document.getElementById('searchInput');
    if (this.searchInput) {
      this.setupSearchListeners();
    }
  }
  
  setupSearchListeners() {
    // Real-time search with debouncing
    let searchTimeout;
    this.searchInput.addEventListener('input', (e) => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        this.performSearch(e.target.value);
      }, 300);
    });
    
    // Search on Enter key
    this.searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        this.performSearch(e.target.value);
      }
    });
  }
  
  performSearch(query) {
    const searchTerm = query.toLowerCase().trim();
    
    if (searchTerm === '') {
      this.clearSearch();
      return;
    }
    
    // Search in title, excerpt, tags, and author
    this.searchResults = blogPosts.filter(post => {
      return post.title.toLowerCase().includes(searchTerm) ||
             post.excerpt.toLowerCase().includes(searchTerm) ||
             post.author.toLowerCase().includes(searchTerm) ||
             post.tags.some(tag => tag.toLowerCase().includes(searchTerm));
    });
    
    this.displaySearchResults();
    this.highlightSearchTerm(searchTerm);
  }
  
  displaySearchResults() {
    // Update the global currentPosts variable used by main.js
    if (window.currentPosts !== undefined) {
      window.currentPosts = this.searchResults;
      window.displayedPosts = 4;
      
      // Re-render posts
      if (typeof window.renderFeaturedPosts === 'function') {
        window.renderFeaturedPosts();
      }
      if (typeof window.renderPosts === 'function') {
        window.renderPosts();
      }
    }
  }
  
  clearSearch() {
    // Reset to original posts
    if (window.currentPosts !== undefined) {
      window.currentPosts = [...blogPosts];
      window.displayedPosts = 4;
      
      // Re-render posts
      if (typeof window.renderFeaturedPosts === 'function') {
        window.renderFeaturedPosts();
      }
      if (typeof window.renderPosts === 'function') {
        window.renderPosts();
      }
    }
    
    this.removeHighlights();
  }
  
  highlightSearchTerm(term) {
    // Add visual feedback for search
    const cards = document.querySelectorAll('.post-card, .featured-card');
    cards.forEach(card => {
      card.style.animation = 'none';
      card.offsetHeight; // Trigger reflow
      card.style.animation = 'fadeInUp 0.6s ease forwards';
    });
  }
  
  removeHighlights() {
    // Remove any search-specific styling
    const cards = document.querySelectorAll('.post-card, .featured-card');
    cards.forEach(card => {
      card.style.animation = '';
    });
  }
}

// Initialize search manager
document.addEventListener('DOMContentLoaded', () => {
  new SearchManager();
});