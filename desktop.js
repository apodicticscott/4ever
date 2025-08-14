document.addEventListener('DOMContentLoaded', function() {
    // Update the time in the menu bar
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
            
            // Highlight the selected icon
            icons.forEach(i => i.classList.remove('selected'));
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
});

function updateTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const formattedHours = hours % 12 || 12;
    const formattedMinutes = minutes < 10 ? '0' + minutes : minutes;
    
    const months = ['Jan.', 'Feb.', 'Mar.', 'Apr.', 'May', 'Jun.', 'Jul.', 'Aug.', 'Sep.', 'Oct.', 'Nov.', 'Dec.'];
    const month = months[now.getMonth()];
    const day = now.getDate();
    const year = 2025; // Fixed year for the retro theme
    
    const timeString = `${formattedHours}:${formattedMinutes}${ampm} - ${month} ${day}, ${year}`;
    document.querySelector('.time').textContent = timeString;
}