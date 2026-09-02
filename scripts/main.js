// Disable right-click context menu globally
document.addEventListener('contextmenu', event => event.preventDefault());

document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.querySelector('.nav-links');
    const headerActions = document.querySelector('.header-actions');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.backgroundColor = 'var(--surface)';
            navLinks.style.padding = '1rem';
            navLinks.style.boxShadow = 'var(--shadow-md)';
            navLinks.style.zIndex = '999';
            
            // Dropdown menus in mobile
            const dropdowns = document.querySelectorAll('.dropdown-menu');
            dropdowns.forEach(menu => {
                menu.style.position = 'static';
                menu.style.boxShadow = 'none';
                menu.style.paddingLeft = '1rem';
                menu.style.display = 'none';
                menu.style.opacity = '1';
                menu.style.visibility = 'visible';
            });

            const dropdownToggles = document.querySelectorAll('.dropdown > a');
            dropdownToggles.forEach(toggle => {
                toggle.addEventListener('click', (e) => {
                    e.preventDefault();
                    const menu = toggle.nextElementSibling;
                    menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
                });
            });
        });
        
        // Reset inline styles on resize to prevent broken layout
        window.addEventListener('resize', () => {
            if (window.innerWidth >= 768) {
                navLinks.style.display = '';
                navLinks.style.flexDirection = '';
                navLinks.style.position = '';
                navLinks.style.top = '';
                navLinks.style.left = '';
                navLinks.style.width = '';
                navLinks.style.backgroundColor = '';
                navLinks.style.padding = '';
                navLinks.style.boxShadow = '';
                navLinks.style.zIndex = '';
                
                const dropdowns = document.querySelectorAll('.dropdown-menu');
                dropdowns.forEach(menu => {
                    menu.style.position = '';
                    menu.style.boxShadow = '';
                    menu.style.paddingLeft = '';
                    menu.style.display = '';
                    menu.style.opacity = '';
                    menu.style.visibility = '';
                });
            } else {
                if (navLinks.style.display === 'flex') {
                    // It is open on mobile, ensure styles are correct
                } else {
                    navLinks.style.display = '';
                }
            }
        });
    }

    // Active Link Highlight
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinksList = document.querySelectorAll('.nav-link');
    navLinksList.forEach(link => {
        const linkPath = link.getAttribute('href').split('#')[0];
        if (linkPath === currentPath) {
            link.classList.add('active');
        }
    });

    // Sticky Header
    const mainHeader = document.getElementById('mainHeader');
    if (mainHeader) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                mainHeader.style.padding = '0';
                mainHeader.style.boxShadow = 'var(--shadow-md)';
            } else {
                mainHeader.style.padding = '0';
                mainHeader.style.boxShadow = 'var(--shadow-sm)';
            }
        });
    }

    // Animated Counters
    const counters = document.querySelectorAll('.counter');
    
    const animateCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const speed = 200; // lower is faster
            
            const updateCount = () => {
                const count = +counter.innerText;
                const inc = target / speed;
                
                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 10);
                } else {
                    counter.innerText = target + (target > 100 ? '+' : '');
                }
            };
            
            // Trigger animation when in view
            const observer = new IntersectionObserver((entries) => {
                if(entries[0].isIntersecting) {
                    updateCount();
                    observer.disconnect();
                }
            });
            
            observer.observe(counter);
        });
    }

    animateCounters();
});


// Modern Admission Enquiry Modal Logic
document.addEventListener('DOMContentLoaded', () => {
    if (!document.getElementById('globalApplyModal')) {
        const modalHtml = `
            <div id="globalApplyModal" class="modal-overlay">
                <div class="modal-content">
                    <button class="modal-close" onclick="closeApplyModal()" type="button"><i data-lucide="x"></i></button>
                    <h2 class="modal-title">Admission Enquiry</h2>
                    <p class="modal-subtitle">Please fill in your details for admission at Sankalp Academy.</p>
                    <form id="globalApplyForm" onsubmit="submitApplyModal(event)">
                        <div class="form-group">
                            <label>Student Name</label>
                            <input type="text" id="modalStudentName" class="form-input" placeholder="Enter your full name" required>
                        </div>
                        <div class="form-group">
                            <label>Mobile Number</label>
                            <input type="tel" id="modalMobile" class="form-input" placeholder="Enter your mobile number" required>
                        </div>
                        <div class="form-group">
                            <label>Select Course</label>
                            <select id="modalCourse" class="form-input" required>
                                <option value="" disabled selected>Select a course</option>
                                <option value="ADCA">ADCA</option>
                                <option value="DCA">DCA</option>
                                <option value="ADFA">ADFA</option>
                                <option value="DFA">DFA</option>
                                <option value="ADCA Plus">ADCA Plus</option>
                                <option value="Tally Prime">Tally Prime</option>
                                <option value="CCC">CCC</option>
                                <option value="O-Level">O-Level (NIELIT)</option>
                                <option value="Python">Python</option>
                                <option value="Advance Excel">Advance Excel</option>
                                <option value="DTP">DTP</option>
                                <option value="Graphic Designing">Graphic Designing</option>
                                <option value="Animation & Motion">Animation & Motion</option>
                                <option value="Generative AI">Generative AI</option>
                                <option value="WordPress">WordPress</option>
                                <option value="Web Development">Web Development</option>
                                <option value="Video Editing (Basic)">Video Editing (Basic)</option>
                                <option value="Video Editing (Adv)">Video Editing (Adv)</option>
                                <option value="Other">Other / Not Sure</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Message (optional)</label>
                            <textarea id="modalMessage" class="form-textarea" placeholder="Write any questions you have"></textarea>
                        </div>
                        <button type="submit" class="btn-whatsapp-submit">
                            <i data-lucide="message-circle" class="w-5 h-5 mr-2"></i> Send Enquiry on WhatsApp
                        </button>
                    </form>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHtml);
        if(window.lucide) {
            lucide.createIcons();
        }
    }
});

window.openApplyModal = function() {
    const modal = document.getElementById('globalApplyModal');
    if(modal) {
        // Reset animations by removing and re-adding active class
        modal.classList.remove('active');
        // Force reflow
        void modal.offsetWidth;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
};

window.closeApplyModal = function() {
    const modal = document.getElementById('globalApplyModal');
    if(modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
};

window.submitApplyModal = function(e) {
    e.preventDefault();
    const name = document.getElementById('modalStudentName').value.trim();
    const phone = document.getElementById('modalMobile').value.trim();
    const course = document.getElementById('modalCourse').value;
    const message = document.getElementById('modalMessage').value.trim();
    
    let whatsappText = `Hello Sankalp Academy,%0A%0AStudent Name: ${name}%0A%0AI would like to make an admission enquiry for the ${course} course.%0A%0APlease provide me with the course details, fees, and admission process.`;
    
    if (message) {
        whatsappText += `%0A%0AMy Question: ${message}`;
    }
    
    whatsappText += `%0A%0AThank you.`;
    
    window.open(`https://wa.me/918808800266?text=${whatsappText}`, '_blank');
    window.closeApplyModal();
    document.getElementById('globalApplyForm').reset();
};

