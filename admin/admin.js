// admin.js - Admin dashboard JavaScript

// Add job button functionality
if (document.getElementById('add-job-btn')) {
    document.getElementById('add-job-btn').addEventListener('click', function() {
        alert('Add new job functionality would open a modal or redirect to a form page.');
    });
}

// Export report button functionality
if (document.getElementById('export-btn')) {
    document.getElementById('export-btn').addEventListener('click', function() {
        alert('Report exported successfully!');
    });
}

// Generic action button handlers for tables
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('btn-secondary') && e.target.textContent === 'Edit') {
        alert('Edit functionality would open an edit form.');
    } else if (e.target.classList.contains('btn-danger') && e.target.textContent === 'Delete') {
        if (confirm('Are you sure you want to delete this item?')) {
            alert('Item deleted successfully.');
            e.target.closest('tr').remove();
        }
    } else if (e.target.classList.contains('btn-success') && e.target.textContent === 'Approve') {
        alert('Item approved successfully.');
        e.target.closest('tr').querySelector('td:nth-child(4)').textContent = 'Approved';
    } else if (e.target.classList.contains('btn-danger') && e.target.textContent === 'Reject') {
        alert('Item rejected successfully.');
        e.target.closest('tr').querySelector('td:nth-child(4)').textContent = 'Rejected';
    } else if (e.target.classList.contains('btn-success') && e.target.textContent === 'Activate') {
        alert('User activated successfully.');
        e.target.closest('tr').querySelector('td:nth-child(4)').textContent = 'Active';
    } else if (e.target.classList.contains('btn-danger') && e.target.textContent === 'Suspend') {
        alert('User suspended successfully.');
        e.target.closest('tr').querySelector('td:nth-child(4)').textContent = 'Suspended';
    }
});