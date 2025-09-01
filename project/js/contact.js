// Contact form management
class ContactForm {
  constructor() {
    this.form = null;
    this.isSubmitting = false;
    this.init();
  }
  
  init() {
    this.form = document.getElementById('contactForm');
    if (this.form) {
      this.setupFormValidation();
      this.setupSubmitHandler();
    }
  }
  
  setupFormValidation() {
    const inputs = this.form.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
      input.addEventListener('blur', () => this.validateField(input));
      input.addEventListener('input', () => this.clearError(input));
    });
  }
  
  setupSubmitHandler() {
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleSubmit();
    });
  }
  
  validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    let isValid = true;
    let errorMessage = '';
    
    // Clear previous errors
    this.clearError(field);
    
    // Required field validation
    if (!value) {
      errorMessage = `${this.getFieldLabel(fieldName)} is required.`;
      isValid = false;
    } else {
      // Specific validations
      switch (fieldName) {
        case 'name':
          if (value.length < 2) {
            errorMessage = 'Name must be at least 2 characters long.';
            isValid = false;
          }
          break;
          
        case 'email':
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(value)) {
            errorMessage = 'Please enter a valid email address.';
            isValid = false;
          }
          break;
          
        case 'subject':
          if (value.length < 5) {
            errorMessage = 'Subject must be at least 5 characters long.';
            isValid = false;
          }
          break;
          
        case 'message':
          if (value.length < 20) {
            errorMessage = 'Message must be at least 20 characters long.';
            isValid = false;
          }
          break;
      }
    }
    
    if (!isValid) {
      this.showError(field, errorMessage);
    }
    
    return isValid;
  }
  
  validateForm() {
    const inputs = this.form.querySelectorAll('input, textarea');
    let isValid = true;
    
    inputs.forEach(input => {
      if (!this.validateField(input)) {
        isValid = false;
      }
    });
    
    return isValid;
  }
  
  async handleSubmit() {
    if (this.isSubmitting) return;
    
    if (!this.validateForm()) {
      this.showGeneralError('Please fix the errors above before submitting.');
      return;
    }
    
    this.isSubmitting = true;
    this.showLoadingState();
    
    // Simulate form submission delay
    try {
      await this.simulateSubmission();
      this.showSuccessState();
      this.resetForm();
    } catch (error) {
      this.showGeneralError('Something went wrong. Please try again.');
    } finally {
      this.isSubmitting = false;
      this.hideLoadingState();
    }
  }
  
  simulateSubmission() {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Here you would normally send the form data to a server
        // For this demo, we'll just simulate success
        resolve();
      }, 2000);
    });
  }
  
  showLoadingState() {
    const submitBtn = this.form.querySelector('button[type="submit"]');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline-block';
    submitBtn.disabled = true;
  }
  
  hideLoadingState() {
    const submitBtn = this.form.querySelector('button[type="submit"]');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    
    btnText.style.display = 'inline-block';
    btnLoading.style.display = 'none';
    submitBtn.disabled = false;
  }
  
  showSuccessState() {
    const successMessage = document.getElementById('successMessage');
    const form = this.form;
    
    // Hide form and show success message
    form.style.display = 'none';
    successMessage.style.display = 'block';
    successMessage.classList.add('fade-in');
    
    // Reset after 5 seconds
    setTimeout(() => {
      form.style.display = 'block';
      successMessage.style.display = 'none';
      successMessage.classList.remove('fade-in');
    }, 5000);
  }
  
  resetForm() {
    this.form.reset();
    this.clearAllErrors();
  }
  
  showError(field, message) {
    const errorElement = document.getElementById(`${field.name}Error`);
    if (errorElement) {
      errorElement.textContent = message;
      errorElement.style.display = 'block';
    }
    
    field.style.borderColor = '#EF4444';
  }
  
  clearError(field) {
    const errorElement = document.getElementById(`${field.name}Error`);
    if (errorElement) {
      errorElement.textContent = '';
      errorElement.style.display = 'none';
    }
    
    field.style.borderColor = '';
  }
  
  clearAllErrors() {
    const errorElements = this.form.querySelectorAll('.error-message');
    errorElements.forEach(el => {
      el.textContent = '';
      el.style.display = 'none';
    });
    
    const inputs = this.form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
      input.style.borderColor = '';
    });
  }
  
  showGeneralError(message) {
    // Create a temporary error message
    const existingError = document.querySelector('.general-error');
    if (existingError) {
      existingError.remove();
    }
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'general-error';
    errorDiv.style.cssText = `
      background: #EF4444;
      color: white;
      padding: 12px 16px;
      border-radius: 8px;
      margin-bottom: 16px;
      text-align: center;
      font-weight: 500;
    `;
    errorDiv.textContent = message;
    
    this.form.insertBefore(errorDiv, this.form.firstChild);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      if (errorDiv.parentNode) {
        errorDiv.remove();
      }
    }, 5000);
  }
  
  getFieldLabel(fieldName) {
    const labels = {
      name: 'Name',
      email: 'Email',
      subject: 'Subject',
      message: 'Message'
    };
    return labels[fieldName] || fieldName;
  }
}

// Initialize contact form
document.addEventListener('DOMContentLoaded', () => {
  new ContactForm();
});