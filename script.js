const preloader = document.querySelector('[data-preloader]')
window.addEventListener('load', () => {
    preloader.classList.add('remove')
})

// Add event on multiple elements
const addEventOnElements = function (elements, eventType, callback) {
    for (let i = 0, len = elements.length; i < len; i++) {
        elements[i].addEventListener(eventType, callback)
    }
}

// Navbar toggler for mobile
const navbar = document.querySelector("[data-navbar]")
const navTogglers = document.querySelectorAll("[data-nav-toggler]")
const overlay = document.querySelector("[data-overlay]")

const toggleNav = function () {
    navbar.classList.toggle('active');
    overlay.classList.toggle('active');
    document.body.classList.toggle('nav-active');
}

addEventOnElements(navTogglers, 'click', toggleNav)

// Header
const header = document.querySelector("[data-header]")
window.addEventListener('scroll', function () {
    header.classList[window.scrollY > 100 ? 'add' : 'remove']('active')
})


// Contact Us JS
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('travelContactForm');
    const submitBtn = document.querySelector('.send-btn');

    contactForm.addEventListener('submit', function (e) {
        e.preventDefault(); // Page refresh hone se rokne ke liye

        // 1. Inputs ki values lena
        const name = this.querySelector('input[type="text"]').value.trim();
        const email = this.querySelector('input[type="email"]').value.trim();
        const message = this.querySelector('textarea').value.trim();

        // 2. Basic Validation
        if (name === "" || email === "" || message === "") {
            Swal.fire({
                icon: 'error',
                title: 'Oops...',
                text: 'Please fill in all required fields!',
                confirmButtonColor: '#ff7e5f'
            });
            return;
        }

        // 3. Email format check (Regex)
        const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailReg.test(email)) {
            Swal.fire({
                icon: 'warning',
                title: 'Invalid Email',
                text: 'Please enter a valid email address.',
                confirmButtonColor: '#ff7e5f'
            });
            return;
        }

        // 4. Submit Button Animation (Simulating an API call)
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

        // 5. Fake Server Delay (Real project mein yahan API call hogi)
        setTimeout(() => {
            // Success Message
            Swal.fire({
                icon: 'success',
                title: 'Message Sent!',
                text: `Thank you ${name}, we will contact you soon!`,
                confirmButtonColor: '#ff7e5f',
                showConfirmButton: false,
                timer: 3000
            });

            // Form Reset
            contactForm.reset();
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;

        }, 2000); // 2 seconds ka fake delay
    });
});


// SignUp / Login
document.addEventListener('DOMContentLoaded', () => {
    // 1. Check Login Status & Navbar Update
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const headerAction = document.querySelector('.header-action');

    if (isLoggedIn === 'true' && headerAction) {
        const loginBtn = headerAction.querySelector('.login-btn');
        const signupBtn = headerAction.querySelector('.btn-primary');

        if (loginBtn) loginBtn.style.display = 'none';
        if (signupBtn) signupBtn.style.display = 'none';

        if (!document.getElementById('logoutBtn')) {
            const logoutBtn = document.createElement('a');
            logoutBtn.href = "#";
            logoutBtn.id = "logoutBtn";
            logoutBtn.className = "btn btn-secondary"; 
            logoutBtn.innerHTML = "Logout";
            logoutBtn.style.cssText = "background-color: #f71717; color: white; padding: 10px 20px; border-radius: 50px; text-decoration: none;";

            headerAction.appendChild(logoutBtn);

            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                localStorage.removeItem('isLoggedIn');
                localStorage.removeItem('userName');
                alert("You have been logged out!");
                window.location.href = 'index.html';
            });
        }
    }

    // --- 2. Signup Form Logic ---
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // User ka naam save karne ke liye (Optional)
            const firstName = document.getElementById('firstName')?.value || "Traveler";
            localStorage.setItem('userName', firstName);

            // Button animation/loading state
            const signupBtn = document.getElementById('signupBtn');
            if(signupBtn) signupBtn.innerHTML = "Processing...";

            setTimeout(() => {
                // Yahan aap user ko direct login bhi kara sakte hain
                // localStorage.setItem('isLoggedIn', 'true'); // Direct login ke liye
                
                alert("Registration Successful! Please Login to continue.");
                window.location.href = 'login.html'; 
            }, 1500);
        });
    }

    // --- 3. Login Form Logic ---
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            localStorage.setItem('isLoggedIn', 'true');
            window.location.href = 'index.html'; 
        });
    }
});