// Disable right-click context menu globally
document.addEventListener('contextmenu', event => event.preventDefault());

document.addEventListener('DOMContentLoaded', () => {
    // =========================================================
    // Responsive Header Navigation & Sticky Scroll State
    // =========================================================
    const mainHeader = document.getElementById('mainHeader');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const siteNav = document.getElementById('siteNav');

    const syncNavAccessibility = () => {
        if (!siteNav) return;
        if (window.innerWidth >= 768) {
            siteNav.removeAttribute('aria-hidden');
        } else {
            siteNav.setAttribute('aria-hidden', String(!siteNav.classList.contains('is-open')));
        }
    };

    const closeMobileMenu = () => {
        if (!siteNav || !mobileMenuBtn) return;
        siteNav.classList.remove('is-open');
        mobileMenuBtn.classList.remove('is-open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        syncNavAccessibility();
    };

    const toggleMobileMenu = () => {
        if (!siteNav || !mobileMenuBtn) return;
        const willOpen = !siteNav.classList.contains('is-open');
        siteNav.classList.toggle('is-open', willOpen);
        mobileMenuBtn.classList.toggle('is-open', willOpen);
        mobileMenuBtn.setAttribute('aria-expanded', String(willOpen));
        syncNavAccessibility();
    };

    if (mobileMenuBtn && siteNav) {
        syncNavAccessibility();

        mobileMenuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleMobileMenu();
        });

        siteNav.querySelectorAll('a.nav-link, .mobile-nav-cta button, .mobile-nav-cta a').forEach(el => {
            el.addEventListener('click', () => {
                closeMobileMenu();
            });
        });

        document.addEventListener('click', (e) => {
            if (siteNav.classList.contains('is-open') && mainHeader && !mainHeader.contains(e.target)) {
                closeMobileMenu();
            }
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth >= 768) {
                closeMobileMenu();
            } else {
                syncNavAccessibility();
            }
        });
    }

    // Close menu or modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;

        if (siteNav && siteNav.classList.contains('is-open')) {
            closeMobileMenu();
            if (mobileMenuBtn) mobileMenuBtn.focus();
        }

        const modal = document.getElementById('globalApplyModal');
        if (modal && modal.classList.contains('active')) {
            window.closeApplyModal();
        }
    });

    // Active Link Highlight
    const rawPath = window.location.pathname.split('/').pop();
    const currentPath = rawPath && rawPath.length > 0 ? rawPath : 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        const href = link.getAttribute('href') || '';
        const linkPath = href.split('#')[0];
        if (linkPath === currentPath || (currentPath === 'course-details.html' && linkPath === 'courses.html')) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
        } else {
            link.classList.remove('active');
            link.removeAttribute('aria-current');
        }
    });

    // Sticky Header Scroll Elevation
    const updateHeaderScrollState = () => {
        if (!mainHeader) return;
        mainHeader.classList.toggle('is-scrolled', window.scrollY > 10);
    };

    if (mainHeader) {
        updateHeaderScrollState();
        window.addEventListener('scroll', updateHeaderScrollState, { passive: true });
    }
});


// Modern Admission Enquiry Modal Logic
document.addEventListener('DOMContentLoaded', () => {
    if (!document.getElementById('globalApplyModal')) {
        const modalHtml = `
            <div id="globalApplyModal" class="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modalTitleHeading">
                <div class="modal-content">
                    <button class="modal-close" onclick="closeApplyModal()" type="button" aria-label="Close modal"><i data-lucide="x"></i></button>
                    <h2 id="modalTitleHeading" class="modal-title">Admission Enquiry</h2>
                    <p class="modal-subtitle">Please fill in your details for admission at Sankalp Academy.</p>
                    <form id="globalApplyForm" onsubmit="submitApplyModal(event)">
                        <div class="form-group">
                            <label for="modalStudentName">Student Name</label>
                            <input type="text" id="modalStudentName" class="form-input" placeholder="Enter your full name" autocomplete="name" required>
                        </div>
                        <div class="form-group">
                            <label for="modalMobile">Mobile Number</label>
                            <input type="tel" id="modalMobile" class="form-input" placeholder="10-digit mobile number" inputmode="numeric" maxlength="14" autocomplete="tel" required>
                        </div>
                        <div class="form-group">
                            <label for="modalCourse">Select Course</label>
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
                            <label for="modalMessage">Message (optional)</label>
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

        const modalEl = document.getElementById('globalApplyModal');
        if (modalEl) {
            modalEl.addEventListener('click', (e) => {
                if (e.target === modalEl) {
                    window.closeApplyModal();
                }
            });
        }

        if (window.lucide) {
            lucide.createIcons();
        }
    }
});

window.openApplyModal = function() {
    const modal = document.getElementById('globalApplyModal');
    if (modal) {
        modal.classList.remove('active');
        void modal.offsetWidth;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
};

window.closeApplyModal = function() {
    const modal = document.getElementById('globalApplyModal');
    if (modal) {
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

    let whatsappText = `Hello Sankalp Academy,\n\nStudent Name: ${name}\nMobile: ${phone}\n\nI would like to make an admission enquiry for the ${course} course.\n\nPlease provide me with the course details, fees, and admission process.`;

    if (message) {
        whatsappText += `\n\nMy Question: ${message}`;
    }

    whatsappText += `\n\nThank you.`;

    window.open(`https://wa.me/918808800266?text=${encodeURIComponent(whatsappText)}`, '_blank', 'noopener,noreferrer');
    window.closeApplyModal();
    document.getElementById('globalApplyForm').reset();
};
