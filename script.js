document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Reveal (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal');
    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        });
    }, revealOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    // 2. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 3. Back to Top Button Visibility
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });
    }

    // 4. Background Floating Data Blocks (Canvas)
    const bgCanvas = document.getElementById('canvas-bg');
    if (bgCanvas) {
        const bgCtx = bgCanvas.getContext('2d');
        let bgWidth, bgHeight;

        function resizeBg() {
            bgWidth = bgCanvas.width = document.body.clientWidth;
            // Calculate real document height for absolute background elements
            bgHeight = bgCanvas.height = Math.max(
                document.body.scrollHeight,
                document.body.offsetHeight,
                document.documentElement.clientHeight,
                document.documentElement.scrollHeight,
                document.documentElement.offsetHeight
            );
        }
        
        window.addEventListener('resize', resizeBg);
        
        const blocks = [];
        const numBlocks = window.innerWidth < 768 ? 30 : 60;

        for (let i = 0; i < numBlocks; i++) {
            blocks.push({
                x: Math.random() * window.innerWidth,
                y: Math.random() * 5000, // Initial random spread. Will wrap.
                size: Math.random() * 2 + 1,
                vy: (Math.random() - 0.5) * 1.5,
                vx: (Math.random() - 0.5) * 1.5,
                opacity: Math.random() * 0.4 + 0.1
            });
        }

        function drawBgBlocks() {
            bgCtx.clearRect(0, 0, bgWidth, bgHeight);
            
            blocks.forEach(block => {
                block.x += block.vx;
                block.y += block.vy;

                if (block.x < 0) block.x = bgWidth;
                if (block.x > bgWidth) block.x = 0;
                if (block.y < 0) block.y = bgHeight;
                if (block.y > bgHeight) block.y = 0;

                bgCtx.fillStyle = `rgba(255, 255, 255, ${block.opacity})`;
                bgCtx.fillRect(block.x, block.y, block.size, block.size);
            });
            requestAnimationFrame(drawBgBlocks);
        }

        // Initialize after dom is fully loaded to get proper dimensions
        window.addEventListener('load', () => {
            resizeBg();
            drawBgBlocks();
        });
    }

    // 5. Mouse Trail Effect (Fixed Canvas)
    const trailCanvas = document.getElementById('canvas-trail');
    if (trailCanvas) {
        const tCtx = trailCanvas.getContext('2d');
        let tWidth, tHeight;

        function resizeTrail() {
            tWidth = trailCanvas.width = window.innerWidth;
            tHeight = trailCanvas.height = window.innerHeight;
        }
        window.addEventListener('resize', resizeTrail);
        resizeTrail();

        const trail = [];
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        
        // Only tracking if not on mobile (touch implies no cursor)
        if(window.matchMedia("(hover: hover)").matches) {
            window.addEventListener('mousemove', (e) => {
                mouseX = e.clientX;
                mouseY = e.clientY;
                trail.push({ x: mouseX, y: mouseY, alpha: 1, size: 5 });
            });

            function drawTrail() {
                tCtx.clearRect(0, 0, tWidth, tHeight);
                
                // Draw path connecting points for a smoother visual
                if (trail.length > 1) {
                    tCtx.beginPath();
                    tCtx.moveTo(trail[0].x, trail[0].y);
                    for (let i = 1; i < trail.length; i++) {
                        tCtx.lineTo(trail[i].x, trail[i].y);
                    }
                    tCtx.strokeStyle = `rgba(37, 211, 102, 0.15)`; // subtle green line
                    tCtx.lineWidth = 1;
                    tCtx.stroke();
                }

                // Draw fading glowing dots
                for (let i = 0; i < trail.length; i++) {
                    const p = trail[i];
                    tCtx.beginPath();
                    tCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                    tCtx.fillStyle = `rgba(255, 255, 255, ${p.alpha * 0.5})`; // White with alpha
                    tCtx.shadowBlur = 10;
                    tCtx.shadowColor = '#25D366';
                    tCtx.fill();
                    tCtx.shadowBlur = 0; // reset
                    
                    p.alpha -= 0.04;
                    p.size -= 0.1;
                }

                while(trail.length > 0 && trail[0].alpha <= 0) {
                    trail.shift();
                }
                
                requestAnimationFrame(drawTrail);
            }
            drawTrail();
        }
    }
});
