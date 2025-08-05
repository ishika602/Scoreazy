
       
        document.getElementById('mobileMenuBtn').addEventListener('click', function() {
            document.getElementById('navLinks').classList.toggle('active');
            this.querySelector('i').classList.toggle('fa-times');
            this.querySelector('i').classList.toggle('fa-bars');
        });
        
        
        document.querySelectorAll('.faq-question').forEach(question => {
            question.addEventListener('click', () => {
                const item = question.parentNode;
                item.classList.toggle('active');
                
                
                document.querySelectorAll('.faq-item').forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        otherItem.classList.remove('active');
                    }
                });
            });
        });
        
        
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                if (this.getAttribute('href') === '#') return;
                
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                   
                    document.getElementById('navLinks').classList.remove('active');
                    document.getElementById('mobileMenuBtn').querySelector('i').classList.remove('fa-times');
                    document.getElementById('mobileMenuBtn').querySelector('i').classList.add('fa-bars');
                    
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
       
        const enrollBtns = document.querySelectorAll('.enroll-btn, #enrollBtn, #ctaEnrollBtn');
        const modal = document.getElementById('enrollModal');
        const closeModal = document.getElementById('closeModal');
        const enrollForm = document.getElementById('enrollForm');
        const toast = document.getElementById('toast');
        
        enrollBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        });
        
        closeModal.addEventListener('click', () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        });
        
      
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
        
      
        enrollForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            
            enrollForm.reset();
            
            
            modal.classList.remove('active');
            document.body.style.overflow = '';
            
            
            toast.classList.add('active');
            
            
            setTimeout(() => {
                toast.classList.remove('active');
            }, 3000);
        });
        
      
        const newsletterForm = document.getElementById('newsletterForm');
        
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            
            newsletterForm.reset();
            
           
            toast.textContent = "Thanks for subscribing to our newsletter!";
            toast.classList.add('active');
            
            
            setTimeout(() => {
                toast.classList.remove('active');
                toast.textContent = "Thank you for your interest! We'll contact you soon.";
            }, 3000);
        });
        
       
        const pricingTabs = document.querySelectorAll('.pricing-tab');
        
        pricingTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                
                pricingTabs.forEach(t => t.classList.remove('active'));
                
               
                tab.classList.add('active');
                
              
                document.querySelectorAll('.pricing-content').forEach(content => {
                    content.classList.remove('active');
                });
                
                
                const tabId = tab.getAttribute('data-tab') + 'Pricing';
                document.getElementById(tabId).classList.add('active');
            });
        });
        
       
        window.addEventListener('scroll', () => {
            const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
            const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrollProgress = (scrollTop / scrollHeight) * 100;
            document.getElementById('progressBar').style.width = scrollProgress + '%';
            
            
            if (scrollTop > 500) {
                document.getElementById('backToTop').classList.add('active');
            } else {
                document.getElementById('backToTop').classList.remove('active');
            }
            
           
            if (scrollTop > 50) {
                document.getElementById('header').classList.add('scrolled');
            } else {
                document.getElementById('header').classList.remove('scrolled');
            }
        });
        
        
        document.getElementById('backToTop').addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
       
        function animateOnScroll() {
            const elements = document.querySelectorAll('.feature-card, .detail-item, .testimonial-card, .pricing-card');
            
            elements.forEach(element => {
                const elementPosition = element.getBoundingClientRect().top;
                const screenPosition = window.innerHeight / 1.2;
                
                if (elementPosition < screenPosition) {
                    element.classList.add('animate__animated', 'animate__fadeInUp');
                }
            });
        }
        
        window.addEventListener('scroll', animateOnScroll);
        window.addEventListener('load', animateOnScroll);
  