// script.js - Ambulance Management System Logic

// --- Authentication Logic ---

// Function to handle Registration
const registerForm = document.getElementById('register-form');
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('reg-email').value;
        const password = document.getElementById('reg-password').value;
        const errorDiv = document.getElementById('register-error');

        // Simple validation
        if (!name || !email || !password) {
            showError(errorDiv, "Please fill in all fields.");
            return;
        }

        // Check if user already exists
        let users = JSON.parse(localStorage.getItem('users')) || [];
        if (users.find(u => u.email === email)) {
            showError(errorDiv, "User with this email already exists.");
            return;
        }

        // Save user
        const newUser = { name, email, password };
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));

        alert("Registration successful! Please login.");
        window.location.href = "login.html";
    });
}

// Function to handle Login
const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const errorDiv = document.getElementById('login-error');

        let users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
            window.location.href = "dashboard.html";
        } else {
            showError(errorDiv, "Invalid email or password.");
        }
    });
}

// Check if user is authenticated
function checkAuth() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        window.location.href = "login.html";
    } else {
        const userNameSpan = document.getElementById('user-name');
        if (userNameSpan) {
            userNameSpan.textContent = user.name;
        }
    }
}

// Logout function
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = "login.html";
}

// Helper to show errors
function showError(element, message) {
    element.textContent = message;
    element.style.display = 'block';
    setTimeout(() => {
        element.style.display = 'none';
    }, 3000);
}


// --- Booking Logic ---

const bookingForm = document.getElementById('booking-form');
if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const patientName = document.getElementById('patient-name').value;
        const pickupLocation = document.getElementById('pickup-location').value;
        const dropLocation = document.getElementById('drop-location').value;
        const contactNumber = document.getElementById('contact-number').value;
        const emergencyType = document.getElementById('emergency-type').value;

        const user = JSON.parse(localStorage.getItem('currentUser'));

        const newBooking = {
            id: Date.now(),
            userEmail: user.email,
            patientName,
            pickupLocation,
            dropLocation,
            contactNumber,
            emergencyType,
            status: "Confirmed",
            dateTime: new Date().toLocaleString()
        };

        let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
        bookings.push(newBooking);
        localStorage.setItem('bookings', JSON.stringify(bookings));

        alert("Booking Confirmed! An ambulance is on the way.");
        window.location.href = "history.html";
    });
}


// --- History Logic ---

function displayHistory() {
    const historyBody = document.getElementById('history-body');
    const noHistoryDiv = document.getElementById('no-history');
    const user = JSON.parse(localStorage.getItem('currentUser'));

    if (!historyBody) return;

    let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
    // Filter bookings for the logged-in user
    const userBookings = bookings.filter(b => b.userEmail === user.email);

    if (userBookings.length === 0) {
        document.getElementById('history-table').style.display = 'none';
        noHistoryDiv.style.display = 'block';
        return;
    }

    historyBody.innerHTML = '';
    userBookings.reverse().forEach(booking => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${booking.dateTime}</td>
            <td>${booking.patientName}</td>
            <td>${booking.emergencyType}</td>
            <td>${booking.pickupLocation}</td>
            <td><span class="status status-available">${booking.status}</span></td>
            <td>
                <button onclick="deleteBooking(${booking.id})" class="btn btn-danger" style="padding: 0.4rem 0.8rem; font-size: 0.8rem;">Delete</button>
            </td>
        `;
        historyBody.appendChild(row);
    });
}

function deleteBooking(id) {
    if (confirm("Are you sure you want to delete this booking?")) {
        let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
        bookings = bookings.filter(b => b.id !== id);
        localStorage.setItem('bookings', JSON.stringify(bookings));
        displayHistory();
    }
}
