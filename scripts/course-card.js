/**
 * Shared Course Card Component — Sankalp Computer Academy
 * Single source of UI truth used by both index.html (Popular Courses) and courses.html (All Courses).
 */
(function (global) {
    const POPULAR_COURSE_IDS = [
        'adca-plus',
        'o-level',
        'video-editing-basic',
        'tally-prime',
        'ccc',
        'graphic-designing'
    ];

    function escapeHtml(value) {
        return String(value == null ? '' : value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function formatFee(fee) {
        if (!fee) return '';
        const digits = String(fee).replace(/[^0-9]/g, '');
        if (!digits) return String(fee);
        const amount = parseInt(digits, 10);
        return Number.isNaN(amount) ? String(fee) : '\u20B9' + amount.toLocaleString('en-IN');
    }

    function buildWhatsAppUrl(course) {
        const message = [
            'Namaste Sankalp Computer Academy,',
            '',
            `I would like to enquire about the ${course.title} (${course.duration || 'Flexible'}) course.`,
            'Please share the syllabus, batch timings, fees, and admission process.',
            '',
            'Thank you.'
        ].join('\n');

        return `https://wa.me/918808800266?text=${encodeURIComponent(message)}`;
    }

    function createCourseCardHTML(course) {
        const imageSrc = course.image || `https://placehold.co/800x450/f8fafc/111827?text=${encodeURIComponent(course.shortTitle || course.title)}`;
        const formattedFee = formatFee(course.fee);
        const hasCertificate = course.certificate !== false;
        const detailsUrl = `course-details.html?id=${encodeURIComponent(course.id)}`;
        const whatsappUrl = buildWhatsAppUrl(course);

        return `
            <article class="course-card">
                <div class="course-card-media">
                    <span class="course-card-badge">${escapeHtml(course.category)}</span>
                    <img src="${escapeHtml(imageSrc)}" alt="${escapeHtml(course.title)}" width="800" height="450" loading="lazy" decoding="async">
                </div>
                <div class="course-card-body">
                    <h3 class="course-card-title">${escapeHtml(course.shortTitle || course.title)}</h3>
                    <p class="course-card-desc">${escapeHtml(course.overview)}</p>
                    <div class="course-card-meta">
                        <div class="course-meta-row">
                            <span class="course-meta-duration">
                                <i data-lucide="clock" class="w-4 h-4"></i> ${escapeHtml(course.duration || 'Flexible')}
                            </span>
                            ${formattedFee ? `<span class="course-meta-fee">Fee: <strong>${escapeHtml(formattedFee)}</strong></span>` : ''}
                        </div>
                        ${hasCertificate ? `
                        <span class="course-meta-cert">
                            <i data-lucide="award" class="w-4 h-4"></i> Certificate Available
                        </span>` : ''}
                    </div>
                    <div class="course-card-actions">
                        <a href="${detailsUrl}" class="btn btn-primary btn-sm">
                            View Details <i data-lucide="arrow-right" class="w-4 h-4"></i>
                        </a>
                        <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" class="course-enquire-link">
                            <i data-lucide="message-circle" class="w-4 h-4"></i> Enquire Now
                        </a>
                    </div>
                </div>
            </article>
        `;
    }

    function getPopularCourses(allCourses) {
        if (!Array.isArray(allCourses)) return [];
        return POPULAR_COURSE_IDS
            .map(id => allCourses.find(course => course.id === id))
            .filter(Boolean);
    }

    function renderCourseGrid({ container, courses, emptyElement }) {
        if (!container) return;

        if (!Array.isArray(courses) || courses.length === 0) {
            container.innerHTML = '';
            if (emptyElement) emptyElement.classList.remove('hidden');
            return;
        }

        if (emptyElement) emptyElement.classList.add('hidden');
        container.innerHTML = courses.map(createCourseCardHTML).join('');

        if (global.lucide && typeof global.lucide.createIcons === 'function') {
            global.lucide.createIcons();
        }
    }

    global.AcademyCourseCards = {
        POPULAR_COURSE_IDS,
        createCourseCardHTML,
        getPopularCourses,
        renderCourseGrid
    };
})(window);
