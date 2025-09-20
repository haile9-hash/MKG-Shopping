 // Theme toggle functionality
        const themeToggle = document.getElementById('theme-toggle');
        const themeIcon = themeToggle.querySelector('i');
        
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            if (document.body.classList.contains('dark-mode')) {
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
            } else {
                themeIcon.classList.remove('fa-sun');
                themeIcon.classList.add('fa-moon');
            }
        });

        // Mobile menu functionality
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('nav-menu');
        
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        document.querySelectorAll('nav a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });

        // Chatbot functionality
        document.querySelector('.chat-button').addEventListener('click', function() {
            const chatWindow = document.querySelector('.chat-window');
            chatWindow.style.display = chatWindow.style.display === 'flex' ? 'none' : 'flex';
        });

        document.querySelector('.chat-input button').addEventListener('click', sendMessage);
        document.querySelector('.chat-input input').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });

        function sendMessage() {
            const input = document.querySelector('.chat-input input');
            const message = input.value.trim();
            
            if (message) {
                // Add user message
                addMessage(message, 'user');
                input.value = '';
                
                // Simulate bot response after a short delay
                setTimeout(() => {
                    let botResponse = getBotResponse(message);
                    addMessage(botResponse, 'bot');
                }, 1000);
            }
        }

        function addMessage(text, sender) {
            const messagesContainer = document.querySelector('.chat-messages');
            const messageElement = document.createElement('div');
            messageElement.classList.add('message', sender);
            messageElement.textContent = text;
            messagesContainer.appendChild(messageElement);
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }

        function getBotResponse(message) {
            message = message.toLowerCase();
            
            if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
                return 'Hello! How can I assist you with your shopping today?';
            } else if (message.includes('delivery') || message.includes('deliver')) {
                return 'We offer free delivery in Bahirdar and Addis Ababa. For other areas, delivery charges may apply.';
            } else if (message.includes('price') || message.includes('cost')) {
                return 'Our prices are very competitive. Could you please specify which product you\'re asking about?';
            } else if (message.includes('order') || message.includes('shein')) {
                return 'We accept orders from Shein. Please send us the product link and we\'ll give you the price.';
            } else if (message.includes('tax') || message.includes('free')) {
                return 'We offer 6 months tax-free shopping on all our products!';
            } else if (message.includes('contact') || message.includes('number')) {
                return 'You can contact us at 0903789109 or on Telegram @MKG4444';
            } else if (message.includes('product') || message.includes('item')) {
                return 'We offer perfumes, electronics, cosmetics, and jewelry. Which category are you interested in?';
            } else {
                return 'Thank you for your message. Our team will get back to you shortly. Is there anything else I can help with?';
            }
        }
             // Form submission handling
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Simple validation
            if (!name || !email || !message) {
                alert('Please fill in all required fields');
                return;
            }
            
            // In a real application, you would send this data to a server
            // For now, we'll just show a success message
            alert('Thank you for your message, ' + name + '! We will get back to you soon.');
            
            // Reset the form
            this.reset();
        });

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const headerHeight = document.querySelector('header').offsetHeight;
                    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Highlight active navigation link based on scroll position
        window.addEventListener('scroll', function() {
            const sections = document.querySelectorAll('section');
            const navLinks = document.querySelectorAll('nav a');
            let currentSection = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                
                if (window.scrollY >= sectionTop - 100) {
                    currentSection = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + currentSection) {
                    link.classList.add('active');
                }
            });
        });

        // Product category exploration
        document.querySelectorAll('.category .cta-button').forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const category = this.parentElement.querySelector('h3').textContent;
                addMessage(`I'm interested in ${category}. Can you tell me more?`, 'user');
                
                // Show chat window if not already visible
                const chatWindow = document.querySelector('.chat-window');
                chatWindow.style.display = 'flex';
                
                // Auto-response from bot
                setTimeout(() => {
                    addMessage(`Great choice! We have a wide selection of ${category}. What specific information are you looking for?`, 'bot');
                }, 1000);
            });
        });

        // Initialize page
        window.addEventListener('load', function() {
            // Set initial active nav link based on scroll position
            const event = new Event('scroll');
            window.dispatchEvent(event);
            
            // Check for prefers-color-scheme and set theme accordingly
            if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                document.body.classList.add('dark-mode');
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
            }
        });