/**
 * David Breda Silva — Portfolio scripts
 *
 * 1. Project Gallery: cursor-following image/video reveal on hover
 * 2. Nav: mark the active page link
 */

(function() {
    'use strict';

    // ──────────────────────────────────────────────────────────────
    // Active nav link
    // ──────────────────────────────────────────────────────────────
    function markActiveNav() {
        const currentFile = window.location.pathname.split('/').pop() || 'index.html';
        const pageMap = {
            'index.html': 'work',
            '': 'work',
            'about.html': 'about',
            'project.html': 'work',
        };
        const activePage = pageMap[currentFile];

        document.querySelectorAll('.site-nav a[data-page]').forEach(function(link) {
            if (link.dataset.page === activePage) {
                link.classList.add('is-active');
            }
        });
    }

    markActiveNav();

    // ──────────────────────────────────────────────────────────────
    // Project Gallery hover effect (home page only)
    // ──────────────────────────────────────────────────────────────
    const projectList = document.querySelector('.project-list');
    if (!projectList) return; // not on a page with the gallery

    const projectItems = document.querySelectorAll('.project-item');

    // Mouse position tracking with smooth interpolation
    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;

    // Smoothing factor (0 = no smoothing, 1 = instant)
    const smoothing = 0.15;

    /**
     * Initialize the gallery
     */
    function init() {
        projectItems.forEach(function(item) {
            const media = item.querySelector('.project-media');
            const video = media ? media.querySelector('video') : null;

            item.addEventListener('mouseenter', function() {
                handleMouseEnter(item, video);
            });

            item.addEventListener('mouseleave', function() {
                handleMouseLeave(item, video);
            });
        });

        document.addEventListener('mousemove', handleMouseMove);
        requestAnimationFrame(animateMedia);

        if ('ontouchstart' in window) {
            setupTouchSupport();
        }
    }

    function handleMouseEnter(item, video) {
        projectList.classList.add('is-hovering');
        item.classList.add('is-active');

        if (video) {
            video.currentTime = 0;
            video.play().catch(function() {});
        }
    }

    function handleMouseLeave(item, video) {
        projectList.classList.remove('is-hovering');
        item.classList.remove('is-active');

        if (video) {
            video.pause();
        }
    }

    function handleMouseMove(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
    }

    function animateMedia() {
        currentX += (mouseX - currentX) * smoothing;
        currentY += (mouseY - currentY) * smoothing;

        projectItems.forEach(function(item) {
            const media = item.querySelector('.project-media');
            if (media) {
                media.style.left = currentX + 'px';
                media.style.top  = currentY + 'px';
            }
        });

        requestAnimationFrame(animateMedia);
    }

    function setupTouchSupport() {
        projectItems.forEach(function(item) {
            const media = item.querySelector('.project-media');
            const video = media ? media.querySelector('video') : null;

            item.addEventListener('touchstart', function(e) {
                const touch = e.touches[0];
                mouseX = touch.clientX;
                mouseY = touch.clientY;
                currentX = mouseX;
                currentY = mouseY;
                handleMouseEnter(item, video);
            });

            item.addEventListener('touchend', function() {
                handleMouseLeave(item, video);
            });
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
