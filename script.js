// Scroll Progress Bar
window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.body.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    
    // Update the height of the scroll progress bar
    const scrollProgress = document.getElementById('scroll-progress');
    if (scrollProgress) {
        scrollProgress.style.height = progress + '%';
    }
});

// Intersection Observer for section fade-in animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Select all elements with fade-in class and observe them
document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// Dynamic Stagger Setup for Grid Items
document.querySelectorAll('.projects-grid, .cert-layout, .skills-grid, .timeline, .achievements-container, .stats-container').forEach(grid => {
    const children = Array.from(grid.children);
    children.forEach((child, index) => {
        child.classList.add('stagger-item');
        // CSS expects staggered instances; we pre-calculate inline transitionDelay
        child.style.transitionDelay = `${index * 0.15}s`;
        observer.observe(child);
    });
});

// Sticky Navbar Logic
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Hamburger Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
});

// Active Section Tracking for Nav Links
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a[href^="#"]');

window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        
        // Add an offset so it highlights before hitting the absolute top
        if (scrollY >= sectionTop - 250) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        const href = item.getAttribute('href').substring(1);
        if (href === current) {
            item.classList.add('active');
        }
    });
});

/* =========================================
   PRO FEATURES (HACKER TEXT, CURSOR, TOAST, MAGNETIC)
========================================= */

// Dial Lock Text Effect on Load
const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
const hackerName = document.getElementById('hacker-name');

if (hackerName) {
    const finalHTML = 'Sanjai<span class="red-accent">.</span> B';
    const targetText = hackerName.dataset.value;
    let iterations = 0;
    let tick = 0; // tracking spins
    
    // Instantly scramble so the real name never flashes before the reveal
    hackerName.innerText = targetText.split("").map((l, i) => chars[(tick + i) % chars.length]).join("");
    
    const interval = setInterval(() => {
        tick++;
        hackerName.innerText = targetText.split("")
            .map((letter, index) => {
                if (index < iterations) {
                    return targetText[index];
                }
                // Rolling cycle effect instead of random
                return chars[(tick + index) % chars.length];
            })
            .join("");

        if (iterations >= targetText.length) {
            clearInterval(interval);
            hackerName.innerHTML = finalHTML; // inject styled dot back
        }
        iterations += 1 / 3;
    }, 30);
}

// Custom Cursor Logic
const dot = document.querySelector('[data-cursor-dot]');
const outline = document.querySelector('[data-cursor-outline]');
let mouseX = 0, mouseY = 0;
let outlineX = 0, outlineY = 0;

window.addEventListener('mousemove', (e) => {
    // Show cursor on first move
    if (dot.style.opacity === "") {
        dot.style.opacity = 1;
        outline.style.opacity = 1;
        document.body.classList.add('custom-cursor');
    }
    
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
});

// Smooth Trailing Outline
function animateCursor() {
    let diffX = mouseX - outlineX;
    let diffY = mouseY - outlineY;
    
    outlineX += diffX * 0.15;
    outlineY += diffY * 0.15;
    
    outline.style.left = `${outlineX}px`;
    outline.style.top = `${outlineY}px`;
    
    requestAnimationFrame(animateCursor);
}
animateCursor();

// Hover states for link & buttons
const hoverables = document.querySelectorAll('a, button, input, textarea, .project-card, .cert-card, .achievement-card');
hoverables.forEach(el => {
    el.addEventListener('mouseenter', () => {
        outline.classList.add('hover-active');
        dot.classList.add('hover-active');
    });
    el.addEventListener('mouseleave', () => {
        outline.classList.remove('hover-active');
        dot.classList.remove('hover-active');
    });
});

// Magnetic Buttons
const magButtons = document.querySelectorAll('.magnetic');
magButtons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const h = rect.width / 2;
        const v = rect.height / 2;
        // calculate distance of mouse from center of button
        const x = e.clientX - rect.left - h;
        const y = e.clientY - rect.top - v;
        
        // Push button by a fraction
        btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });
    
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = `translate(0px, 0px)`;
    });
});

// Mock Contact Form Submission with Toast
const contactForm = document.getElementById('contact-form');
const toastContainer = document.getElementById('toast-container');

function showToast(message) {
    const toast = document.createElement('div');
    toast.classList.add('toast');
    toast.innerText = message;
    
    toastContainer.appendChild(toast);
    
    // trigger animation
    setTimeout(() => { toast.classList.add('show'); }, 10);
    
    // remove toast
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 500);
    }, 4000);
}

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button[type="submit"]');
        const originalText = btn.innerText;
        btn.innerText = "SENDING...";
        
        const formData = new FormData(contactForm);

        fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData
        })
        .then(async (response) => {
            let json = await response.json();
            if (response.status == 200) {
                showToast("Message Sent Successfully!");
                contactForm.reset();
            } else {
                console.log(response);
                showToast(json.message || "Failed to send message.");
            }
        })
        .catch(error => {
            console.log(error);
            showToast("Something went wrong!");
        })
        .finally(() => {
            btn.innerText = originalText;
        });
    });
}

// Roaming Avatar Observer Logic
const avatarImg = document.getElementById('roaming-image');
const avatarVid = document.getElementById('roaming-video');

const avatarMap = {
    'hero': 'video collection/hero_waving.mp4',
    'about': 'hide',
    'education': 'image collection/education-removebg-preview.png',
    'experience': 'hide',
    'projects': 'hide',
    'skills': 'hide',
    'certifications': 'hide',
    'achievements': 'image collection/achivements-removebg-preview.png',
    'contact': 'image collection/contact-removebg-preview.png'
};

if (avatarImg && avatarVid) {
    const avatarObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.id;
                const asset = avatarMap[sectionId];

                if (asset) {
                    const isVideo = asset.endsWith('.mp4');
                    const activeAvatar = isVideo ? avatarVid : avatarImg;
                    const inactiveAvatar = isVideo ? avatarImg : avatarVid;

                    // Ensure classes are cleared from both
                    avatarImg.classList.remove('left-side', 'contact-mode');
                    avatarVid.classList.remove('left-side', 'contact-mode');
                    
                    if (sectionId === 'contact') {
                        activeAvatar.classList.add('contact-mode');
                    }

                    if (asset === 'hide') {
                        avatarImg.style.opacity = '0';
                        avatarVid.style.opacity = '0';
                    } else {
                        inactiveAvatar.style.opacity = '0';
                        
                        // Trigger pop animation
                        activeAvatar.classList.add('pop');
                        setTimeout(() => {
                            if (!activeAvatar.src.endsWith(asset)) {
                                activeAvatar.src = asset;
                            }
                            if (isVideo) activeAvatar.play();

                            activeAvatar.style.opacity = '';
                            activeAvatar.classList.remove('pop');
                        }, 150); // change source mid-pop
                    }
                }
            }
        });
    }, { threshold: 0.5 }); // triggers when section is 50% visible

    document.querySelectorAll('.section').forEach(sec => {
        avatarObserver.observe(sec);
    });
}
