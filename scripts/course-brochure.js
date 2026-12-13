/**
 * Sankalp Computer Academy — Institutional Course Brochure & Syllabus Generator
 * Pure Vanilla JS + HTML + CSS @media print generator for A4 selectable-text PDFs.
 * Reads exclusively from COURSE_CONFIG, coursesData, COURSE_SYLLABUSES, and AcademyCourseDetails.
 */
(function (global) {
    'use strict';

    const ACADEMY_PROFILE = {
        name: 'Sankalp Computer Academy',
        location: 'Dhobina Chauraha, Fulauna Road, Hyderganj, Ayodhya, Uttar Pradesh, India.',
        phoneDisplay: '+91 8808800266',
        phoneRaw: '8808800266',
        whatsappNumber: '918808800266',
        additionalPhoneDisplay: '+91 8808807636',
        additionalPhoneRaw: '8808807636',
        email: 'sankalpacademy.in@gmail.com',
        website: 'https://www.sankalpacademy.online/',
        websiteShort: 'www.sankalpacademy.online',
        instagramHandle: '@academysankalp.in',
        instagramUrl: 'https://www.instagram.com/academysankalp.in/',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Dhobina+Chauraha%2C+Fulauna+Road%2C+Hyderganj%2C+Ayodhya%2C+Uttar+Pradesh%2C+India',
        timings: 'Monday – Saturday: 7:00 AM – 5:00 PM | Sunday: Closed',
        logoPath: 'assets/logo.png',
        copyright: '© 2027 Sankalp Computer Academy. All Rights Reserved.'
    };

    function escapeHtml(value) {
        return String(value == null ? '' : value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function uniqueCleanList(items, limit) {
        if (!Array.isArray(items)) return [];
        const seen = new Set();
        const out = [];
        for (const raw of items) {
            const cleaned = String(raw == null ? '' : raw).trim();
            if (!cleaned) continue;
            const key = cleaned.toLowerCase();
            if (seen.has(key)) continue;
            seen.add(key);
            out.push(cleaned);
            if (limit && out.length >= limit) break;
        }
        return out;
    }

    /**
     * Format dynamic PDF filename used via document.title during browser Save as PDF.
     * Examples: Sankalp-ADCA-Plus-Course-Brochure, Sankalp-CCC-Course-Brochure, Sankalp-O-Level-Course-Brochure
     */
    function buildBrochureDocumentTitle(course) {
        const raw = (course && (course.shortTitle || course.title || course.id)) || 'Course';
        const slugToken = String(raw)
            .replace(/&/g, ' ')
            .replace(/[()]/g, ' ')
            .replace(/[^a-zA-Z0-9\s-]/g, ' ')
            .trim()
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-');
        return `Sankalp-${slugToken}-Course-Brochure`;
    }

    /**
     * Pure Vanilla JS ISO-18004 Byte-Mode QR Code SVG Generator (Version 3 Level L: 29x29, max 53 bytes).
     * Encodes short verified academy URLs directly into crisp vector SVG modules.
     */
    function buildQrCodeSvg(targetUrl) {
        const text = String(targetUrl || ACADEMY_PROFILE.website);
        const bytes = [];
        for (let i = 0; i < text.length; i++) {
            const code = text.charCodeAt(i);
            if (code < 128) bytes.push(code);
        }

        // Version 3-L holds up to 53 byte-mode characters safely
        if (bytes.length === 0 || bytes.length > 53) {
            return '';
        }

        const SIZE = 29;
        const DATA_CW = 55;
        const EC_CW = 15;
        const RS_GEN = [1, 29, 196, 111, 163, 112, 74, 10, 105, 105, 139, 132, 151, 32, 134, 26];
        const FORMAT_L = [0x77c4, 0x72f3, 0x7daa, 0x789d, 0x662f, 0x6318, 0x6c41, 0x6976];

        // GF(256) log/exp tables with primitive polynomial 0x11D
        const EXP = new Uint8Array(512);
        const LOG = new Uint8Array(256);
        let x = 1;
        for (let i = 0; i < 255; i++) {
            EXP[i] = x;
            LOG[x] = i;
            x <<= 1;
            if (x & 0x100) x ^= 0x11d;
        }
        for (let i = 255; i < 512; i++) {
            EXP[i] = EXP[i - 255];
        }

        // Build bitstream: Byte Mode (0100), 8-bit length, payload, terminator, byte padding
        const bits = [];
        const pushBits = (val, width) => {
            for (let i = width - 1; i >= 0; i--) {
                bits.push((val >> i) & 1);
            }
        };
        pushBits(0b0100, 4);
        pushBits(bytes.length, 8);
        for (let i = 0; i < bytes.length; i++) {
            pushBits(bytes[i], 8);
        }
        pushBits(0, Math.min(4, DATA_CW * 8 - bits.length));
        while (bits.length % 8 !== 0) bits.push(0);

        const dataCodewords = [];
        for (let i = 0; i < bits.length; i += 8) {
            let b = 0;
            for (let k = 0; k < 8; k++) b = (b << 1) | bits[i + k];
            dataCodewords.push(b);
        }
        const padCycle = [0xec, 0x11];
        for (let idx = 0; dataCodewords.length < DATA_CW; idx++) {
            dataCodewords.push(padCycle[idx % 2]);
        }

        // Compute Reed-Solomon parity bytes
        const msg = dataCodewords.concat(new Array(EC_CW).fill(0));
        for (let i = 0; i < DATA_CW; i++) {
            const coef = msg[i];
            if (coef !== 0) {
                for (let j = 0; j < RS_GEN.length; j++) {
                    msg[i + j] ^= EXP[LOG[RS_GEN[j]] + LOG[coef]];
                }
            }
        }
        const allCodewords = dataCodewords.concat(msg.slice(DATA_CW));
        const streamBits = [];
        for (let i = 0; i < allCodewords.length; i++) {
            for (let b = 7; b >= 0; b--) streamBits.push((allCodewords[i] >> b) & 1);
        }
        // Version 3 remainder bits = 7 zeros
        for (let r = 0; r < 7; r++) streamBits.push(0);

        // Initialize 29x29 module grid & function mask
        const base = Array.from({ length: SIZE }, () => new Int8Array(SIZE));
        const isFunc = Array.from({ length: SIZE }, () => new Uint8Array(SIZE));

        const setFunc = (r, c, dark) => {
            if (r >= 0 && r < SIZE && c >= 0 && c < SIZE) {
                base[r][c] = dark ? 1 : 0;
                isFunc[r][c] = 1;
            }
        };

        const placeFinder = (top, left) => {
            for (let dr = -1; dr <= 7; dr++) {
                for (let dc = -1; dc <= 7; dc++) {
                    const r = top + dr;
                    const c = left + dc;
                    if (r < 0 || r >= SIZE || c < 0 || c >= SIZE) continue;
                    const in7 = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
                    const dark = in7 && (
                        dr === 0 || dr === 6 || dc === 0 || dc === 6 ||
                        (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4)
                    );
                    setFunc(r, c, dark);
                }
            }
        };

        placeFinder(0, 0);
        placeFinder(0, SIZE - 7);
        placeFinder(SIZE - 7, 0);

        // Alignment pattern centered at (22, 22) for Version 3
        for (let dr = -2; dr <= 2; dr++) {
            for (let dc = -2; dc <= 2; dc++) {
                const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
                setFunc(22 + dr, 22 + dc, dark);
            }
        }

        // Timing patterns & dark module
        for (let i = 8; i < SIZE - 8; i++) {
            if (!isFunc[6][i]) setFunc(6, i, i % 2 === 0);
            if (!isFunc[i][6]) setFunc(i, 6, i % 2 === 0);
        }
        setFunc(SIZE - 8, 8, true);

        // Reserve format info slots
        for (let i = 0; i < 9; i++) {
            if (i !== 6) {
                isFunc[8][i] = 1;
                isFunc[i][8] = 1;
            }
        }
        for (let i = 0; i < 8; i++) {
            isFunc[8][SIZE - 1 - i] = 1;
            if (i < 7) isFunc[SIZE - 1 - i][8] = 1;
        }

        // Place zigzag data bits into non-function modules
        let bitIdx = 0;
        let upward = true;
        for (let right = SIZE - 1; right >= 1; right -= 2) {
            if (right === 6) right = 5;
            for (let step = 0; step < SIZE; step++) {
                const r = upward ? (SIZE - 1 - step) : step;
                for (let k = 0; k < 2; k++) {
                    const c = right - k;
                    if (!isFunc[r][c]) {
                        base[r][c] = bitIdx < streamBits.length ? streamBits[bitIdx++] : 0;
                    }
                }
            }
            upward = !upward;
        }

        // Evaluate masks 0..7 and select lowest penalty
        const maskFn = [
            (r, c) => (r + c) % 2 === 0,
            (r) => r % 2 === 0,
            (r, c) => c % 3 === 0,
            (r, c) => (r + c) % 3 === 0,
            (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
            (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
            (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
            (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0
        ];

        const applyFormatBits = (grid, maskId) => {
            const val = FORMAT_L[maskId];
            for (let i = 0; i < 15; i++) {
                const bit = (val >> i) & 1;
                if (i < 6) grid[i][8] = bit;
                else if (i < 8) grid[i + 1][8] = bit;
                else grid[SIZE - 15 + i][8] = bit;

                if (i < 8) grid[8][SIZE - 1 - i] = bit;
                else if (i < 9) grid[8][7] = bit;
                else grid[8][14 - i] = bit;
            }
        };

        const scoreGrid = (grid) => {
            let penalty = 0;
            let darkCount = 0;
            for (let r = 0; r < SIZE; r++) {
                let runColor = grid[r][0];
                let runLen = 0;
                for (let c = 0; c < SIZE; c++) {
                    if (grid[r][c]) darkCount++;
                    if (grid[r][c] === runColor) {
                        runLen++;
                    } else {
                        if (runLen >= 5) penalty += 3 + (runLen - 5);
                        runColor = grid[r][c];
                        runLen = 1;
                    }
                }
                if (runLen >= 5) penalty += 3 + (runLen - 5);
            }
            for (let c = 0; c < SIZE; c++) {
                let runColor = grid[0][c];
                let runLen = 0;
                for (let r = 0; r < SIZE; r++) {
                    if (grid[r][c] === runColor) {
                        runLen++;
                    } else {
                        if (runLen >= 5) penalty += 3 + (runLen - 5);
                        runColor = grid[r][c];
                        runLen = 1;
                    }
                }
                if (runLen >= 5) penalty += 3 + (runLen - 5);
            }
            for (let r = 0; r < SIZE - 1; r++) {
                for (let c = 0; c < SIZE - 1; c++) {
                    const sum = grid[r][c] + grid[r][c + 1] + grid[r + 1][c] + grid[r + 1][c + 1];
                    if (sum === 0 || sum === 4) penalty += 3;
                }
            }
            const pct = (darkCount * 100) / (SIZE * SIZE);
            penalty += Math.floor(Math.abs(pct - 50) / 5) * 10;
            return penalty;
        };

        let bestGrid = null;
        let bestScore = Infinity;
        for (let m = 0; m < 8; m++) {
            const candidate = base.map((row, r) => row.map((val, c) => (!isFunc[r][c] && maskFn[m](r, c) ? val ^ 1 : val)));
            applyFormatBits(candidate, m);
            const s = scoreGrid(candidate);
            if (s < bestScore) {
                bestScore = s;
                bestGrid = candidate;
            }
        }

        const paths = [];
        for (let r = 0; r < SIZE; r++) {
            for (let c = 0; c < SIZE; c++) {
                if (bestGrid[r][c]) {
                    paths.push(`M${c + 4},${r + 4}h1v1h-1z`);
                }
            }
        }

        const total = SIZE + 8;
        return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges" role="img" aria-label="QR Code for ${escapeHtml(text)}"><rect width="100%" height="100%" fill="#FFFFFF"/><path d="${paths.join('')}" fill="#111827"/></svg>`;
    }

    /**
     * Organize a course's verified skills & curriculum data into 4 honest skill domains
     * without inventing tools or unsupported capabilities.
     */
    function categorizeVerifiedSkills(course, enrichData) {
        const software = uniqueCleanList(course.tools, 8);
        const technical = uniqueCleanList(enrichData.whatStudentsWillLearn, 8);
        const practical = uniqueCleanList(enrichData.skills, 8);
        const professional = uniqueCleanList(
            (enrichData.learningOutcomes || []).length > 0
                ? enrichData.learningOutcomes
                : enrichData.objectives,
            8
        );

        const groups = [];
        if (technical.length > 0) {
            groups.push({ title: 'Technical Skills', variant: 'indigo', items: technical });
        }
        if (software.length > 0) {
            groups.push({ title: 'Software & Tools Covered', variant: 'green', items: software });
        }
        if (practical.length > 0) {
            groups.push({ title: 'Practical Skills', variant: 'indigo', items: practical });
        }
        if (professional.length > 0) {
            groups.push({ title: 'Professional & Workflow Readiness', variant: 'green', items: professional });
        }
        return groups;
    }

    /**
     * Strict validation gate run before populating print layout and opening browser Save as PDF.
     */
    function validateBrochureData(course, modules, enrichData) {
        const errors = [];
        const warnings = [];

        if (!course || !course.title) {
            errors.push('Course record or course title could not be resolved.');
        }
        if (!Array.isArray(modules) || modules.length === 0) {
            errors.push('Course syllabus modules are missing for this program.');
        } else {
            const emptyModules = modules.filter(m => !Array.isArray(m.topics) || m.topics.length === 0);
            if (emptyModules.length > 0) {
                errors.push('One or more syllabus modules have no topics listed.');
            }
        }
        if (!ACADEMY_PROFILE.phoneRaw || !ACADEMY_PROFILE.email || !ACADEMY_PROFILE.website) {
            errors.push('Academy contact configuration is incomplete.');
        }

        const totalTopics = Array.isArray(modules)
            ? modules.reduce((sum, m) => sum + (Array.isArray(m.topics) ? m.topics.length : 0), 0)
            : 0;

        if (!course || !course.fee) {
            warnings.push('Fee field unpublished in course record; displaying "Contact for Fee".');
        }
        if (!course || !course.duration) {
            warnings.push('Duration unpublished in course record; displaying academy contact schedule note.');
        }

        const headerLogo = document.querySelector('.main-header .logo-img');
        if (headerLogo && headerLogo.complete && headerLogo.naturalWidth === 0) {
            warnings.push('Academy logo failed to decode cleanly from assets.');
        }

        return {
            ok: errors.length === 0,
            errors,
            warnings,
            stats: {
                moduleCount: Array.isArray(modules) ? modules.length : 0,
                topicCount: totalTopics,
                hasSkills: Boolean(enrichData && (
                    (course && Array.isArray(course.tools) && course.tools.length > 0) ||
                    (Array.isArray(enrichData.skills) && enrichData.skills.length > 0)
                ))
            }
        };
    }

    /**
     * Build complete institutional HTML inside #printBrochureRoot for @media print.
     */
    function buildBrochureHtml(course, modules, enrichData) {
        const cfg = global.COURSE_CONFIG || {};
        const cardsApi = global.AcademyCourseCards || null;
        const detailsApi = global.AcademyCourseDetails || null;

        const formattedFee = (course.fee && cardsApi)
            ? cardsApi.formatFee(course.fee)
            : '';
        const feeDisplay = formattedFee || cfg.defaultFeeLabel || 'Contact for Fee';
        const durationDisplay = course.duration || cfg.defaultDurationLabel || 'Flexible (Contact Academy)';
        const modeDisplay = course.mode || cfg.defaultMode || 'Offline Classroom & Practical Lab';
        const trainingDisplay = course.trainingType || cfg.defaultTrainingType || 'Instructor-Led & Practical Lab Practice';
        const eligibilityDisplay = course.eligibility || cfg.defaultEligibility || '10th / 12th Pass (Verify at Academy)';
        const certificateDisplay = (cardsApi && typeof cardsApi.getCertificateLabel === 'function')
            ? cardsApi.getCertificateLabel(course)
            : (course.certificateLabel || cfg.defaultCertificateLabel || 'Certificate: Confirm at Academy');

        const waMessage = `Namaste Sankalp Computer Academy,\n\nI would like to enquire about the ${course.title}${course.duration ? ` (${course.duration})` : ''} course.\nPlease share the detailed syllabus, upcoming batch timings, fee structure, and admission process.\n\nThank you.`;
        const whatsappUrl = (cardsApi && typeof cardsApi.buildWhatsAppUrl === 'function')
            ? cardsApi.buildWhatsAppUrl(course)
            : `https://wa.me/${ACADEMY_PROFILE.whatsappNumber}?text=${encodeURIComponent(waMessage)}`;

        const totalTopics = modules.reduce((sum, mod) => sum + (Array.isArray(mod.topics) ? mod.topics.length : 0), 0);
        const skillGroups = categorizeVerifiedSkills(course, enrichData);
        const trainingCards = (detailsApi && typeof detailsApi.getTrainingDetails === 'function')
            ? detailsApi.getTrainingDetails(course, modules).slice(0, 2)
            : [];
        const exercises = Array.isArray(enrichData.practicalExercises) ? enrichData.practicalExercises : [];
        const projects = Array.isArray(enrichData.projects) ? enrichData.projects : [];
        const outcomes = Array.isArray(enrichData.learningOutcomes) ? enrichData.learningOutcomes : [];
        const roles = Array.isArray(enrichData.careerOpportunities) ? enrichData.careerOpportunities
            : (Array.isArray(enrichData.roles) ? enrichData.roles : []);
        const objectives = Array.isArray(enrichData.objectives) ? enrichData.objectives : [];
        const whatYouLearn = Array.isArray(enrichData.whatStudentsWillLearn) ? enrichData.whatStudentsWillLearn : [];

        const coverHighlights = [];
        coverHighlights.push(`${modules.length} Structured Module${modules.length === 1 ? '' : 's'} · ${totalTopics} Detailed Topics`);
        coverHighlights.push(trainingDisplay);
        if (exercises.length > 0 || projects.length > 0) {
            coverHighlights.push(`${exercises.length} Practical Lab Exercises & ${projects.length} Real-World Project${projects.length === 1 ? '' : 's'}`);
        }
        coverHighlights.push('One-Student-One-System Dedicated Practical Lab at Hyderganj');

        const coverVisualHtml = course.image ? `
            <div class="brochure-cover-visual-row">
                <div class="brochure-cover-media">
                    <img src="${escapeHtml(course.image)}" alt="${escapeHtml(course.title)}" onerror="this.closest('.brochure-cover-media').style.display='none'">
                </div>
                <div class="brochure-cover-summary-box">
                    <div class="brochure-cover-summary-label">Program Highlights</div>
                    <ul class="brochure-cover-highlights">
                        ${coverHighlights.map(item => `<li>${escapeHtml(item)}</li>`).join('')}
                    </ul>
                </div>
            </div>
        ` : `
            <div class="brochure-cover-visual-row">
                <div class="brochure-cover-summary-box">
                    <div class="brochure-cover-summary-label">Program Highlights</div>
                    <ul class="brochure-cover-highlights">
                        ${coverHighlights.map(item => `<li>${escapeHtml(item)}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `;

        // Overview specification table: omit optional fields if genuinely missing
        const metaPairs = [
            ['Course Name', course.title],
            ['Category', course.category],
            ['Duration', durationDisplay],
            ['Course Fee', feeDisplay],
            ['Course Mode', modeDisplay],
            ['Training Focus', trainingDisplay],
            ['Eligibility', eligibilityDisplay],
            ['Certification', certificateDisplay]
        ];
        const metaRowsHtml = [];
        for (let i = 0; i < metaPairs.length; i += 2) {
            const left = metaPairs[i];
            const right = metaPairs[i + 1];
            metaRowsHtml.push(`
                <tr>
                    <th>${escapeHtml(left[0])}</th>
                    <td>${escapeHtml(left[1])}</td>
                    ${right ? `<th>${escapeHtml(right[0])}</th><td>${escapeHtml(right[1])}</td>` : '<th></th><td></td>'}
                </tr>
            `);
        }

        // Page 4+: Complete Modules & Topics preserving exact order
        const syllabusModulesHtml = modules.map((mod, mIdx) => {
            const modNum = String(mIdx + 1).padStart(2, '0');
            const cleanModTitle = String(mod.title || '')
                .replace(/^Module\s+\d+\s*:?\s*/i, '')
                .replace(/^\(([^)]+)\):\s*/, '$1: ');
            const topics = Array.isArray(mod.topics) ? mod.topics : [];
            const topicRows = topics.map((topic, tIdx) => `
                <tr class="brochure-topic-row">
                    <td class="brochure-topic-num-cell">${String(tIdx + 1).padStart(2, '0')}</td>
                    <td class="brochure-topic-name-cell">${escapeHtml(topic)}</td>
                </tr>
            `).join('');

            return `
                <div class="brochure-module-block">
                    <div class="brochure-module-head">
                        <div class="brochure-module-title-wrap">
                            <span class="brochure-module-badge">MODULE ${modNum}</span>
                            <span class="brochure-module-name">${escapeHtml(cleanModTitle)}</span>
                        </div>
                        <span class="brochure-module-count">${topics.length} Topic${topics.length === 1 ? '' : 's'}</span>
                    </div>
                    ${mod.summary ? `<p class="brochure-module-summary">${escapeHtml(mod.summary)}</p>` : ''}
                    <table class="brochure-topics-table">
                        <tbody>
                            ${topicRows}
                        </tbody>
                    </table>
                </div>
            `;
        }).join('');

        // Skills Page (Page 3) — omitted only if genuinely empty (always present here)
        const skillsPageHtml = skillGroups.length > 0 ? `
            <section class="brochure-section brochure-page-start">
                <div class="brochure-section-head">
                    <div class="brochure-section-eyebrow">Section 02 &bull; Core Competencies</div>
                    <h2 class="brochure-section-title">Skills You Will Learn</h2>
                    <p class="brochure-section-subtitle">Practical tools, technical workflows, and job-ready competencies covered directly within ${escapeHtml(course.shortTitle || course.title)}.</p>
                </div>
                <div class="brochure-skills-grid">
                    ${skillGroups.map(group => `
                        <div class="brochure-skill-card ${group.variant === 'green' ? 'brochure-skill-card--green' : ''}">
                            <h3 class="brochure-skill-card-title">${escapeHtml(group.title)}</h3>
                            <ul class="brochure-skill-ul">
                                ${group.items.map(item => `<li class="brochure-skill-item"><span class="brochure-skill-check">&#10003;</span><span>${escapeHtml(item)}</span></li>`).join('')}
                            </ul>
                        </div>
                    `).join('')}
                </div>
            </section>
        ` : '';

        // Practical Training & Projects Page — shows only verified fields
        const hasTrainingPageContent = trainingCards.length > 0 || exercises.length > 0 || projects.length > 0 || Boolean(enrichData.assessment);
        const practicalPageHtml = hasTrainingPageContent ? `
            <section class="brochure-section brochure-page-start">
                <div class="brochure-section-head">
                    <div class="brochure-section-eyebrow">Section 04 &bull; Applied Lab Work</div>
                    <h2 class="brochure-section-title">Practical Training &amp; Projects</h2>
                    <p class="brochure-section-subtitle">Hands-on computer lab methodology, assignments, projects, and practical assessment structure.</p>
                </div>

                ${trainingCards.length > 0 ? `
                    <div class="brochure-block">
                        <h3 class="brochure-block-title">Practical Training Methodology &amp; Lab Setup</h3>
                        <div class="brochure-two-col-grid">
                            ${trainingCards.map(tc => `
                                <div class="brochure-project-card">
                                    <span class="brochure-project-tag">${escapeHtml(tc.title)}</span>
                                    <p class="brochure-project-text">${escapeHtml(tc.description)}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}

                ${exercises.length > 0 ? `
                    <div class="brochure-block">
                        <h3 class="brochure-block-title">Practical Lab Exercises</h3>
                        <ol class="brochure-numbered-list">
                            ${exercises.map((ex, idx) => `
                                <li class="brochure-numbered-row">
                                    <span class="brochure-num-pill">${idx + 1}</span>
                                    <span class="brochure-row-text">${escapeHtml(ex)}</span>
                                </li>
                            `).join('')}
                        </ol>
                    </div>
                ` : ''}

                ${projects.length > 0 ? `
                    <div class="brochure-block">
                        <h3 class="brochure-block-title">Assignments &amp; Real-World Projects</h3>
                        <div class="brochure-two-col-grid">
                            ${projects.map((proj, idx) => `
                                <div class="brochure-project-card">
                                    <span class="brochure-project-tag">Assignment / Project ${String(idx + 1).padStart(2, '0')}</span>
                                    <p class="brochure-project-text">${escapeHtml(proj)}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}

                ${enrichData.assessment ? `
                    <div class="brochure-block">
                        <h3 class="brochure-block-title">Assessment &amp; Evaluation</h3>
                        <div class="brochure-assessment-box">
                            <p>${escapeHtml(enrichData.assessment)}</p>
                            <p>${escapeHtml(certificateDisplay)}${cfg.defaultCertificateNote ? ` — ${escapeHtml(cfg.defaultCertificateNote)}` : ''}</p>
                        </div>
                    </div>
                ` : ''}
            </section>
        ` : '';

        // Career Opportunities Page
        const hasCareerPageContent = outcomes.length > 0 || roles.length > 0;
        const careerPageHtml = hasCareerPageContent ? `
            <section class="brochure-section brochure-page-start">
                <div class="brochure-section-head">
                    <div class="brochure-section-eyebrow">Section 05 &bull; Outcomes &amp; Pathways</div>
                    <h2 class="brochure-section-title">Career Opportunities</h2>
                    <p class="brochure-section-subtitle">Practical competencies earned upon completion and relevant job roles aligned to these skills.</p>
                </div>

                ${outcomes.length > 0 ? `
                    <div class="brochure-block">
                        <h3 class="brochure-block-title">Skills &amp; Learning Outcomes</h3>
                        <ol class="brochure-numbered-list">
                            ${outcomes.map((out, idx) => `
                                <li class="brochure-numbered-row">
                                    <span class="brochure-num-pill">${idx + 1}</span>
                                    <span class="brochure-row-text">${escapeHtml(out)}</span>
                                </li>
                            `).join('')}
                        </ol>
                    </div>
                ` : ''}

                ${roles.length > 0 ? `
                    <div class="brochure-block">
                        <h3 class="brochure-block-title">Relevant Job Roles &amp; Professional Pathways</h3>
                        <div class="brochure-roles-grid">
                            ${roles.map(role => `<div class="brochure-role-pill">${escapeHtml(role)}</div>`).join('')}
                        </div>
                        <p class="brochure-disclaimer">Note: Professional readiness grows with consistent hands-on practice, project quality, and subject accuracy. Sankalp Computer Academy provides structured skill education without making unrealistic job placement or salary guarantees.</p>
                    </div>
                ` : ''}

                <div class="brochure-block">
                    <h3 class="brochure-block-title">Course Completion &amp; Certification Information</h3>
                    <div class="brochure-assessment-box">
                        <p>${escapeHtml(certificateDisplay)}. Students complete scheduled module evaluations and practical assignments at the academy lab.</p>
                        <p>Course Fee Status: ${escapeHtml(feeDisplay)} &bull; Course Duration: ${escapeHtml(durationDisplay)}</p>
                    </div>
                </div>
            </section>
        ` : '';

        // Final Page — Admission Process + About Sankalp Computer Academy (matches admission.html & contact.html policies)
        const admissionSteps = [
            {
                step: 'Step 01',
                title: 'Choose Your Course',
                desc: `Review the syllabus, duration (${durationDisplay}), and career goals for ${course.shortTitle || course.title} or consult faculty.`
            },
            {
                step: 'Step 02',
                title: 'Contact the Academy',
                desc: `Message us on WhatsApp (${ACADEMY_PROFILE.phoneDisplay}) or call ${ACADEMY_PROFILE.phoneDisplay} / ${ACADEMY_PROFILE.additionalPhoneDisplay}. Academy Hours — Monday – Saturday: 7:00 AM – 5:00 PM; Sunday: Closed.`
            },
            {
                step: 'Step 03',
                title: 'Complete Admission Registration',
                desc: 'Fill in personal, academic qualification, and batch preference details via Online Admission Form or center desk.'
            },
            {
                step: 'Step 04',
                title: 'Submit Required Documents',
                desc: 'Provide Passport Size Photograph, Aadhaar Card copy, and qualification details as listed on the Academy Admission Form.'
            },
            {
                step: 'Step 05',
                title: 'Pay Applicable Course Fees',
                desc: `Complete applicable fee formalities (${feeDisplay}) and clarify batch schedule and installment rules at the academy office.`
            },
            {
                step: 'Step 06',
                title: 'Start Your Learning Journey',
                desc: 'Receive your batch schedule and begin guided classroom + practical computer lab training from day one.'
            }
        ];

        const qrSvg = buildQrCodeSvg(ACADEMY_PROFILE.website);

        return `
            <div class="brochure-watermark" aria-hidden="true">
                <img src="${ACADEMY_PROFILE.logoPath}" alt="">
            </div>

            <!-- PAGE 1: COVER PAGE -->
            <section class="brochure-cover-page">
                <div>
                    <div class="brochure-cover-toprule" aria-hidden="true">
                        <div class="brochure-cover-toprule-indigo"></div>
                        <div class="brochure-cover-toprule-emerald"></div>
                    </div>

                    <div class="brochure-cover-brandrow">
                        <img src="${ACADEMY_PROFILE.logoPath}" alt="${escapeHtml(ACADEMY_PROFILE.name)} Logo" class="brochure-cover-logo">
                        <div class="brochure-cover-brandmeta">
                            <div class="brochure-cover-edition">Official Course Prospectus</div>
                            <div class="brochure-cover-loc">${escapeHtml(ACADEMY_PROFILE.location)}</div>
                        </div>
                    </div>

                    <div class="brochure-cover-hero">
                        <span class="brochure-cover-catpill">${escapeHtml(course.category)}</span>
                        <h1 class="brochure-cover-shorttitle">${escapeHtml(course.shortTitle || course.title)}</h1>
                        <p class="brochure-cover-fulltitle">${escapeHtml(course.title)}</p>
                        <p class="brochure-cover-intro">${escapeHtml(course.overview || enrichData.introduction)}</p>
                    </div>

                    ${coverVisualHtml}

                    <div class="brochure-cover-specs">
                        <div class="brochure-cover-spec-card">
                            <span class="brochure-spec-k">Course Duration</span>
                            <span class="brochure-spec-v">${escapeHtml(durationDisplay)}</span>
                        </div>
                        <div class="brochure-cover-spec-card brochure-cover-spec-card--fee">
                            <span class="brochure-spec-k">Course Fee</span>
                            <span class="brochure-spec-v">${escapeHtml(feeDisplay)}</span>
                        </div>
                        <div class="brochure-cover-spec-card">
                            <span class="brochure-spec-k">Course Mode</span>
                            <span class="brochure-spec-v">${escapeHtml(modeDisplay)}</span>
                        </div>
                        <div class="brochure-cover-spec-card">
                            <span class="brochure-spec-k">Eligibility</span>
                            <span class="brochure-spec-v">${escapeHtml(eligibilityDisplay)}</span>
                        </div>
                        <div class="brochure-cover-spec-card brochure-cover-spec-card--span2">
                            <span class="brochure-spec-k">Certificate Availability</span>
                            <span class="brochure-spec-v">${escapeHtml(certificateDisplay)}</span>
                        </div>
                    </div>
                </div>

                <div class="brochure-cover-footer">
                    <div>
                        <div class="brochure-cover-footer-title">${escapeHtml(ACADEMY_PROFILE.name)}</div>
                        <div class="brochure-cover-footer-sub">Monday &ndash; Saturday: 7:00 AM &ndash; 5:00 PM &bull; Sunday: Closed</div>
                    </div>
                    <div class="brochure-cover-footer-right">
                        <strong>${escapeHtml(ACADEMY_PROFILE.websiteShort)}</strong><br>
                        <span class="brochure-cover-footer-phone"><a href="tel:${ACADEMY_PROFILE.phoneRaw}">${escapeHtml(ACADEMY_PROFILE.phoneDisplay)}</a> &bull; <a href="tel:${ACADEMY_PROFILE.additionalPhoneRaw}">${escapeHtml(ACADEMY_PROFILE.additionalPhoneDisplay)}</a></span>
                    </div>
                </div>
            </section>

            <!-- PAGES 2 TO FINAL PAGE WITH REPEATING BRANDED HEADER -->
            <table class="brochure-internal-frame" role="presentation">
                <thead class="brochure-running-head">
                    <tr>
                        <th>
                            <div class="brochure-header-bar">
                                <div class="brochure-header-brand">
                                    <img src="${ACADEMY_PROFILE.logoPath}" alt="${escapeHtml(ACADEMY_PROFILE.name)}" class="brochure-header-logo">
                                    <span class="brochure-header-inst">SANKALP COMPUTER ACADEMY</span>
                                </div>
                                <div class="brochure-header-course">${escapeHtml(course.title)}</div>
                            </div>
                            <div class="brochure-header-divider"></div>
                        </th>
                    </tr>
                </thead>
                <tbody class="brochure-running-body">
                    <tr>
                        <td>
                            <!-- PAGE 2: ABOUT THE COURSE -->
                            <section class="brochure-section">
                                <div class="brochure-section-head">
                                    <div class="brochure-section-eyebrow">Section 01 &bull; Program Profile</div>
                                    <h2 class="brochure-section-title">About the Course</h2>
                                    <p class="brochure-section-subtitle">Complete overview, eligibility details, key program specifications, and educational objectives.</p>
                                </div>

                                <div class="brochure-block">
                                    <h3 class="brochure-block-title">Course Introduction</h3>
                                    <p class="brochure-copy">${escapeHtml(enrichData.introduction || course.overview)}</p>
                                </div>

                                ${course.overview && enrichData.introduction && course.overview !== enrichData.introduction ? `
                                    <div class="brochure-block">
                                        <h3 class="brochure-block-title">About This Course &amp; Curriculum Focus</h3>
                                        <p class="brochure-copy">${escapeHtml(course.overview)}</p>
                                    </div>
                                ` : ''}

                                <table class="brochure-meta-table">
                                    <tbody>
                                        ${metaRowsHtml.join('')}
                                    </tbody>
                                </table>

                                <div class="brochure-block">
                                    <h3 class="brochure-block-title">Who Can Join? &mdash; Eligibility &amp; Prerequisites</h3>
                                    <p class="brochure-copy">Designed for students, beginners, and learners looking to build structured practical competence in ${escapeHtml(course.title)} (${escapeHtml(course.category)}). Academic Eligibility: ${escapeHtml(eligibilityDisplay)}.</p>
                                    ${enrichData.prerequisites ? `
                                        <div class="brochure-callout">
                                            <strong>Recommended Prerequisites:</strong> ${escapeHtml(enrichData.prerequisites)}
                                        </div>
                                    ` : ''}
                                </div>

                                ${objectives.length > 0 ? `
                                    <div class="brochure-block">
                                        <h3 class="brochure-block-title">Course Objectives</h3>
                                        <ol class="brochure-numbered-list">
                                            ${objectives.map((obj, idx) => `
                                                <li class="brochure-numbered-row">
                                                    <span class="brochure-num-pill">${idx + 1}</span>
                                                    <span class="brochure-row-text">${escapeHtml(obj)}</span>
                                                </li>
                                            `).join('')}
                                        </ol>
                                    </div>
                                ` : ''}

                                ${whatYouLearn.length > 0 && skillGroups.length === 0 ? `
                                    <div class="brochure-block">
                                        <h3 class="brochure-block-title">Key Topics Overview</h3>
                                        <ol class="brochure-numbered-list">
                                            ${whatYouLearn.map((item, idx) => `
                                                <li class="brochure-numbered-row">
                                                    <span class="brochure-num-pill">${idx + 1}</span>
                                                    <span class="brochure-row-text">${escapeHtml(item)}</span>
                                                </li>
                                            `).join('')}
                                        </ol>
                                    </div>
                                ` : ''}
                            </section>

                            ${skillsPageHtml}

                            <!-- PAGE 4 ONWARDS: COMPLETE COURSE SYLLABUS -->
                            <section class="brochure-section brochure-page-start">
                                <div class="brochure-section-head">
                                    <div class="brochure-section-eyebrow">Section 03 &bull; Academic Curriculum</div>
                                    <h2 class="brochure-section-title">Complete Course Syllabus</h2>
                                    <p class="brochure-section-subtitle">Official module-wise syllabus preserving all ${modules.length} curriculum modules and all ${totalTopics} instructional topics in sequence.</p>
                                </div>

                                <div class="brochure-syllabus-meta">
                                    <span><strong>Program:</strong> ${escapeHtml(course.title)}</span>
                                    <span><strong>Scope:</strong> ${modules.length} Modules &bull; ${totalTopics} Topics</span>
                                </div>

                                ${syllabusModulesHtml}
                            </section>

                            ${practicalPageHtml}
                            ${careerPageHtml}

                            <!-- FINAL PAGE: ADMISSION PROCESS & ABOUT SANKALP COMPUTER ACADEMY -->
                            <section class="brochure-section brochure-page-start">
                                <div class="brochure-section-head">
                                    <div class="brochure-section-eyebrow">Section 06 &bull; Enrolment &amp; Institute Info</div>
                                    <h2 class="brochure-section-title">Start Your Learning Journey with Sankalp Academy</h2>
                                    <p class="brochure-section-subtitle">Official step-by-step admission procedure, required documents checklist, and verified institute contact details.</p>
                                </div>

                                <div class="brochure-block">
                                    <h3 class="brochure-block-title">Admission Process</h3>
                                    <div class="brochure-steps-grid">
                                        ${admissionSteps.map(s => `
                                            <div class="brochure-step-card">
                                                <span class="brochure-step-num">${escapeHtml(s.step)}</span>
                                                <h4 class="brochure-step-title">${escapeHtml(s.title)}</h4>
                                                <p class="brochure-step-desc">${escapeHtml(s.desc)}</p>
                                            </div>
                                        `).join('')}
                                    </div>
                                    <div class="brochure-callout">
                                        <strong>Verified Documents Checklist (Online &amp; Offline Admission):</strong> Student Passport Size Photograph, Aadhaar Card copy, and Academic Qualification details.
                                    </div>
                                </div>

                                <div class="brochure-academy-card">
                                    <div class="brochure-academy-card-top">
                                        <div class="brochure-academy-top-left">
                                            <h3>About Sankalp Computer Academy</h3>
                                            <p>Dhobina Chauraha, Fulauna Road, Hyderganj, Ayodhya, Uttar Pradesh, India.</p>
                                        </div>
                                        <div class="brochure-academy-logo-badge">
                                            <img src="${ACADEMY_PROFILE.logoPath}" alt="${escapeHtml(ACADEMY_PROFILE.name)}">
                                        </div>
                                    </div>

                                    <div class="brochure-academy-body">
                                        <div class="brochure-academy-info">
                                            <p class="brochure-copy">Sankalp Computer Academy empowers students in Hyderganj and Ayodhya with structured digital education and job-oriented practical skills under a dedicated one-student-one-system computer lab approach.</p>
                                            <table class="brochure-contact-list">
                                                <tbody>
                                                    <tr>
                                                        <td>Address</td>
                                                        <td><a href="${ACADEMY_PROFILE.mapsUrl}">${escapeHtml(ACADEMY_PROFILE.location)}</a></td>
                                                    </tr>
                                                    <tr>
                                                        <td>Academy Hours</td>
                                                        <td>Monday &ndash; Saturday: 7:00 AM &ndash; 5:00 PM &bull; Sunday: Closed</td>
                                                    </tr>
                                                    <tr>
                                                        <td>Phone</td>
                                                        <td class="brochure-contact-phones"><a href="tel:${ACADEMY_PROFILE.phoneRaw}">${escapeHtml(ACADEMY_PROFILE.phoneDisplay)}</a> &nbsp;&bull;&nbsp; <a href="tel:${ACADEMY_PROFILE.additionalPhoneRaw}">${escapeHtml(ACADEMY_PROFILE.additionalPhoneDisplay)}</a></td>
                                                    </tr>
                                                    <tr>
                                                        <td>WhatsApp</td>
                                                        <td><a href="${escapeHtml(whatsappUrl)}">${escapeHtml(ACADEMY_PROFILE.phoneDisplay)} (WhatsApp Enquiry)</a></td>
                                                    </tr>
                                                    <tr>
                                                        <td>Email</td>
                                                        <td><a href="mailto:${ACADEMY_PROFILE.email}">${escapeHtml(ACADEMY_PROFILE.email)}</a></td>
                                                    </tr>
                                                    <tr>
                                                        <td>Website</td>
                                                        <td><a href="${ACADEMY_PROFILE.website}">${escapeHtml(ACADEMY_PROFILE.website)}</a></td>
                                                    </tr>
                                                    <tr>
                                                        <td>Instagram</td>
                                                        <td><a href="${ACADEMY_PROFILE.instagramUrl}">${escapeHtml(ACADEMY_PROFILE.instagramHandle)}</a></td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                        ${qrSvg ? `
                                            <div class="brochure-qr-panel">
                                                ${qrSvg}
                                                <div class="brochure-qr-caption">Scan to Visit<br>Official Website</div>
                                            </div>
                                        ` : ''}
                                    </div>
                                </div>

                                <div class="brochure-closing-banner">
                                    <p class="brochure-closing-main">BUILD YOUR SKILLS. SHAPE YOUR FUTURE.</p>
                                    <p class="brochure-closing-sub">Your Journey Towards Digital Excellence Starts Here.</p>
                                </div>
                            </section>
                        </td>
                    </tr>
                </tbody>
            </table>
        `;
    }

    function showToastMessage(text, isError) {
        const toast = document.getElementById('brochureStatusToast');
        const msgEl = document.getElementById('brochureStatusText');
        if (!toast || !msgEl) return;
        toast.classList.toggle('is-error', Boolean(isError));
        toast.classList.add('is-visible');
        msgEl.textContent = text;
        if (!isError) {
            clearTimeout(toast._hideTimer);
            toast._hideTimer = setTimeout(() => {
                toast.classList.remove('is-visible');
            }, 9000);
        }
    }

    function setButtonsBusy(busy) {
        const buttons = document.querySelectorAll('[data-brochure-download]');
        buttons.forEach(btn => {
            btn.disabled = Boolean(busy);
            btn.setAttribute('aria-busy', busy ? 'true' : 'false');
            const label = btn.querySelector('.brochure-btn-label');
            if (!label) return;
            if (!btn.dataset.originalLabel) {
                btn.dataset.originalLabel = label.textContent.trim();
            }
            label.textContent = busy
                ? 'Preparing PDF Prospectus...'
                : btn.dataset.originalLabel;
        });
    }

    function waitForImages(rootEl, timeoutMs) {
        const fontWait = (document.fonts && document.fonts.ready)
            ? document.fonts.ready.catch(() => {})
            : Promise.resolve();

        if (!rootEl) return fontWait;
        const imgs = Array.from(rootEl.querySelectorAll('img'));
        const perImage = imgs.map(img => new Promise(resolve => {
            if (img.complete) {
                resolve();
                return;
            }
            const done = () => resolve();
            img.addEventListener('load', done, { once: true });
            img.addEventListener('error', done, { once: true });
        }));

        return Promise.race([
            Promise.all([fontWait, ...perImage]),
            new Promise(resolve => setTimeout(resolve, timeoutMs || 2200))
        ]);
    }

    function prepareBrochureDOM(course, modules, enrichData) {
        const root = document.getElementById('printBrochureRoot');
        if (!root) return false;
        const validation = validateBrochureData(course, modules, enrichData);
        if (!validation.ok) {
            showToastMessage(`Cannot generate brochure: ${validation.errors.join(' ')}`, true);
            return false;
        }
        root.innerHTML = buildBrochureHtml(course, modules, enrichData);
        root.dataset.courseId = course.id;
        return true;
    }

    function downloadCourseBrochure(course, modules, enrichData) {
        const root = document.getElementById('printBrochureRoot');
        if (!root) {
            showToastMessage('Print brochure container is missing on this page.', true);
            return;
        }

        const validation = validateBrochureData(course, modules, enrichData);
        if (!validation.ok) {
            showToastMessage(`Unable to generate PDF: ${validation.errors.join(' ')}`, true);
            return;
        }

        setButtonsBusy(true);
        const originalTitle = document.title;
        const brochureDocTitle = buildBrochureDocumentTitle(course);
        root.innerHTML = buildBrochureHtml(course, modules, enrichData);
        root.dataset.courseId = course.id;

        let cleanedUp = false;
        const finishPrintCleanup = () => {
            if (cleanedUp) return;
            cleanedUp = true;
            document.title = originalTitle;
            setButtonsBusy(false);
            window.removeEventListener('afterprint', finishPrintCleanup);
            window.removeEventListener('focus', focusFallback);
        };

        const focusFallback = () => {
            setTimeout(finishPrintCleanup, 350);
        };

        window.addEventListener('afterprint', finishPrintCleanup);

        waitForImages(root, 1800).then(() => {
            document.title = brochureDocTitle;
            showToastMessage(
                `Preparing "${brochureDocTitle}.pdf" — Browser Print / Save as PDF dialog is opening. Select "Save as PDF" as your destination.`,
                false
            );
            setTimeout(() => {
                window.addEventListener('focus', focusFallback, { once: true });
                try {
                    window.print();
                } catch (err) {
                    finishPrintCleanup();
                    showToastMessage('Print dialog could not open automatically. Please press Ctrl+P (or Share -> Print) and select "Save as PDF".', true);
                }
            }, 80);
        });
    }

    global.AcademyCourseBrochure = {
        ACADEMY_PROFILE,
        buildBrochureDocumentTitle,
        buildQrCodeSvg,
        categorizeVerifiedSkills,
        validateBrochureData,
        buildBrochureHtml,
        prepareBrochureDOM,
        downloadCourseBrochure
    };
})(window);
