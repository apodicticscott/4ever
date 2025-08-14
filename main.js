document.addEventListener('DOMContentLoaded', () => {
    // Get screen elements
    const biosScreen = document.getElementById('bios-screen');
    const loginScreen = document.getElementById('login-screen');
    const desktopScreen = document.getElementById('desktop-screen');
    
    // Always show BIOS screen on page refresh
    showBiosScreen();
    
    // Handle hash changes after initial load
    window.addEventListener('hashchange', () => {
        const hash = window.location.hash.substring(1);
        if (hash === 'login') {
            showLoginScreen();
        } else if (hash === 'desktop') {
            showDesktopScreen();
        }
    });
    
    // Handle BIOS to Login transition
    function transitionToLogin() {
        if (window.biosState && window.biosState.bootSequenceCompleted) {
            showLoginScreen();
        }
    }
    
    // Add event listener to Alpine.js component for transition
    if (biosScreen.__x) {
        const biosData = biosScreen.__x.$data;
        if (biosData) {
            biosData.transitionToLogin = transitionToLogin;
        }
    }
    
    // Screen management functions
    function showBiosScreen() {
        biosScreen.style.display = 'block';
        loginScreen.style.display = 'none';
        desktopScreen.style.display = 'none';
        window.location.hash = '';
        
        // Focus on BIOS screen for keyboard events
        biosScreen.focus();
    }
    
    function showLoginScreen() {
        biosScreen.style.display = 'none';
        loginScreen.style.display = 'block';
        desktopScreen.style.display = 'none';
        window.location.hash = 'login';
        
        // Focus on password field
        const passwordInput = document.getElementById('password');
        if (passwordInput) {
            passwordInput.focus();
        }
    }
    
    function showDesktopScreen() {
        biosScreen.style.display = 'none';
        loginScreen.style.display = 'none';
        desktopScreen.style.display = 'block';
        window.location.hash = 'desktop';
    }
    
    // Login functionality
    const passwordInput = document.getElementById('password');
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
            
            // Redirect to desktop screen after a short delay
            setTimeout(() => {
                showDesktopScreen();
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
    
    // Desktop functionality
    // Update time and date in menu bar
    function updateTime() {
        const now = new Date();
        const hours = now.getHours();
        const minutes = now.getMinutes().toString().padStart(2, '0');
        const ampm = hours >= 12 ? 'PM' : 'AM';
        const hour12 = hours % 12 || 12;
        
        const months = ['Jan.', 'Feb.', 'Mar.', 'Apr.', 'May.', 'Jun.', 'Jul.', 'Aug.', 'Sep.', 'Oct.', 'Nov.', 'Dec.'];
        const month = months[now.getMonth()];
        const day = now.getDate();
        const year = now.getFullYear();
        
        document.getElementById('time').textContent = `${hour12}:${minutes}${ampm} - ${month} ${day}, ${year}`;
    }
    
    updateTime();
    setInterval(updateTime, 60000); // Update every minute
    
    // Track active windows and z-index
    let activeWindows = [];
    let highestZIndex = 10;
    
    // Add click event listeners to desktop icons
    const icons = document.querySelectorAll('.icon');
    icons.forEach(icon => {
        icon.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove selected class from all icons
            icons.forEach(i => i.classList.remove('selected'));
            // Add selected class to clicked icon
            this.classList.add('selected');
            
            // Get the window ID from data attribute
            const windowId = this.getAttribute('data-window');
            if (windowId) {
                openWindow(windowId);
            }
        });
    });
    
    // Function to open a window
    function openWindow(windowId) {
        const windowElement = document.getElementById(windowId);
        if (!windowElement) return;
        
        // Show the window if it's hidden
        if (windowElement.style.display === 'none' || !windowElement.style.display) {
            windowElement.style.display = 'block';
            windowElement.classList.add('active');
            bringToFront(windowElement);
            
            // Add to active windows array if not already there
            if (!activeWindows.includes(windowId)) {
                activeWindows.push(windowId);
            }
        }
    }
    
    // Function to bring a window to the front
    function bringToFront(windowElement) {
        highestZIndex += 1;
        windowElement.style.zIndex = highestZIndex;
    }
    
    // Add event listeners to window headers for dragging
    const windowHeaders = document.querySelectorAll('.window-header');
    windowHeaders.forEach(header => {
        makeDraggable(header.parentElement, header);
    });
    
    // Add event listeners to window close buttons
    const closeButtons = document.querySelectorAll('.window-close');
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const windowElement = this.closest('.window');
            windowElement.style.display = 'none';
            windowElement.classList.remove('active');
            
            // Remove from active windows array
            const windowId = windowElement.id;
            const index = activeWindows.indexOf(windowId);
            if (index > -1) {
                activeWindows.splice(index, 1);
            }
            
            // Remove selected class from associated icon
            const iconElement = document.querySelector(`[data-window="${windowId}"]`);
            if (iconElement) {
                iconElement.classList.remove('selected');
            }
        });
    });
    
    // Make windows clickable to bring to front
    const windows = document.querySelectorAll('.window');
    windows.forEach(window => {
        window.addEventListener('mousedown', function() {
            bringToFront(this);
        });
    });
    
    // Function to make an element draggable
    function makeDraggable(element, handle) {
        let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
        
        handle.onmousedown = dragMouseDown;
        
        function dragMouseDown(e) {
            e.preventDefault();
            // Get the mouse cursor position at startup
            pos3 = e.clientX;
            pos4 = e.clientY;
            document.onmouseup = closeDragElement;
            // Call a function whenever the cursor moves
            document.onmousemove = elementDrag;
            
            // Bring window to front when starting to drag
            bringToFront(element);
        }
        
        function elementDrag(e) {
            e.preventDefault();
            // Calculate the new cursor position
            pos1 = pos3 - e.clientX;
            pos2 = pos4 - e.clientY;
            pos3 = e.clientX;
            pos4 = e.clientY;
            // Set the element's new position
            element.style.top = (element.offsetTop - pos2) + "px";
            element.style.left = (element.offsetLeft - pos1) + "px";
        }
        
        function closeDragElement() {
            // Stop moving when mouse button is released
            document.onmouseup = null;
            document.onmousemove = null;
        }
    }
    
    // Hide all windows initially
    windows.forEach(window => {
        window.style.display = 'none';
    });
    
    // Add redirect for desktop.html to index.html#desktop
    if (window.location.pathname.includes('desktop.html')) {
        window.location.href = 'index.html#desktop';
    }
});