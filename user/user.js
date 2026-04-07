// user.js - User dashboard JavaScript

// Profile form submission
if (document.getElementById('profile-form')) {
    document.getElementById('profile-form').addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Profile updated successfully!');
    });
}

// Job search functionality
if (document.getElementById('job-search')) {
    document.getElementById('job-search').addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const jobCards = document.querySelectorAll('.job-card');
        
        jobCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const company = card.querySelector('.company').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || company.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
}

// Job filter functionality
if (document.getElementById('job-filter')) {
    document.getElementById('job-filter').addEventListener('change', function() {
        const filterValue = this.value;
        const jobCards = document.querySelectorAll('.job-card');
        
        jobCards.forEach(card => {
            if (filterValue === '' || card.querySelector('.job-tags').textContent.toLowerCase().includes(filterValue)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
}

// Apply button functionality
if (document.getElementById('apply-btn')) {
    document.getElementById('apply-btn').addEventListener('click', function() {
        alert('Application submitted successfully!');
    });
}

// Save job button functionality
if (document.getElementById('save-btn')) {
    document.getElementById('save-btn').addEventListener('click', function() {
        alert('Job saved to your list!');
    });
}