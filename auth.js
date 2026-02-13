// Check if user is admin
function isAdmin(email) {
    return ADMIN_CONFIG.adminEmails.includes(email);
}

// Login user
function loginUser(email, password) {
    auth.signInWithEmailAndPassword(email, password)
        .then((userCredential) => {
            const user = userCredential.user;
            
            if (isAdmin(user.email)) {
                console.log("Admin login successful:", user.email);
                window.location.href = "dashboard.html";
            } else {
                logoutUser();
                showMessage("You are not authorized to access the admin portal.", "error");
            }
        })
        .catch((error) => {
            console.error("Login error:", error);
            showMessage(error.message, "error");
        });
}

// Logout user
function logoutUser() {
    auth.signOut()
        .then(() => {
            window.location.href = "index.html";
        })
        .catch((error) => {
            console.error("Logout error:", error);
        });
}

// Check authentication state
function checkAuth() {
    auth.onAuthStateChanged((user) => {
        if (user) {
            if (isAdmin(user.email)) {
                // User is admin, update UI
                const userEmailElements = document.querySelectorAll("#userEmail");
                userEmailElements.forEach(element => {
                    element.textContent = user.email;
                });
                
                // If on login page, redirect to dashboard
                if (window.location.pathname.includes("index.html")) {
                    window.location.href = "dashboard.html";
                }
            } else {
                // User is not admin
                logoutUser();
            }
        } else {
            // No user signed in, redirect to login
            if (!window.location.pathname.includes("index.html")) {
                window.location.href = "index.html";
            }
        }
    });
}

// Show message
function showMessage(message, type = "info") {
    const messageDiv = document.getElementById("message");
    if (messageDiv) {
        messageDiv.innerHTML = `
            <div class="message ${type}">
                ${message}
                <button class="close-message">&times;</button>
            </div>
        `;
        
        // Add close button functionality
        setTimeout(() => {
            const closeBtn = document.querySelector(".close-message");
            if (closeBtn) {
                closeBtn.addEventListener("click", () => {
                    messageDiv.innerHTML = "";
                });
            }
        }, 100);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            messageDiv.innerHTML = "";
        }, 5000);
    }
}

// Format date
function formatDate(timestamp) {
    if (!timestamp) return "N/A";
    
    try {
        const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    } catch (error) {
        return "Invalid Date";
    }
}

// Format currency
function formatCurrency(amount) {
    return `${ADMIN_CONFIG.currencySymbol}${amount ? amount.toLocaleString() : "0"}`;
}

// Get status color
function getStatusColor(status) {
    const statusObj = ADMIN_CONFIG.orderStatuses.find(s => s.value === status);
    return statusObj ? statusObj.color : "#64748B";
}