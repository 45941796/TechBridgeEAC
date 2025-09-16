document.addEventListener('DOMContentLoaded', () => {
    // Initialize AOS for scroll animations
    AOS.init({ duration: 800, once: true });

    // Particle Animation
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const particles = [];
        const particleCount = 50;

        function createParticle() {
            return {
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 5 + 2,
                speedX: Math.random() * 2 - 1,
                speedY: Math.random() * 2 - 1,
                color: ['#1E3A8A', '#06B6D4', '#F97316'][Math.floor(Math.random() * 3)]
            };
        }

        for (let i = 0; i < particleCount; i++) {
            particles.push(createParticle());
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.globalAlpha = 0.7;
                ctx.fill();
                p.x += p.speedX;
                p.y += p.speedY;
                if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
                if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;
            });
            requestAnimationFrame(animateParticles);
        }
        animateParticles();
    }

    // Dark Mode Toggle
    const toggleButton = document.getElementById('dark-mode-toggle');
    if (toggleButton) {
        toggleButton.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            toggleButton.textContent = document.body.classList.contains('dark-mode') ? 'Toggle Light Mode' : 'Toggle Dark Mode';
        });
    }

    // Modal Functionality
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    const modalClose = document.querySelector('.modal-close');

    document.querySelectorAll('.learn-more').forEach(button => {
        button.addEventListener('click', () => {
            modalTitle.textContent = button.parentElement.dataset.modalTitle || 'Details';
            modalDescription.textContent = button.parentElement.dataset.modalDescription || 'More information coming soon!';
            modal.style.display = 'block';
            modal.classList.add('animate__animated', 'animate__fadeIn');
        });
    });

    if (modalClose) {
        modalClose.addEventListener('click', () => {
            modal.style.display = 'none';
            modal.classList.remove('animate__animated', 'animate__fadeIn');
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            modal.classList.remove('animate__animated', 'animate__fadeIn');
        }
    });

    // CTA Popup (shows after 5 seconds)
    const ctaPopup = document.getElementById('cta-popup');
    if (ctaPopup) {
        setTimeout(() => {
            ctaPopup.style.display = 'block';
        }, 5000);
    }

    window.closePopup = () => {
        if (ctaPopup) ctaPopup.style.display = 'none';
    };

    // Story Slider
    const stories = document.querySelectorAll('.story');
    const dots = document.querySelectorAll('.slider-nav .dot');
    const sliderControl = document.querySelector('.slider-control');
    let currentStory = 0;
    let isPlaying = true;
    let sliderInterval;

    function showStory(index) {
        stories.forEach((story, i) => {
            story.classList.toggle('active', i === index);
            dots[i].classList.toggle('active', i === index);
        });
        currentStory = index;
    }

    function nextStory() {
        currentStory = (currentStory + 1) % stories.length;
        showStory(currentStory);
    }

    if (stories.length > 0) {
        showStory(0);
        sliderInterval = setInterval(nextStory, 5000);
    }

    if (sliderControl) {
        sliderControl.addEventListener('click', () => {
            isPlaying = !isPlaying;
            sliderControl.textContent = isPlaying ? 'Pause' : 'Play';
            if (isPlaying) {
                sliderInterval = setInterval(nextStory, 5000);
            } else {
                clearInterval(sliderInterval);
            }
        });
    }

    window.goToStory = (index) => {
        showStory(index);
        if (isPlaying) {
            clearInterval(sliderInterval);
            sliderInterval = setInterval(nextStory, 5000);
        }
    };

    // Job Counter Animation
    const jobCount = document.getElementById('job-count');
    const jobProgress = document.getElementById('job-progress');
    if (jobCount && jobProgress) {
        let count = 0;
        const target = 200;
        const increment = target / 100;
        const interval = setInterval(() => {
            count += increment;
            jobCount.textContent = Math.floor(count);
            jobProgress.style.width = `${(count / 250) * 100}%`;
            if (count >= target) clearInterval(interval);
        }, 20);
    }

    // Skill Quiz
    const quizForm = document.getElementById('skill-quiz');
    const quizResult = document.getElementById('quiz-result');
    if (quizForm) {
        quizForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const interest = quizForm.querySelector('select:nth-child(1)').value;
            const level = quizForm.querySelector('select:nth-child(2)').value;
            let recommendation = '';
            if (interest === 'coding') recommendation = level === 'beginner' ? 'Python Coding' : 'Advanced Web Development';
            else if (interest === 'data') recommendation = 'Data Annotation';
            else if (interest === 'agri') recommendation = 'Agri-Tech Apps';
            else if (interest === 'marketing') recommendation = 'Digital Marketing';
            quizResult.innerHTML = `<p>Recommended Course: <strong>${recommendation}</strong>! <a href="training.html#signup" class="btn">Enroll Now</a></p>`;
            quizResult.scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Newsletter Form
    const newsletterForm = document.querySelector('.newsletter');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterForm.querySelector('input').value;
            alert(`Thank you for subscribing with ${email}! You'll receive updates soon.`);
            newsletterForm.reset();
        });
    }

    // FAQ Search
    const faqSearch = document.getElementById('faq-search');
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqSearch) {
        faqSearch.addEventListener('input', () => {
            const query = faqSearch.value.toLowerCase();
            faqItems.forEach(item => {
                const question = item.querySelector('h3').textContent.toLowerCase();
                const answer = item.querySelector('p').textContent.toLowerCase();
                item.style.display = (question.includes(query) || answer.includes(query)) ? 'block' : 'none';
            });
        });
    }

    // FAQ Toggle
    window.toggleFAQ = (element) => {
        const faqItem = element.parentElement;
        faqItem.classList.toggle('active');
    };

    // Chatbot
    const chatbot = document.getElementById('chatbot');
    const chatbotMessages = document.getElementById('chatbot-messages');
    if (chatbot && chatbotMessages) {
        chatbot.addEventListener('click', () => {
            chatbotMessages.style.display = chatbotMessages.style.display === 'block' ? 'none' : 'block';
            if (chatbotMessages.innerHTML === '') {
                chatbotMessages.innerHTML = `
                    <p>Hi! How can I assist you?</p>
                    <button class="btn" onclick="chatbotReply('courses')">Explore Courses</button>
                    <button class="btn" onclick="chatbotReply('jobs')">Find Jobs</button>
                    <button class="btn" onclick="chatbotReply('contact')">Contact Us</button>
                `;
            }
        });

        window.chatbotReply = (option) => {
            if (option === 'courses') {
                chatbotMessages.innerHTML = `
                    <p>Our courses include Python Coding, Data Annotation, Agri-Tech Apps, and Digital Marketing.</p>
                    <a href="training.html#signup" class="btn">Enroll Now</a>
                    <button class="btn" onclick="chatbotReset()">Back</button>
                `;
            } else if (option === 'jobs') {
                chatbotMessages.innerHTML = `
                    <p>Explore remote and local tech jobs on our Jobs page!</p>
                    <a href="jobs.html" class="btn">See Jobs</a>
                    <button class="btn" onclick="chatbotReset()">Back</button>
                `;
            } else if (option === 'contact') {
                chatbotMessages.innerHTML = `
                    <p>Contact us at info@techbridgeea.org or +254714392009.</p>
                    <a href="contact.html" class="btn">Go to Contact</a>
                    <button class="btn" onclick="chatbotReset()">Back</button>
                `;
            }
        };

        window.chatbotReset = () => {
            chatbotMessages.innerHTML = `
                <p>Hi! How can I assist you?</p>
                <button class="btn" onclick="chatbotReply('courses')">Explore Courses</button>
                <button class="btn" onclick="chatbotReply('jobs')">Find Jobs</button>
                <button class="btn" onclick="chatbotReply('contact')">Contact Us</button>
            `;
        };
    }

    // Event Calendar (Mock Add to Calendar)
    document.querySelectorAll('.add-to-calendar').forEach(button => {
        button.addEventListener('click', () => {
            const eventTitle = button.parentElement.querySelector('h3').textContent;
            alert(`Added "${eventTitle}" to your calendar!`);
        });
    });

    // Share Buttons (Mock X Share)
    document.querySelectorAll('.share-btn').forEach(button => {
        button.addEventListener('click', () => {
            const text = button.parentElement.querySelector('p').textContent;
            alert(`Share on X: ${text}`);
        });
    });

    // Analytics Chart
    const impactChart = document.getElementById('impact-chart');
    if (impactChart) {
        new Chart(impactChart, {
            type: 'bar',
            data: {
                labels: ['Youth Trained', 'Jobs Created', 'Women Empowered', 'Course Completion'],
                datasets: [{
                    label: 'TechBridge Impact',
                    data: [500, 200, 50, 75],
                    backgroundColor: ['#1E3A8A', '#06B6D4', '#F97316', '#1F2937'],
                    borderColor: ['#FFFFFF'],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        title: { display: true, text: 'Impact Metrics' }
                    }
                }
            }
        });
    }
});