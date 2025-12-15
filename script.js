// Common JavaScript for all pages

// Toggle password visibility
function setupPasswordToggle() {
    const toggleButtons = document.querySelectorAll('.toggle-password');
    
    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const input = this.previousElementSibling;
            const icon = this.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });
}

// Login form handling
function setupLoginForm() {
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            const rememberMe = document.getElementById('rememberMe').checked;
            
            // Simple validation
            if (!email || !password) {
                showMessage('Please fill in all fields', 'error');
                return;
            }
            
            // In a real app, you would send this to a server
            // For demo purposes, we'll simulate a successful login
            showMessage('Login successful! Redirecting...', 'success');
            
            // Store user data in localStorage (simulated)
            const userData = {
                name: email.split('@')[0],
                email: email,
                stream: 'physical-science', // Default for demo
                school: 'Demo School',
                loggedIn: true
            };
            
            localStorage.setItem('alStudentData', JSON.stringify(userData));
            
            // Redirect to dashboard after 1.5 seconds
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        });
    }
}

// Registration form handling
function setupRegistrationForm() {
    const registerForm = document.getElementById('registerForm');
    
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const fullName = document.getElementById('fullName').value;
            const email = document.getElementById('regEmail').value;
            const stream = document.getElementById('stream').value;
            const school = document.getElementById('school').value;
            const password = document.getElementById('regPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const agreeTerms = document.getElementById('agreeTerms').checked;
            
            // Validation
            if (!fullName || !email || !stream || !school || !password || !confirmPassword) {
                showMessage('Please fill in all fields', 'error');
                return;
            }
            
            if (password !== confirmPassword) {
                showMessage('Passwords do not match', 'error');
                return;
            }
            
            if (!agreeTerms) {
                showMessage('You must agree to the terms and conditions', 'error');
                return;
            }
            
            // In a real app, you would send this to a server
            // For demo purposes, we'll simulate a successful registration
            showMessage('Registration successful! Redirecting to login...', 'success');
            
            // Store user data in localStorage (simulated)
            const userData = {
                name: fullName,
                email: email,
                stream: stream,
                school: school,
                registered: true
            };
            
            localStorage.setItem('alStudentData', JSON.stringify(userData));
            
            // Redirect to login page after 2 seconds
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 2000);
        });
    }
}

// Display message function
function showMessage(message, type) {
    // Remove any existing message
    const existingMessage = document.querySelector('.message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create message element
    const messageEl = document.createElement('div');
    messageEl.className = `message message-${type}`;
    messageEl.innerHTML = `
        <span>${message}</span>
        <button class="message-close">&times;</button>
    `;
    
    // Add to page
    document.body.appendChild(messageEl);
    
    // Add close functionality
    messageEl.querySelector('.message-close').addEventListener('click', function() {
        messageEl.remove();
    });
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (document.body.contains(messageEl)) {
            messageEl.remove();
        }
    }, 5000);
    
    // Add styles for message
    if (!document.querySelector('#message-styles')) {
        const styleEl = document.createElement('style');
        styleEl.id = 'message-styles';
        styleEl.textContent = `
            .message {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 15px 20px;
                border-radius: 8px;
                color: white;
                display: flex;
                align-items: center;
                justify-content: space-between;
                min-width: 300px;
                max-width: 400px;
                z-index: 1000;
                box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
                animation: slideIn 0.3s ease;
            }
            
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            
            .message-success {
                background-color: #1cc88a;
                border-left: 5px solid #0f9d58;
            }
            
            .message-error {
                background-color: #e74a3b;
                border-left: 5px solid #c53030;
            }
            
            .message-close {
                background: none;
                border: none;
                color: white;
                font-size: 1.5rem;
                cursor: pointer;
                margin-left: 15px;
                line-height: 1;
            }
        `;
        document.head.appendChild(styleEl);
    }
}

