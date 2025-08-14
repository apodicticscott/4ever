document.addEventListener('DOMContentLoaded', () => {
    // Focus on password field when page loads
    const passwordInput = document.getElementById('password');
    if (passwordInput) {
        passwordInput.focus();
    }
    
    // Handle login button click
    const loginBtn = document.getElementById('login-btn');
    if (loginBtn) {
        loginBtn.addEventListener('click', handleLogin);
    }
    
    // Handle forgot password link click
    const forgotPasswordLink = document.querySelector('.forgot-password a');
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', (event) => {
            event.preventDefault();
            forgotPasswordLink.textContent = "Me and You 4 Ever Plus a Date";
            forgotPasswordLink.style.textDecoration = "none";
            forgotPasswordLink.style.cursor = "default";
        });
    }
    
    // Handle Enter key press in password field
    if (passwordInput) {
        passwordInput.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                handleLogin();
            }
        });
    }
    
    // Login handler function
    function handleLogin() {
        const password = passwordInput.value;
        const correctPassword = "FingersCrossed041925";
        
        if (password === correctPassword) {
            // Add login success animation
            document.body.classList.add('login-success');
            
            // Redirect to desktop.html after a short delay to show the animation
            setTimeout(() => {
                window.location.href = 'desktop.html';
            }, 1000);
        } else {
            // Clear the password field if incorrect
            passwordInput.value = '';
            passwordInput.focus();
            
            // Optional: Add visual feedback for incorrect password
            passwordInput.classList.add('incorrect');
            setTimeout(() => {
                passwordInput.classList.remove('incorrect');
            }, 500);
        }
    }
});