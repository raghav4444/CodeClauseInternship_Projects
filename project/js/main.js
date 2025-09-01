// Sample blog posts data
const blogPosts = [
  {
    id: 1,
    title: "The Future of Artificial Intelligence in Web Development",
    excerpt: "Exploring how AI is transforming the way we build and design web applications, from automated testing to intelligent user interfaces.",
    content: "Full content here...",
    author: "Alex Johnson",
    date: "2024-12-15",
    image: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800",
    tags: ["AI", "Tech", "Web Dev"],
    featured: true
  },
  {
    id: 2,
    title: "Building Responsive Layouts with Modern CSS",
    excerpt: "A comprehensive guide to creating flexible, mobile-first designs using CSS Grid, Flexbox, and container queries.",
    content: "Full content here...",
    author: "Sarah Chen",
    date: "2024-12-12",
    image: "https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800",
    tags: ["CSS", "Web Dev", "Design"],
    featured: true
  },
  {
    id: 3,
    title: "The Art of Minimalist Design in Digital Interfaces",
    excerpt: "Understanding how less can be more when creating clean, user-focused digital experiences.",
    content: "Full content here...",
    author: "Mike Rodriguez",
    date: "2024-12-10",
    image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800",
    tags: ["Design", "UX", "Lifestyle"],
    featured: false
  },
  {
    id: 4,
    title: "JavaScript Performance Optimization Techniques",
    excerpt: "Advanced strategies for improving JavaScript performance in modern web applications.",
    content: "Full content here...",
    author: "David Kim",
    date: "2024-12-08",
    image: "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=800",
    tags: ["JavaScript", "Tech", "Web Dev"],
    featured: false
  },
  {
    id: 5,
    title: "Remote Work Best Practices for Developers",
    excerpt: "Tips and tools for maintaining productivity and collaboration while working remotely in tech.",
    content: "Full content here...",
    author: "Emily Davis",
    date: "2024-12-06",
    image: "https://images.pexels.com/photos/4065876/pexels-photo-4065876.jpeg?auto=compress&cs=tinysrgb&w=800",
    tags: ["Lifestyle", "Tech", "Productivity"],
    featured: false
  },
  {
    id: 6,
    title: "Understanding Machine Learning Fundamentals",
    excerpt: "A beginner-friendly introduction to machine learning concepts and their practical applications.",
    content: "Full content here...",
    author: "Dr. James Wilson",
    date: "2024-12-04",
    image: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800",
    tags: ["AI", "Tech", "Education"],
    featured: false
  }
];

let currentPosts = [];
let displayedPosts = 4;
let currentFilter = 'all';

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

function initializeApp() {
  currentPosts = [...blogPosts];
  
  if (document.getElementById('featuredPosts')) {
    renderFeaturedPosts();
    renderPosts();
    setupEventListeners();
  }
  
  if (document.getElementById('postTitle')) {
    loadPostContent();
  }
  
  setupScrollToTop();
  setupMobileNavigation();
  addScrollAnimations();
}

function renderFeaturedPosts() {
  const featuredContainer = document.getElementById('featuredPosts');
  const featuredPosts = currentPosts.filter(post => post.featured);
  
  featuredContainer.innerHTML = featuredPosts.map(post => `
    <div class="featured-card fade-in" onclick="openPost(${post.id})">
      <img src="${post.image}" alt="${post.title}">
      <div class="featured-card-content">
        <h3>${post.title}</h3>
        <p>${post.excerpt}</p>
        <div class="post-meta">
          <span>${post.author}</span>
          <span>${formatDate(post.date)}</span>
        </div>
      </div>
    </div>
  `).join('');
}

function renderPosts() {
  const postsContainer = document.getElementById('postsGrid');
  const postsToShow = currentPosts.slice(0, displayedPosts);
  
  postsContainer.innerHTML = postsToShow.map(post => `
    <div class="post-card fade-in" onclick="openPost(${post.id})">
      <img src="${post.image}" alt="${post.title}">
      <div class="post-card-content">
        <h3>${post.title}</h3>
        <p>${post.excerpt}</p>
        <div class="post-tags">
          ${post.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
        <div class="post-meta">
          <span>${post.author}</span>
          <span>${formatDate(post.date)}</span>
        </div>
      </div>
    </div>
  `).join('');
  
  updateLoadMoreButton();
}

