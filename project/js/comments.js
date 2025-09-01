// Comments management system
class CommentsManager {
  constructor() {
    this.currentPostId = localStorage.getItem('currentPostId') || 1;
    this.comments = this.loadComments();
    this.init();
  }
  
  init() {
    if (document.getElementById('commentsList')) {
      this.renderComments();
      this.setupCommentForm();
    }
  }
  
  loadComments() {
    const saved = localStorage.getItem(`comments_${this.currentPostId}`);
    return saved ? JSON.parse(saved) : [];
  }
  
  saveComments() {
    localStorage.setItem(`comments_${this.currentPostId}`, JSON.stringify(this.comments));
  }
  
  setupCommentForm() {
    const form = document.querySelector('.comment-form');
    const submitBtn = document.getElementById('submitComment');
    
    if (submitBtn) {
      submitBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.handleSubmitComment();
      });
    }
    
    // Enter key support for comment submission
    const textarea = document.getElementById('commentText');
    if (textarea) {
      textarea.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && e.ctrlKey) {
          this.handleSubmitComment();
        }
      });
    }
  }
  
  handleSubmitComment() {
    const nameInput = document.getElementById('commentName');
    const textInput = document.getElementById('commentText');
    
    const name = nameInput.value.trim();
    const text = textInput.value.trim();
    
    // Validation
    if (!name || !text) {
      this.showValidationError('Please fill in both name and comment fields.');
      return;
    }
    
    if (name.length < 2) {
      this.showValidationError('Name must be at least 2 characters long.');
      return;
    }
    
    if (text.length < 10) {
      this.showValidationError('Comment must be at least 10 characters long.');
      return;
    }
    
    // Create comment object
    const comment = {
      id: Date.now(),
      name: this.sanitizeInput(name),
      text: this.sanitizeInput(text),
      timestamp: new Date().toISOString(),
      postId: this.currentPostId
    };
    
    // Add comment and save
    this.comments.unshift(comment);
    this.saveComments();
    
    // Clear form
    nameInput.value = '';
    textInput.value = '';
    
    // Re-render comments with animation
    this.renderComments();
    this.showSuccessMessage('Comment added successfully!');
  }
  
  renderComments() {
    const commentsList = document.getElementById('commentsList');
    if (!commentsList) return;
    
    if (this.comments.length === 0) {
      commentsList.innerHTML = `
        <div class="no-comments">
          <p>No comments yet. Be the first to share your thoughts!</p>
        </div>
      `;
      return;
    }
    
    commentsList.innerHTML = this.comments.map(comment => `
      <div class="comment-item fade-in">
        <div class="comment-header">
          <span class="comment-author">${comment.name}</span>
          <span class="comment-date">${this.formatCommentDate(comment.timestamp)}</span>
        </div>
        <p class="comment-text">${comment.text}</p>
        <div class="comment-actions">
          <button class="delete-comment" onclick="commentsManager.deleteComment(${comment.id})">
            <i class="fas fa-trash"></i> Delete
          </button>
        </div>
      </div>
    `).join('');
  }
  
  deleteComment(commentId) {
    if (confirm('Are you sure you want to delete this comment?')) {
      this.comments = this.comments.filter(comment => comment.id !== commentId);
      this.saveComments();
      this.renderComments();
      this.showSuccessMessage('Comment deleted successfully!');
    }
  }
  
  sanitizeInput(input) {
    const div = document.createElement('div');
    div.textContent = input;
    return div.innerHTML;
  }
  
  formatCommentDate(timestamp) {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInSeconds = (now - date) / 1000;
    
    if (diffInSeconds < 60) {
      return 'Just now';
    } else if (diffInSeconds < 3600) {
      const minutes = Math.floor(diffInSeconds / 60);
      return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    } else if (diffInSeconds < 86400) {
      const hours = Math.floor(diffInSeconds / 3600);
      return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    } else {
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    }
  }
  
  showValidationError(message) {
    this.showMessage(message, 'error');
  }
  
  showSuccessMessage(message) {
    this.showMessage(message, 'success');
  }
  
  showMessage(message, type) {
    // Remove existing messages
    const existingMessage = document.querySelector('.temp-message');
    if (existingMessage) {
      existingMessage.remove();
    }
    
    // Create message element
    const messageEl = document.createElement('div');
    messageEl.className = `temp-message ${type}-message`;
    messageEl.style.cssText = `
      position: fixed;
      top: 90px;
      right: 24px;
      padding: 16px 24px;
      border-radius: 8px;
      color: white;
      font-weight: 500;
      z-index: 1000;
      transform: translateX(100%);
      transition: transform 0.3s ease;
      ${type === 'error' ? 'background: #EF4444;' : 'background: #10B981;'}
    `;
    messageEl.textContent = message;
    
    document.body.appendChild(messageEl);
    
    // Animate in
    setTimeout(() => {
      messageEl.style.transform = 'translateX(0)';
    }, 10);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
      messageEl.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (messageEl.parentNode) {
          messageEl.remove();
        }
      }, 300);
    }, 3000);
  }
}

// Global instance
let commentsManager;

document.addEventListener('DOMContentLoaded', () => {
  commentsManager = new CommentsManager();
});