// Dashboard functionality
function setupDashboard() {
    // Check if user is logged in
    const userData = JSON.parse(localStorage.getItem('alStudentData')) || {};
    
    // Update UI with user data
    if (userData.name) {
        document.getElementById('userName').textContent = userData.name;
        document.getElementById('displayName').textContent = userData.name;
    }
    
    if (userData.stream) {
        // Format stream name for display
        const streamNames = {
            'physical-science': 'Physical Science',
            'biological-science': 'Biological Science',
            'commerce': 'Commerce',
            'arts': 'Arts',
            'technology': 'Technology'
        };
        
        const streamDisplay = streamNames[userData.stream] || userData.stream;
        document.getElementById('streamBadge').textContent = streamDisplay;
        
        // Update exam tags based on stream
        document.querySelectorAll('.exam-tag').forEach(tag => {
            if (tag.textContent === 'Physical Science' && userData.stream !== 'physical-science') {
                tag.textContent = streamDisplay;
            }
        });
    }
    
    // Set current date
    const currentDate = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('currentDate').textContent = currentDate.toLocaleDateString('en-US', options);
    
    // Initialize progress rings
    setupProgressRings();
    
    // Setup countdown timer (to a fixed exam date - Nov 15, 2024)
    setupCountdown();
    
    // Setup notification click handlers
    setupNotifications();
    
    // Setup quick link handlers
    setupQuickLinks();
}

// Initialize progress rings for exam items
function setupProgressRings() {
    const progressRings = document.querySelectorAll('.progress-ring-circle');
    
    progressRings.forEach(ring => {
        const radius = 25;
        const circumference = 2 * Math.PI * radius;
        const progressText = ring.parentElement.nextElementSibling;
        const progressValue = parseInt(progressText.textContent);
        
        // Set the stroke-dasharray and stroke-dashoffset
        ring.style.strokeDasharray = `${circumference} ${circumference}`;
        const offset = circumference - (progressValue / 100) * circumference;
        ring.style.strokeDashoffset = offset;
    });
}

// Setup countdown timer to A/L exams
function setupCountdown() {
    const countdownElement = document.getElementById('countdown-timer');
    if (!countdownElement) return;
    
    // Set exam date (example: November 15, 2024)
    const examDate = new Date('November 15, 2024').getTime();
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = examDate - now;
        
        // Calculate days
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        
        // Update the element
        countdownElement.textContent = days;
        
        // Change color if less than 30 days
        if (days < 30) {
            countdownElement.style.color = '#e74a3b';
        } else if (days < 90) {
            countdownElement.style.color = '#f6c23e';
        }
    }
    
    // Update immediately and then every day
    updateCountdown();
    setInterval(updateCountdown, 86400000); // Update daily
}

// Setup notification interactions
function setupNotifications() {
    const notificationItems = document.querySelectorAll('.notification-item');
    
    notificationItems.forEach(item => {
        item.addEventListener('click', function() {
            this.classList.remove('unread');
            
            // Update notification count in header
            const notificationCount = document.querySelector('.notification-count');
            if (notificationCount) {
                let count = parseInt(notificationCount.textContent);
                if (count > 0) {
                    count--;
                    notificationCount.textContent = count;
                    
                    if (count === 0) {
                        notificationCount.style.display = 'none';
                    }
                }
            }
        });
    });
    
    // Clear all notifications
    const clearAllBtn = document.querySelector('a[href="#"].view-all');
    if (clearAllBtn && clearAllBtn.textContent === 'Clear All') {
        clearAllBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            document.querySelectorAll('.notification-item').forEach(item => {
                item.classList.remove('unread');
            });
            
            // Update notification count
            const notificationCount = document.querySelector('.notification-count');
            if (notificationCount) {
                notificationCount.textContent = '0';
                notificationCount.style.display = 'none';
            }
            
            showMessage('All notifications cleared', 'success');
        });
    }
}

// Setup quick link interactions
function setupQuickLinks() {
    const quickLinks = document.querySelectorAll('.quick-link');
    
    quickLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const linkText = this.querySelector('span').textContent;
            showMessage(`Opening ${linkText}...`, 'success');
            
            // In a real app, this would navigate to the appropriate page
            // For demo, we'll just show a message
        });
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Setup password toggles
    setupPasswordToggle();
    
    // Setup forms based on page
    setupLoginForm();
    setupRegistrationForm();
    
    // Setup dashboard if on dashboard page
    if (document.querySelector('.content-area')) {
        setupDashboard();
    }
    
    // Add active state to sidebar items
    const sidebarLinks = document.querySelectorAll('.sidebar-menu a');
    sidebarLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#') {
                e.preventDefault();
                
                // Remove active class from all items
                sidebarLinks.forEach(item => {
                    item.parentElement.classList.remove('active');
                });
                
                // Add active class to clicked item
                this.parentElement.classList.add('active');
                
                // Show message
                const pageName = this.textContent.trim();
                showMessage(`Loading ${pageName}...`, 'success');
            }
        });
    });
});