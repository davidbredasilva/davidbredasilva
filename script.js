/**
 * Project Gallery Hover Effect
 * Creates a cursor-following image/video reveal on project title hover
 */

(function() {
    'use strict';

    // DOM Elements
    const projectList = document.querySelector('.project-list');
    const projectItems = document.querySelectorAll('.project-item');

    // Mouse position tracking with smooth interpolation
    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;

    // Smoothing factor (0 = no smoothing, 1 = instant)
    const smoothing = 0.15;

    // Active media element
    let activeMedia = null;

    /**
     * Initialize the gallery
     */
    function init() {
        // Add event listeners to each project item
        projectItems.forEach((item) => {
            const media = item.querySelector('.project-media');
            const video = media.querySelector('video');

            // Mouse enter
            item.addEventListener('mouseenter', () => {
                handleMouseEnter(item, video);
            });

            // Mouse leave
            item.addEventListener('mouseleave', () => {
                handleMouseLeave(item, video);
            });
        });

        // Track mouse movement globally
        document.addEventListener('mousemove', handleMouseMove);

        // Start animation loop
        requestAnimationFrame(animateMedia);

        // Handle touch devices
        if ('ontouchstart' in window) {
            setupTouchSupport();
        }
    }

    /**
     * Handle mouse entering a project item
     */
    function handleMouseEnter(item, video) {
        projectList.classList.add('is-hovering');
        item.classList.add('is-active');
        activeMedia = item.querySelector('.project-media');

        // Play video if present
        if (video) {
            video.currentTime = 0;
            video.play().catch(() => {
                // Autoplay may be blocked, that's okay
            });
        }
    }

    /**
     * Handle mouse leaving a project item
     */
    function handleMouseLeave(item, video) {
        projectList.classList.remove('is-hovering');
        item.classList.remove('is-active');
        activeMedia = null;

        // Pause video if present
        if (video) {
            video.pause();
        }
    }

    /**
     * Handle mouse movement
     */
    function handleMouseMove(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
    }

    /**
     * Animate media position with smooth interpolation
     */
    function animateMedia() {
        // Smooth interpolation
        currentX += (mouseX - currentX) * smoothing;
        currentY += (mouseY - currentY) * smoothing;

        // Update all media positions (only the active one is visible)
        projectItems.forEach((item) => {
            const media = item.querySelector('.project-media');
            if (media) {
                media.style.left = `${currentX}px`;
                media.style.top = `${currentY}px`;
            }
        });

        requestAnimationFrame(animateMedia);
    }

    /**
     * Setup touch support for mobile devices
     * On mobile, tapping shows the media briefly
     */
    function setupTouchSupport() {
        projectItems.forEach((item) => {
            const media = item.querySelector('.project-media');
            const video = media.querySelector('video');

            item.addEventListener('touchstart', (e) => {
                // Position media at touch point
                const touch = e.touches[0];
                mouseX = touch.clientX;
                mouseY = touch.clientY;
                currentX = mouseX;
                currentY = mouseY;

                handleMouseEnter(item, video);
            });

            item.addEventListener('touchend', () => {
                handleMouseLeave(item, video);
            });
        });
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
