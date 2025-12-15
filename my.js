// Mobile menu toggle
        function toggleMenu() {
            const nav = document.getElementById('nav');
            nav.classList.toggle('active');
        }

        // Smooth scroll
        function scrollToBooking() {
            document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
        }

        // Set minimum date to today
        const dateInput = document.getElementById('date');
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);

        // Booking form submission
        document.getElementById('bookingForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const confirmationMsg = document.getElementById('confirmationMsg');
            confirmationMsg.style.display = 'block';
            this.reset();
            setTimeout(() => {
                confirmationMsg.style.display = 'none';
            }, 5000);
        });

        // Login form
        document.getElementById('loginForm').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Login successful! Welcome back.');
            this.reset();
        });

        // Register form
        document.getElementById('registerForm').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Registration successful! Please login.');
            this.reset();
        });

        // Toggle appointment status
        function toggleStatus(element) {
            if (element.classList.contains('status-pending')) {
                element.classList.remove('status-pending');
                element.classList.add('status-completed');
                element.textContent = 'Completed';
            } else {
                element.classList.remove('status-completed');
                element.classList.add('status-pending');
                element.textContent = '';
            }
        }