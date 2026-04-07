// auth.js - Authentication JavaScript

// Login form validation
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    // Simple validation
    if (!email || !password) {
        alert('Please fill in all fields');
        return;
    }
    
    // In a real app, this would send a request to the server
    // For demo, redirect to user dashboard
    alert('Login successful! Redirecting to dashboard...');
    window.location.href = '../user/dashboard.html';
});

// Register form validation
document.getElementById('register-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    const role = document.getElementById('role').value;
    
    // Validation
    if (!name || !email || !password || !confirmPassword || !role) {
        alert('Please fill in all fields');
        return;
    }
    
    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }
    
    if (password.length < 6) {
        alert('Password must be at least 6 characters long');
        return;
    }
    
    // In a real app, this would send a request to the server
    // For demo, redirect to login
    alert('Registration successful! Please login.');
    window.location.href = 'login.html';
});