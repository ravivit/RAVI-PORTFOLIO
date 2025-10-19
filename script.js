// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initThemeToggle();
    initSkillBars();
    initProjectFilters();
    initServiceModal();
    initContactForm();
    initScrollAnimations();
    updateCopyrightYear();
});

// Navigation functionality
function initNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
    }
    
    // Sticky navigation
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.padding = '0.5rem 0';
            navbar.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.padding = '1rem 0';
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });
    
    // Active section highlighting
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Theme toggle functionality
function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('i');
    
    // Check for saved theme preference or default to light
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme, themeIcon);
    
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme, themeIcon);
    });
}

function updateThemeIcon(theme, icon) {
    if (theme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// Animated skill bars
function initSkillBars() {
    const skillProgressElements = document.querySelectorAll('.skill-progress');
    
    // Create intersection observer for skill bars
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const width = progressBar.getAttribute('data-width');
                progressBar.style.width = `${width}%`;
                observer.unobserve(progressBar);
            }
        });
    }, { threshold: 0.5 });
    
    skillProgressElements.forEach(bar => {
        observer.observe(bar);
    });
}

// Project filtering
function initProjectFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 100);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Service modal functionality
function initServiceModal() {
    const serviceButtons = document.querySelectorAll('.service-btn');
    const modal = document.getElementById('serviceModal');
    const closeModal = document.querySelector('.close-modal');
    const serviceName = document.getElementById('service-name');
    const selectedService = document.getElementById('selected-service');
    
    serviceButtons.forEach(button => {
        button.addEventListener('click', function() {
            const service = this.getAttribute('data-service');
            serviceName.textContent = service;
            selectedService.value = service;
            modal.style.display = 'flex';
        });
    });
    
    closeModal.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // Service form submission
    const serviceForm = document.getElementById('serviceForm');
    if (serviceForm) {
        serviceForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Here you would typically send the form data to a server
            alert(`Thank you for your interest in ${selectedService.value} services! I'll get back to you soon.`);
            modal.style.display = 'none';
            serviceForm.reset();
        });
    }
}

// Contact form functionality
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');
            
            // Here you would typically send the form data to a server
            // For now, we'll just show a success message
            alert(`Thank you for your message, ${name}! I'll get back to you soon.`);
            contactForm.reset();
            
            // Reset floating labels
            const labels = contactForm.querySelectorAll('label');
            labels.forEach(label => {
                label.style.top = '1rem';
                label.style.left = '1rem';
                label.style.fontSize = '1rem';
                label.style.color = '';
            });
        });
        
        // Floating labels functionality
        const formInputs = contactForm.querySelectorAll('input, textarea');
        formInputs.forEach(input => {
            input.addEventListener('focus', function() {
                const label = this.previousElementSibling;
                if (label && label.tagName === 'LABEL') {
                    label.style.top = '-0.5rem';
                    label.style.left = '0.8rem';
                    label.style.fontSize = '0.8rem';
                    label.style.color = '#3a86ff';
                }
            });
            
            input.addEventListener('blur', function() {
                if (this.value === '') {
                    const label = this.previousElementSibling;
                    if (label && label.tagName === 'LABEL') {
                        label.style.top = '1rem';
                        label.style.left = '1rem';
                        label.style.fontSize = '1rem';
                        label.style.color = '';
                    }
                }
            });
        });
    }
}

