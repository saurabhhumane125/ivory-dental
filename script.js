document.addEventListener('DOMContentLoaded', () => {
    // Select all horizontal scrolling containers
    const scrollContainers = document.querySelectorAll('.horizontal-scroll');

    scrollContainers.forEach(container => {
        let isDown = false;
        let startX;
        let scrollLeft;
        
        // Manual drag logic
        container.addEventListener('mousedown', (e) => {
            isDown = true;
            container.style.cursor = 'grabbing';
            startX = e.pageX - container.offsetLeft;
            scrollLeft = container.scrollLeft;
        });
        
        container.addEventListener('mouseleave', () => {
            isDown = false;
            container.style.cursor = 'grab';
        });
        
        container.addEventListener('mouseup', () => {
            isDown = false;
            container.style.cursor = 'grab';
        });
        
        container.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - container.offsetLeft;
            const walk = (x - startX) * 2; // Scroll-fast modifier
            container.scrollLeft = scrollLeft - walk;
        });

        // Auto Scroll Logic (Slow continuous scroll)
        let autoScrollSpeed = 1; // Pixels per frame
        let scrollDirection = 1; // 1 = right, -1 = left

        function autoScroll() {
            // Pause auto-scroll when user is interacting or hovering
            if (!isDown && !container.matches(':hover')) {
                container.scrollLeft += autoScrollSpeed * scrollDirection;

                // Reverse direction if we hit the edges
                if (container.scrollLeft >= (container.scrollWidth - container.clientWidth - 1)) {
                    scrollDirection = -1; // Go left
                } else if (container.scrollLeft <= 0) {
                    scrollDirection = 1; // Go right
                }
            }
            requestAnimationFrame(autoScroll);
        }

        // Initialize auto scrolling
        container.style.cursor = 'grab';
        requestAnimationFrame(autoScroll);
    });
});
