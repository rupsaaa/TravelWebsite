document.addEventListener('DOMContentLoaded', function() {
    // Navigation functionality
    const navLinks = document.querySelectorAll('.sidebar-menu a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(navLink => {
                navLink.classList.remove('active');
            });
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Hide all sections
            document.querySelectorAll('.page-section').forEach(section => {
                section.classList.remove('active');
            });
            
            // Show the selected section
            const sectionId = this.getAttribute('data-section');
            document.getElementById(sectionId).classList.add('active');
        });
    });

    // Initialize carousel with autoplay and manual controls
    const travelCarousel = new bootstrap.Carousel(document.getElementById('travelCarousel'), {
        interval: 3000,  // Slide every 3 seconds
        wrap: true,      // Loop infinitely
        pause: "hover",  // Pause on hover
        ride: "carousel" // Initialize autoplay
    });

    // Allow manual control that doesn't break autoplay
    document.querySelectorAll('[data-bs-slide]').forEach(control => {
        control.addEventListener('click', function(e) {
            e.preventDefault();
            if (this.getAttribute('data-bs-slide') === 'prev') {
                travelCarousel.prev();
            } else {
                travelCarousel.next();
            }
            // Restart autoplay after manual navigation
            travelCarousel.cycle();
        });
    });

    // Add hover effects to destination cards
    const destinationCards = document.querySelectorAll('.destination-card');
    destinationCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            const overlay = this.querySelector('.card-img-overlay');
            overlay.style.opacity = '1';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
            const overlay = this.querySelector('.card-img-overlay');
            overlay.style.opacity = '0';
        });
    });
    // Sliding Login ↔ Signup toggle
document.getElementById('show-signup').addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector('.form-login').classList.remove('active');
    document.querySelector('.form-signup').classList.add('active');
});

document.getElementById('show-login').addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector('.form-signup').classList.remove('active');
    document.querySelector('.form-login').classList.add('active');
});


    // Book Now buttons functionality
    const bookButtons = document.querySelectorAll('.btn-primary');
    bookButtons.forEach(button => {
        button.addEventListener('click', function() {
            // In a real app, you would redirect to booking page
            alert('Booking functionality coming soon!');
        });
    });
});
document.addEventListener('DOMContentLoaded', function() {
    // Hide loader after 3 seconds
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500); // Match the timeout with the CSS transition duration
    }, 3000); // Loader will display for 3 seconds
});