// Scroll animations
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.service-card, .project-card, .certification-card, .achievement-item, .video-card, .short-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Update copyright year
function updateCopyrightYear() {
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// Typewriter effect
document.addEventListener('DOMContentLoaded', function() {
    const typewriterElement = document.querySelector('.typewriter');
    if (typewriterElement) {
        const texts = ['Software Developer', 'Web Designer', 'Freelancer'];
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;
        
        function type() {
            const currentText = texts[textIndex];
            
            if (isDeleting) {
                typewriterElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50;
            } else {
                typewriterElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 100;
            }
            
            if (!isDeleting && charIndex === currentText.length) {
                isDeleting = true;
                typingSpeed = 1000; // Pause at end
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                typingSpeed = 500; // Pause before starting next
            }
            
            setTimeout(type, typingSpeed);
        }
        
        // Start the typewriter effect after a delay
        setTimeout(type, 1000);
    }
});



// Experience section animation
function initExperienceAnimations() {
    const experienceCards = document.querySelectorAll('.experience-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 200); // Staggered animation
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    experienceCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Update DOMContentLoaded event listener
document.addEventListener('DOMContentLoaded', function() {
    // ... existing code ...
    initExperienceAnimations();
    // ... existing code ...
});






// AI Chatbot with Smart Mock Responses
function initChatbot() {
    const chatbotToggle = document.getElementById('chatbot-toggle');
    const chatbotContainer = document.getElementById('chatbot-container');
    const chatbotClose = document.getElementById('chatbot-close');
    const chatbotInput = document.getElementById('chatbot-input');
    const sendBtn = document.getElementById('send-btn');
    const chatbotMessages = document.getElementById('chatbot-messages');
    const quickBtns = document.querySelectorAll('.quick-btn');

    // Toggle chatbot
    chatbotToggle.addEventListener('click', () => {
        chatbotContainer.classList.toggle('active');
    });

    // Close chatbot
    chatbotClose.addEventListener('click', () => {
        chatbotContainer.classList.remove('active');
    });

    // Send message function
    function sendMessage() {
        const message = chatbotInput.value.trim();
        if (message) {
            addMessage(message, 'user');
            chatbotInput.value = '';
            
            // Show typing indicator
            showTypingIndicator();
            
            // Simulate AI thinking
            setTimeout(() => {
                removeTypingIndicator();
                generateSmartAIResponse(message);
            }, 1000 + Math.random() * 1000); // Random delay for realism
        }
    }

    // Send button click
    sendBtn.addEventListener('click', sendMessage);

    // Enter key press
    chatbotInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    // Quick action buttons
    quickBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const query = btn.getAttribute('data-query');
            chatbotInput.value = query;
            sendMessage();
        });
    });

    // Add message to chat
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const avatarDiv = document.createElement('div');
        avatarDiv.className = 'message-avatar';
        
        if (sender === 'bot') {
            avatarDiv.innerHTML = `
                <div class="mini-robot">
                    <div class="robot-face">
                        <div class="eye left-eye"></div>
                        <div class="eye right-eye"></div>
                    </div>
                </div>
            `;
        } else {
            avatarDiv.innerHTML = '<div class="user-avatar">👤</div>';
        }
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        
        const messageText = document.createElement('p');
        messageText.innerHTML = text;
        
        const timeSpan = document.createElement('span');
        timeSpan.className = 'message-time';
        timeSpan.textContent = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        
        contentDiv.appendChild(messageText);
        contentDiv.appendChild(timeSpan);
        
        messageDiv.appendChild(avatarDiv);
        messageDiv.appendChild(contentDiv);
        
        chatbotMessages.appendChild(messageDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    // Show typing indicator
    function showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot-message';
        typingDiv.id = 'typing-indicator';
        
        typingDiv.innerHTML = `
            <div class="message-avatar">
                <div class="mini-robot">
                    <div class="robot-face">
                        <div class="eye left-eye"></div>
                        <div class="eye right-eye"></div>
                    </div>
                </div>
            </div>
            <div class="message-content">
                <div class="typing-indicator">
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                </div>
            </div>
        `;
        
        chatbotMessages.appendChild(typingDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    // Remove typing indicator
    function removeTypingIndicator() {
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }

    // Generate Smart AI Response (No API Needed)
    function generateSmartAIResponse(userMessage) {
        const lowerMessage = userMessage.toLowerCase();
        let response = '';

        // Ravi-related questions
        if (lowerMessage.includes('ravi') || lowerMessage.includes('kasaudhan') || lowerMessage.includes('rudra')) {
            if (lowerMessage.includes('skill') || lowerMessage.includes('technology') || lowerMessage.includes('tech')) {
                response = `Ravi is proficient in:<br><br>
                <strong>Frontend:</strong> React.js, JavaScript, TypeScript, HTML5, CSS3<br>
                <strong>Backend:</strong> Node.js, Express.js, REST APIs<br>
                <strong>Databases:</strong> MongoDB, MySQL, Firebase<br>
                <strong>Cloud & DevOps:</strong> AWS, Docker, Git, CI/CD<br>
                <strong>Tools:</strong> VS Code, Figma, Postman, Chrome DevTools<br><br>
                He's continuously learning new technologies and frameworks! 🚀`;
                
            } else if (lowerMessage.includes('project') || lowerMessage.includes('portfolio')) {
                response = `Ravi has built several impressive projects:<br><br>
                🎓 <strong>EduConnect Bharat</strong> - AI-powered education platform with 40% improved accessibility<br>
                💧 <strong>Water Quality Prediction</strong> - Machine learning model with 95% accuracy using Python<br>
                🌐 <strong>Portfolio Website</strong> - This responsive website built with HTML, CSS, JavaScript<br>
                🛒 <strong>E-Commerce Platform</strong> - Full-stack application with React and Node.js<br>
                📊 <strong>Social Media Dashboard</strong> - Analytics platform with data visualization<br><br>
                Each project demonstrates different aspects of his technical expertise!`;
                
            } else if (lowerMessage.includes('experience') || lowerMessage.includes('work') || lowerMessage.includes('intern')) {
                response = `Ravi's professional journey includes:<br><br>
                🏫 <strong>IIT Guwahati</strong> - CA Summer Intern (Feb 2022 - May 2022)<br>
                &nbsp;&nbsp;∙ Executed Anudaksh Program and cloud-based experiments<br>
                &nbsp;&nbsp;∙ Improved technical proficiency by 20%<br><br>
                🛰️ <strong>ISRO IIRS</strong> - Trainee (Sep 2022 - Dec 2022)<br>
                &nbsp;&nbsp;∙ Trained on remote sensing and geospatial tools<br>
                &nbsp;&nbsp;∙ Worked with satellite data under expert mentorship<br><br>
                💻 <strong>Prodigy InfoTech</strong> - Web Developer Intern (May 2024 - Aug 2024)<br>
                &nbsp;&nbsp;∙ Developed responsive web applications<br>
                &nbsp;&nbsp;∙ Improved load speed by 30% and engagement by 20%<br><br>
                🚀 <strong>KodFolio</strong> - Founder (2022-2024)<br>
                &nbsp;&nbsp;∙ Ran successful digital services company for 2 years`;
                
            } else if (lowerMessage.includes('education') || lowerMessage.includes('college') || lowerMessage.includes('degree')) {
                response = `Ravi is pursuing <strong>B.Tech in Computer Science & Engineering</strong> at <strong>Vellore Institute of Technology</strong> (2021-2025).<br><br>
                His academic journey includes:<br>
                • Strong foundation in Data Structures & Algorithms<br>
                • Expertise in Database Management Systems<br>
                • Knowledge of Computer Networks and Operating Systems<br>
                • Practical experience through projects and internships`;
                
            } else if (lowerMessage.includes('certificate') || lowerMessage.includes('certification')) {
                response = `Ravi has completed several valuable certifications:<br><br>
                ✅ <strong>AWS Certified Cloud Practitioner</strong> - Amazon<br>
                ✅ <strong>J.P. Morgan Software Engineering</strong> - Job Simulation<br>
                ✅ <strong>Microsoft Career Essentials</strong> - Software Development<br>
                ✅ <strong>Oracle Cloud Infrastructure</strong> - Foundations<br>
                ✅ <strong>Bank of America</strong> - Investment Banking Simulation<br>
                ✅ <strong>Google Computer Networking</strong> - Coursera<br><br>
                These certifications validate his skills across cloud, software development, and finance domains.`;
                
            } else {
                response = `Ravi Kasaudhan is a passionate <strong>Software Developer</strong> with expertise in modern web technologies. He specializes in building scalable applications and has experience across full-stack development, cloud computing, and AI/ML projects.<br><br>
                <strong>Key Highlights:</strong><br>
                • 3+ years of programming experience<br>
                • 10+ completed projects<br>
                • 600+ LeetCode problems solved<br>
                • Multiple internships at top institutions<br>
                • Founder of successful startup<br><br>
                What specific aspect of his profile interests you?`;
            }
        }
        // General knowledge questions
        else if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('namaste') || lowerMessage.includes('hey')) {
            response = `Namaste! 👋 I'm <strong>Rudra AI</strong>, Ravi's intelligent assistant!<br><br>
            I can help you with:<br>
            • <strong>Ravi's portfolio</strong> - skills, projects, experience<br>
            • <strong>Technology questions</strong> - programming, web development<br>
            • <strong>General knowledge</strong> - various topics<br>
            • <strong>Career advice</strong> - tech industry insights<br><br>
            What would you like to know today? 😊`;
            
        } else if (lowerMessage.includes('how are you') || lowerMessage.includes('how do you do')) {
            response = `I'm functioning optimally! 🤖 As an AI assistant, I'm always ready to help you learn about Ravi's amazing work or answer any questions you might have. What's on your mind?`;
            
        } else if (lowerMessage.includes('what can you do') || lowerMessage.includes('help')) {
            response = `I'm your gateway to understanding <strong>Ravi Kasaudhan's</strong> impressive portfolio! Here's what I can help with:<br><br>
            🔧 <strong>Technical Skills</strong> - His expertise in various technologies<br>
            🚀 <strong>Projects</strong> - Detailed information about his work<br>
            💼 <strong>Experience</strong> - Professional journey and internships<br>
            🎓 <strong>Education & Certifications</strong> - Academic background<br>
            🌟 <strong>Achievements</strong> - Hackathons, awards, recognitions<br>
            💡 <strong>Tech Insights</strong> - Programming tips and knowledge<br><br>
            Feel free to ask me anything specific!`;
            
        } else if (lowerMessage.includes('weather')) {
            response = `🌤️ I'd need your location to provide accurate weather information. You can check reliable weather services or enable location sharing for precise forecasts!`;
            
        } else if (lowerMessage.includes('time')) {
            const now = new Date();
            response = `🕒 The current time is: <strong>${now.toLocaleTimeString()}</strong><br>
            Date: <strong>${now.toLocaleDateString()}</strong><br>
            Location: <strong>India Standard Time (IST)</strong>`;
            
        } else if (lowerMessage.includes('joke') || lowerMessage.includes('funny')) {
            const jokes = [
                "Why do programmers prefer dark mode? Because light attracts bugs! 🐛",
                "Why did the developer go broke? Because he used up all his cache! 💰",
                "What's a programmer's favorite hangout place? The Foo Bar! 🍻",
                "Why do Java developers wear glasses? Because they can't C#! 😎",
                "How many programmers does it take to change a light bulb? None, that's a hardware problem! 💡"
            ];
            response = jokes[Math.floor(Math.random() * jokes.length)];
            
        } else if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
            response = `You're welcome! 😊 I'm glad I could help. If you have any more questions about Ravi's work or anything else, feel free to ask!`;
            
        } else if (lowerMessage.includes('bye') || lowerMessage.includes('goodbye') || lowerMessage.includes('see you')) {
            response = `Goodbye! 👋 It was great chatting with you. Feel free to return anytime you want to learn more about Ravi's amazing work or discuss technology!`;
            
        } else if (lowerMessage.includes('ai') || lowerMessage.includes('artificial intelligence')) {
            response = `Artificial Intelligence is fascinating! 🤖 AI refers to computer systems that can perform tasks typically requiring human intelligence, like understanding language, recognizing patterns, and making decisions.<br><br>
            <strong>Types of AI:</strong><br>
            • Machine Learning - Algorithms that learn from data<br>
            • Natural Language Processing - Understanding human language<br>
            • Computer Vision - Interpreting visual information<br>
            • Robotics - Physical AI systems<br><br>
            Ravi has worked on AI projects like EduConnect Bharat with chatbot integration!`;
            
        } else if (lowerMessage.includes('programming') || lowerMessage.includes('coding') || lowerMessage.includes('develop')) {
            response = `Programming is all about solving problems with code! 💻<br><br>
            <strong>Popular Languages:</strong><br>
            • JavaScript - Web development<br>
            • Python - AI/ML and data science<br>
            • Java - Enterprise applications<br>
            • C++ - System programming<br>
            • Go - Backend and cloud services<br><br>
            Ravi primarily works with JavaScript ecosystem (React, Node.js) and Python for machine learning projects.`;
            
        } else if (lowerMessage.includes('india') || lowerMessage.includes('bharat')) {
            response = `🇮🇳 India is an incredible country with rich cultural heritage and rapid technological growth!<br><br>
            <strong>Tech in India:</strong><br>
            • Third-largest startup ecosystem globally<br>
            • Major IT and software services hub<br>
            • Growing AI and machine learning adoption<br>
            • Digital transformation initiatives<br><br>
            Ravi is part of India's vibrant tech community, contributing through his projects and skills!`;
            
        } else {
            // Generic response for unknown questions
            response = `I understand you're asking about: "<strong>${userMessage}</strong>"<br><br>
            As Rudra AI, I'm specialized in helping you discover <strong>Ravi Kasaudhan's</strong> impressive technical portfolio and answering technology-related questions.<br><br>
            <strong>I can best assist with:</strong><br>
            • Ravi's skills, projects, and experience<br>
            • Web development and programming topics<br>
            • Technology trends and insights<br>
            • Career guidance in tech<br><br>
            Would you like to know something specific about Ravi's work or technology in general?`;
        }
        
        addMessage(response, 'bot');
    }
}

// Initialize chatbot when DOM loads
document.addEventListener('DOMContentLoaded', function() {
    initChatbot();
    console.log('🤖 Smart AI Chatbot initialized - No API needed!');
});