function updateLoadMoreButton() {
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  if (loadMoreBtn) {
    loadMoreBtn.style.display = displayedPosts >= currentPosts.length ? 'none' : 'block';
  }
}

function setupEventListeners() {
  // Search functionality
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', handleSearch);
  }
  
  // Tag filtering
  const tagChips = document.querySelectorAll('.tag-chip');
  tagChips.forEach(chip => {
    chip.addEventListener('click', () => handleTagFilter(chip));
  });
  
  // Load more button
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', loadMorePosts);
  }
}

function handleSearch(event) {
  const searchTerm = event.target.value.toLowerCase();
  
  if (searchTerm === '') {
    currentPosts = blogPosts.filter(post => 
      currentFilter === 'all' || post.tags.some(tag => tag.toLowerCase() === currentFilter)
    );
  } else {
    currentPosts = blogPosts.filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(searchTerm) ||
                          post.excerpt.toLowerCase().includes(searchTerm) ||
                          post.tags.some(tag => tag.toLowerCase().includes(searchTerm));
      
      const matchesFilter = currentFilter === 'all' || 
                          post.tags.some(tag => tag.toLowerCase() === currentFilter);
      
      return matchesSearch && matchesFilter;
    });
  }
  
  displayedPosts = 4;
  renderFeaturedPosts();
  renderPosts();
}

function handleTagFilter(clickedChip) {
  // Update active state
  document.querySelectorAll('.tag-chip').forEach(chip => {
    chip.classList.remove('active');
  });
  clickedChip.classList.add('active');
  
  // Get filter value
  currentFilter = clickedChip.dataset.tag;
  
  // Filter posts
  if (currentFilter === 'all') {
    currentPosts = [...blogPosts];
  } else {
    currentPosts = blogPosts.filter(post => 
      post.tags.some(tag => tag.toLowerCase() === currentFilter)
    );
  }
  
  // Reset search
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.value = '';
  }
  
  displayedPosts = 4;
  renderFeaturedPosts();
  renderPosts();
}

function loadMorePosts() {
  displayedPosts += 4;
  renderPosts();
}

function openPost(postId) {
  localStorage.setItem('currentPostId', postId);
  window.location.href = 'post.html';
}

function loadPostContent() {
  const postId = localStorage.getItem('currentPostId') || 1;
  const post = blogPosts.find(p => p.id == postId);
  
  if (post) {
    document.getElementById('postTitle').textContent = post.title;
    document.getElementById('postAuthor').textContent = post.author;
    document.getElementById('postDate').textContent = formatDate(post.date);
    document.getElementById('postImage').src = post.image;
    document.getElementById('postImage').alt = post.title;
    
    // Update tags
    const tagsContainer = document.getElementById('postTags');
    tagsContainer.innerHTML = post.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
    
    // Update page title
    document.title = `${post.title} - ModernBlog`;
    
    // Load related posts
    loadRelatedPosts(post);
  }
}

function loadRelatedPosts(currentPost) {
  const relatedContainer = document.getElementById('relatedPosts');
  if (!relatedContainer) return;
  
  const relatedPosts = blogPosts
    .filter(post => 
      post.id !== currentPost.id && 
      post.tags.some(tag => currentPost.tags.includes(tag))
    )
    .slice(0, 3);
  
  relatedContainer.innerHTML = relatedPosts.map(post => `
    <div class="post-card" onclick="openPost(${post.id})">
      <img src="${post.image}" alt="${post.title}">
      <div class="post-card-content">
        <h3>${post.title}</h3>
        <p>${post.excerpt}</p>
        <div class="post-meta">
          <span>${post.author}</span>
          <span>${formatDate(post.date)}</span>
        </div>
      </div>
    </div>
  `).join('');
}

function setupScrollToTop() {
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  });
  
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

function setupMobileNavigation() {
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });
  
  // Close menu when clicking on a link
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });
}

function addScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
      }
    });
  }, observerOptions);
  
  // Observe all animatable elements
  document.querySelectorAll('.post-card, .featured-card, .skill-card').forEach(el => {
    observer.observe(el);
  });
}

function formatDate(dateString) {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-US', options);
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});