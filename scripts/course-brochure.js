/**
 * Sankalp Computer Academy — Direct Client-Side Institutional PDF Brochure Generator
 * Pure Vanilla JS + jsPDF + Embedded Poppins/Inter Unicode Fonts (real selectable text).
 * Generates and directly downloads an A4 multi-page course brochure & complete syllabus PDF
 * via Blob + ObjectURL without opening browser Print Dialog or Print Preview.
 */
(function (global) {
    'use strict';

    const ACADEMY_PROFILE = {
        name: 'Sankalp Computer Academy',
        tagline: 'Beyond Computers. Into Possibilities.',
        location: 'Hyderganj Fulauna Road, Ayodhya',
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
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hyderganj+Fulauna+Road%2C+Ayodhya',
        timings: 'Monday – Saturday: 7:00 AM – 5:00 PM',
        logoPath: 'assets/logo.png',
        directorPhotoPath: 'assets/suraj-sir.jpg',
        copyright: '© 2027 Sankalp Computer Academy. All Rights Reserved.'
    };

    const PAGE_W = 210;
    const PAGE_H = 297;
    const MARGIN_X = 15;
    const CONTENT_W = PAGE_W - MARGIN_X * 2;
    const HEADER_END_Y = 24.5;
    const FOOTER_START_Y = 276;

    const COLORS = {
        primary: [79, 70, 229],        // #4F46E5
        primarySoft: [238, 242, 255],  // #EEF2FF
        primaryBorder: [199, 210, 254],// #C7D2FE
        secondary: [16, 185, 129],     // #10B981
        secondaryDark: [5, 150, 105],  // #059669
        secondarySoft: [236, 253, 245],// #ECFDF5
        secondaryBorder: [167, 243, 208],
        navy: [17, 24, 39],            // #111827
        slate: [55, 65, 81],           // #374151
        muted: [100, 116, 139],        // #64748B
        lightBg: [248, 250, 252],      // #F8FAFC
        surface: [255, 255, 255],      // #FFFFFF
        border: [229, 231, 235],       // #E5E7EB
        navySubtle: [203, 213, 225],   // #CBD5E1
        navyTag: [199, 210, 254],      // #C7D2FE
        navyDivider: [55, 65, 81]      // #374151
    };

    const PT_TO_MM = 0.352778;
    let activeDownloadPromise = null;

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
     * Format clean dynamic PDF filename from course name.
     * Examples: ADCA_Brochure.pdf, ADCA_Plus_Brochure.pdf, O_Level_Brochure.pdf, Artificial_Intelligence_AI_Brochure.pdf
     */
    function buildBrochureFilename(course) {
        const raw = (course && (course.shortTitle || course.title || course.id)) || 'Course';
        const cleanToken = String(raw)
            .replace(/\+\+/g, ' Plus Plus ')
            .replace(/#/g, ' Sharp ')
            .replace(/&/g, ' ')
            .replace(/[^a-zA-Z0-9]+/g, '_')
            .replace(/^_+|_+$/g, '');
        return `${cleanToken || 'Course'}_Brochure.pdf`;
    }

    function buildBrochureDocumentTitle(course) {
        return buildBrochureFilename(course).replace(/\.pdf$/i, '');
    }

    /**
     * Pure Vanilla JS ISO-18004 Byte-Mode QR Matrix Generator (Version 3 Level L: 29x29, max 53 bytes).
     * Rendered directly into PDF rectangles via jsPDF vector drawing commands.
     */
    function buildQrMatrix(targetUrl) {
        const text = String(targetUrl || ACADEMY_PROFILE.website);
        const bytes = [];
        for (let i = 0; i < text.length; i++) {
            const code = text.charCodeAt(i);
            if (code < 128) bytes.push(code);
        }
        if (bytes.length === 0 || bytes.length > 53) return null;

        const SIZE = 29;
        const DATA_CW = 55;
        const EC_CW = 15;
        const RS_GEN = [1, 29, 196, 111, 163, 112, 74, 10, 105, 105, 139, 132, 151, 32, 134, 26];
        const FORMAT_L = [0x77c4, 0x72f3, 0x7daa, 0x789d, 0x662f, 0x6318, 0x6c41, 0x6976];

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

        const bits = [];
        const pushBits = (val, width) => {
            for (let i = width - 1; i >= 0; i--) {
                bits.push((val >> i) & 1);
            }
        };
        pushBits(0b0100, 4);
        pushBits(bytes.length, 8);
        for (let i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);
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
        for (let r = 0; r < 7; r++) streamBits.push(0);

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
                    const rr = top + dr;
                    const cc = left + dc;
                    if (rr < 0 || rr >= SIZE || cc < 0 || cc >= SIZE) continue;
                    const inSep = dr === -1 || dr === 7 || dc === -1 || dc === 7;
                    const dark = !inSep && (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
                    setFunc(rr, cc, dark);
                }
            }
        };
        placeFinder(0, 0);
        placeFinder(0, SIZE - 7);
        placeFinder(SIZE - 7, 0);

        for (let dr = -2; dr <= 2; dr++) {
            for (let dc = -2; dc <= 2; dc++) {
                const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
                setFunc(22 + dr, 22 + dc, dark);
            }
        }
        for (let i = 8; i < SIZE - 8; i++) {
            setFunc(6, i, i % 2 === 0);
            setFunc(i, 6, i % 2 === 0);
        }
        for (let i = 0; i < 9; i++) {
            if (i !== 6) {
                setFunc(8, i, false);
                setFunc(i, 8, false);
            }
        }
        for (let i = 0; i < 8; i++) {
            setFunc(8, SIZE - 1 - i, false);
            setFunc(SIZE - 1 - i, 8, false);
        }
        setFunc(SIZE - 8, 8, true);

        let bitIdx = 0;
        let up = true;
        for (let right = SIZE - 1; right >= 1; right -= 2) {
            if (right === 6) right = 5;
            for (let step = 0; step < SIZE; step++) {
                const r = up ? SIZE - 1 - step : step;
                for (let offset = 0; offset < 2; offset++) {
                    const c = right - offset;
                    if (!isFunc[r][c]) {
                        base[r][c] = bitIdx < streamBits.length ? streamBits[bitIdx++] : 0;
                    }
                }
            }
            up = !up;
        }

        const maskFn = [
            (r, c) => (r + c) % 2 === 0,
            (r) => r % 2 === 0,
            (_, c) => c % 3 === 0,
            (r, c) => (r + c) % 3 === 0,
            (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
            (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
            (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
            (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0
        ];

        const applyFormatBits = (grid, maskIdx) => {
            const val = FORMAT_L[maskIdx];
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
                    if (grid[r][c] === runColor) runLen++;
                    else {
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
                    if (grid[r][c] === runColor) runLen++;
                    else {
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
        return bestGrid;
    }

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
        if (technical.length > 0) groups.push({ title: 'Technical Skills', variant: 'indigo', items: technical });
        if (software.length > 0) groups.push({ title: 'Software & Tools Covered', variant: 'green', items: software });
        if (practical.length > 0) groups.push({ title: 'Practical Skills', variant: 'indigo', items: practical });
        if (professional.length > 0) groups.push({ title: 'Professional & Workflow Readiness', variant: 'green', items: professional });
        return groups;
    }

    function validateBrochureData(course, modules, enrichData) {
        const errors = [];
        if (!course || !course.title) {
            errors.push('Course record or course title could not be resolved.');
        }
        if (!Array.isArray(modules) || modules.length === 0) {
            errors.push('Course syllabus modules are missing for this program.');
        } else if (!modules.some(m => m && (m.title || (Array.isArray(m.topics) && m.topics.length > 0)))) {
            errors.push('Syllabus modules have no valid module headings or topics listed.');
        }
        if (!ACADEMY_PROFILE.phoneRaw || !ACADEMY_PROFILE.email || !ACADEMY_PROFILE.website) {
            errors.push('Academy contact configuration is incomplete.');
        }
        return {
            ok: errors.length === 0,
            errors
        };
    }

    function resolveBundledPdfAsset(src, mime) {
        const assets = global.SANKALP_PDF_ASSETS;
        if (!assets || !src) return null;
        const cleanSrc = String(src).toLowerCase();
        if (cleanSrc.includes('suraj-sir') || cleanSrc.includes('hero-instructor') || cleanSrc.includes('director-image')) {
            return assets.directorPhoto || null;
        }
        if (cleanSrc.includes('logo')) {
            return mime === 'image/png'
                ? (assets.logoWatermark || assets.logoHeader || null)
                : (assets.logoHeader || assets.logoWatermark || null);
        }
        return null;
    }

    function blobToDataUrl(blob) {
        return new Promise((resolve) => {
            try {
                const reader = new FileReader();
                reader.onloadend = () => resolve(typeof reader.result === 'string' ? reader.result : null);
                reader.onerror = () => resolve(null);
                reader.readAsDataURL(blob);
            } catch (_) {
                resolve(null);
            }
        });
    }

    /**
     * Load local or CORS-enabled remote image, wait for decode, and export crisp DataURL without throwing.
     * Supports optional background matting (e.g. #FFFFFF for transparent PNG header logos), raw fetch binary,
     * and verified bundled fallback assets (for file:// and offline resilience).
     */
    function loadImageAsAsset(src, options = {}) {
        const {
            mime = 'image/png',
            maxWidth = 900,
            quality = 0.9,
            timeoutMs = 8000,
            bgFill = null,
            fallbackPaths = [],
            fallbackAsset = null
        } = options;

        const rasterizeLoadedImage = async (imgEl) => {
            if (typeof imgEl.decode === 'function') {
                await imgEl.decode().catch(() => {});
            }
            const w = imgEl.naturalWidth || imgEl.width;
            const h = imgEl.naturalHeight || imgEl.height;
            if (!w || !h) return null;

            const scale = w > maxWidth ? maxWidth / w : 1;
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(w * scale));
            canvas.height = Math.max(1, Math.round(h * scale));
            const ctx = canvas.getContext('2d');
            if (!ctx) return null;

            if (bgFill || mime === 'image/jpeg') {
                ctx.fillStyle = bgFill || '#FFFFFF';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
            }
            ctx.drawImage(imgEl, 0, 0, canvas.width, canvas.height);
            const dataUrl = canvas.toDataURL(mime, quality);
            return {
                dataUrl,
                format: mime === 'image/jpeg' ? 'JPEG' : 'PNG',
                width: canvas.width,
                height: canvas.height,
                ratio: canvas.width / canvas.height
            };
        };

        const loadViaImageTag = (imgSrc, useCors) => new Promise((resolve) => {
            let settled = false;
            const finish = (res) => {
                if (settled) return;
                settled = true;
                clearTimeout(timer);
                resolve(res);
            };
            const timer = setTimeout(() => finish(null), timeoutMs);

            const img = new Image();
            if (useCors) {
                img.crossOrigin = 'anonymous';
            }
            img.onload = async () => {
                try {
                    const asset = await rasterizeLoadedImage(img);
                    finish(asset);
                } catch (_) {
                    finish(null);
                }
            };
            img.onerror = () => finish(null);
            img.src = imgSrc;
            if (img.complete && img.naturalWidth > 0) {
                rasterizeLoadedImage(img).then(finish).catch(() => finish(null));
            }
        });

        const tryLoadSingleSource = async (candidateSrc) => {
            if (!candidateSrc) return null;

            let useCors = false;
            if (/^https?:\/\//i.test(candidateSrc)) {
                try {
                    const u = new URL(candidateSrc, window.location.href);
                    useCors = u.origin !== window.location.origin;
                } catch (_) {
                    useCors = true;
                }
            }

            // 1. Primary load via Image() + decode()
            const primary = await loadViaImageTag(candidateSrc, useCors);
            if (primary) return primary;

            // 2. Retry local asset via fetch() -> ObjectURL or raw DataURL (bypasses slow image queue / canvas fallback)
            if (!useCors && typeof fetch === 'function') {
                try {
                    const resp = await fetch(candidateSrc, { cache: 'force-cache' });
                    if (resp.ok) {
                        const blob = await resp.blob();
                        const objUrl = URL.createObjectURL(blob);
                        try {
                            const fetched = await loadViaImageTag(objUrl, false);
                            if (fetched) return fetched;
                        } finally {
                            URL.revokeObjectURL(objUrl);
                        }

                        if (blob.type === 'image/jpeg' || blob.type === 'image/png') {
                            const rawUrl = await blobToDataUrl(blob);
                            if (rawUrl) {
                                const fmt = blob.type === 'image/jpeg' ? 'JPEG' : 'PNG';
                                const dims = await new Promise((resolve) => {
                                    const probe = new Image();
                                    probe.onload = () => resolve({ w: probe.naturalWidth || 800, h: probe.naturalHeight || 800 });
                                    probe.onerror = () => resolve(null);
                                    probe.src = rawUrl;
                                });
                                if (dims && dims.w > 0 && dims.h > 0) {
                                    return {
                                        dataUrl: rawUrl,
                                        format: fmt,
                                        width: dims.w,
                                        height: dims.h,
                                        ratio: dims.w / dims.h
                                    };
                                }
                            }
                        }
                    }
                } catch (_) {
                    // Fall through to DOM / bundled fallback
                }
            }

            // 3. Fallback to an already-loaded DOM image matching asset basename
            if (!useCors && typeof document !== 'undefined') {
                const fileName = candidateSrc.split('/').pop();
                const domCandidate = Array.from(document.querySelectorAll('img')).find((el) => {
                    const cur = el.currentSrc || el.getAttribute('src') || '';
                    return fileName && cur.includes(fileName.replace(/\.(png|jpe?g|webp)$/i, '')) && el.complete && el.naturalWidth > 0;
                });
                if (domCandidate) {
                    try {
                        const domAsset = await rasterizeLoadedImage(domCandidate);
                        if (domAsset) return domAsset;
                    } catch (_) {
                        // Ignore cross-origin/taint errors cleanly
                    }
                }
            }

            return null;
        };

        return (async () => {
            if (!src) return fallbackAsset || null;

            const candidates = [src].concat(Array.isArray(fallbackPaths) ? fallbackPaths : []);
            for (let i = 0; i < candidates.length; i++) {
                const loaded = await tryLoadSingleSource(candidates[i]);
                if (loaded && loaded.dataUrl && loaded.width > 0 && loaded.height > 0) {
                    return loaded;
                }
            }

            // 4. Verified bundled offline/cross-protocol fallback asset (e.g., file:// protocol)
            return fallbackAsset || resolveBundledPdfAsset(src, mime);
        })();
    }

    function setPdfFont(doc, family, style, sizePt, colorRgb) {
        try {
            doc.setFont(family, style || 'normal');
        } catch (_) {
            doc.setFont('helvetica', style === 'bold' ? 'bold' : 'normal');
        }
        if (sizePt) doc.setFontSize(sizePt);
        if (Array.isArray(colorRgb)) doc.setTextColor(colorRgb[0], colorRgb[1], colorRgb[2]);
    }

    function drawLinesExact(doc, lines, x, y, stepMm) {
        for (let i = 0; i < lines.length; i++) {
            doc.text(lines[i], x, y + i * stepMm);
        }
    }

    function lineHeightMm(sizePt, factor) {
        return sizePt * PT_TO_MM * factor;
    }

    /**
     * Render complete vector + embedded-font multi-page A4 brochure PDF using jsPDF.
     */
    async function generateCoursePdfBlob(course, modules, enrichData) {
        const JsPdfCtor = (global.jspdf && global.jspdf.jsPDF) || global.jsPDF;
        if (!JsPdfCtor) {
            throw new Error('Client-side PDF engine (jsPDF) is not loaded.');
        }

        const validation = validateBrochureData(course, modules, enrichData);
        if (!validation.ok) {
            throw new Error(validation.errors.join(' '));
        }

        const cfg = global.COURSE_CONFIG || {};
        const cardsApi = global.AcademyCourseCards || null;
        const detailsApi = global.AcademyCourseDetails || null;

        const formattedFee = (course.fee && cardsApi) ? cardsApi.formatFee(course.fee) : '';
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
        const qrMatrix = buildQrMatrix(ACADEMY_PROFILE.website);

        // Fetch crisp header logo (white-matted JPEG), transparent watermark logo (PNG), cover image, and Director portrait concurrently
        const bundled = global.SANKALP_PDF_ASSETS || {};
        const [headerLogoAsset, watermarkLogoAsset, coverAsset, directorAsset] = await Promise.all([
            loadImageAsAsset(ACADEMY_PROFILE.logoPath, {
                mime: 'image/jpeg',
                maxWidth: 900,
                quality: 0.96,
                timeoutMs: 8000,
                bgFill: '#FFFFFF',
                fallbackPaths: ['assets/logo.webp'],
                fallbackAsset: bundled.logoHeader || null
            }),
            loadImageAsAsset(ACADEMY_PROFILE.logoPath, {
                mime: 'image/png',
                maxWidth: 700,
                quality: 0.92,
                timeoutMs: 8000,
                fallbackAsset: bundled.logoWatermark || null
            }),
            course.image
                ? loadImageAsAsset(course.image, { mime: 'image/jpeg', maxWidth: 800, quality: 0.86, timeoutMs: 6000 })
                : Promise.resolve(null),
            loadImageAsAsset(ACADEMY_PROFILE.directorPhotoPath, {
                mime: 'image/jpeg',
                maxWidth: 819,
                quality: 0.92,
                timeoutMs: 8000,
                bgFill: '#FFFFFF',
                fallbackPaths: ['assets/hero-instructor.jpg', 'assets/suraj-sir.webp'],
                fallbackAsset: bundled.directorPhoto || null
            })
        ]);

        const doc = new JsPdfCtor({
            orientation: 'portrait',
            unit: 'mm',
            format: 'a4',
            compress: true
        });

        if (typeof global.registerSankalpPdfFonts === 'function') {
            global.registerSankalpPdfFonts(doc);
        }

        doc.setProperties({
            title: `${course.title} — Course Brochure & Syllabus`,
            subject: `${course.category} — ${ACADEMY_PROFILE.tagline} — Official Course Syllabus`,
            author: ACADEMY_PROFILE.name,
            creator: ACADEMY_PROFILE.name
        });

        const drawWatermarkOnCurrentPage = () => {
            const wmAsset = watermarkLogoAsset || headerLogoAsset;
            if (!wmAsset) return;
            try {
                const wmW = 104;
                const wmH = wmW / wmAsset.ratio;
                const wmX = (PAGE_W - wmW) / 2;
                const wmY = (PAGE_H - wmH) / 2 + 6;
                doc.saveGraphicsState();
                doc.setGState(new doc.GState({ opacity: 0.045 }));
                doc.addImage(wmAsset.dataUrl, wmAsset.format, wmX, wmY, wmW, wmH, `sankalp-wm-${wmAsset.format}`, 'FAST');
                doc.restoreGraphicsState();
            } catch (_) {
                try { doc.restoreGraphicsState(); } catch (__) {}
            }
        };

        let y = MARGIN_X;
        const startInternalPage = () => {
            doc.addPage('a4', 'portrait');
            drawWatermarkOnCurrentPage();
            y = HEADER_END_Y + 3;
        };

        const ensureSpace = (neededMm) => {
            if (y + neededMm > FOOTER_START_Y) {
                startInternalPage();
                return true;
            }
            return false;
        };

        const drawSectionHeader = (eyebrow, title, subtitle) => {
            ensureSpace(22);
            setPdfFont(doc, 'Poppins', 'bold', 7.5, COLORS.primary);
            doc.text(eyebrow.toUpperCase(), MARGIN_X, y);
            y += 5;

            setPdfFont(doc, 'Poppins', 'bold', 14.5, COLORS.navy);
            doc.text(title, MARGIN_X, y);
            y += 4.5;

            if (subtitle) {
                setPdfFont(doc, 'Inter', 'normal', 8.8, COLORS.muted);
                const subLines = doc.splitTextToSize(subtitle, CONTENT_W);
                const subStep = lineHeightMm(8.8, 1.38);
                drawLinesExact(doc, subLines, MARGIN_X, y, subStep);
                y += subLines.length * subStep + 1;
            }

            doc.setDrawColor(...COLORS.primary);
            doc.setLineWidth(0.5);
            doc.line(MARGIN_X, y, MARGIN_X + 26, y);
            doc.setDrawColor(...COLORS.border);
            doc.setLineWidth(0.25);
            doc.line(MARGIN_X + 26, y, PAGE_W - MARGIN_X, y);
            y += 5.5;
        };

        const drawSubHeading = (title) => {
            ensureSpace(12);
            doc.setFillColor(...COLORS.primary);
            doc.roundedRect(MARGIN_X, y - 3.3, 1.1, 4.2, 0.4, 0.4, 'F');
            setPdfFont(doc, 'Poppins', 'bold', 10.5, COLORS.navy);
            doc.text(title, MARGIN_X + 3.2, y);
            y += 5;
        };

        const drawNumberedList = (items, badgeBgRgb) => {
            const bgColor = badgeBgRgb || COLORS.primary;
            for (let i = 0; i < items.length; i++) {
                setPdfFont(doc, 'Inter', 'normal', 8.6, COLORS.slate);
                const lines = doc.splitTextToSize(String(items[i]), CONTENT_W - 14);
                const step = lineHeightMm(8.6, 1.38);
                const rowH = Math.max(6.8, lines.length * step + 2.6);
                ensureSpace(rowH + 1.4);

                doc.setFillColor(...COLORS.lightBg);
                doc.setDrawColor(...COLORS.border);
                doc.setLineWidth(0.2);
                doc.roundedRect(MARGIN_X, y - 3.1, CONTENT_W, rowH, 1.4, 1.4, 'FD');

                doc.setFillColor(...bgColor);
                doc.roundedRect(MARGIN_X + 2.2, y - 1.9, 5.4, 4.4, 1, 1, 'F');
                setPdfFont(doc, 'Poppins', 'bold', 7.2, COLORS.surface);
                doc.text(String(i + 1).padStart(2, '0'), MARGIN_X + 4.9, y + 1.3, { align: 'center' });

                setPdfFont(doc, 'Inter', 'normal', 8.6, COLORS.slate);
                drawLinesExact(doc, lines, MARGIN_X + 10.2, y + 1.0, step);
                y += rowH + 1.4;
            }
            y += 1.5;
        };

        // =====================================================================
        // PAGE 1 — PREMIUM COVER PAGE
        // =====================================================================
        drawWatermarkOnCurrentPage();

        // Top dual-brand accent bar
        doc.setFillColor(...COLORS.primary);
        doc.rect(MARGIN_X, 11, CONTENT_W * 0.72, 1.3, 'F');
        doc.setFillColor(...COLORS.secondary);
        doc.rect(MARGIN_X + CONTENT_W * 0.72, 11, CONTENT_W * 0.28, 1.3, 'F');

        // Header Logo + Address
        const coverLogo = headerLogoAsset || watermarkLogoAsset;
        if (coverLogo) {
            const logoH = 13.5;
            const logoW = logoH * coverLogo.ratio;
            doc.addImage(coverLogo.dataUrl, coverLogo.format, MARGIN_X, 15.2, logoW, logoH, `sankalp-hdr-${coverLogo.format}`, 'FAST');
        } else {
            setPdfFont(doc, 'Poppins', 'bold', 13, COLORS.primary);
            doc.text(ACADEMY_PROFILE.name, MARGIN_X, 23);
        }

        setPdfFont(doc, 'Poppins', 'bold', 7.6, COLORS.primary);
        doc.text('OFFICIAL COURSE PROSPECTUS', PAGE_W - MARGIN_X, 17.4, { align: 'right' });
        setPdfFont(doc, 'Poppins', 'bold', 8, COLORS.navy);
        doc.text(ACADEMY_PROFILE.tagline, PAGE_W - MARGIN_X, 22.1, { align: 'right' });
        setPdfFont(doc, 'Inter', 'normal', 7.3, COLORS.muted);
        doc.text(ACADEMY_PROFILE.location, PAGE_W - MARGIN_X, 26.7, { align: 'right' });

        // Dark Navy Hero Card
        let heroY = 34;
        setPdfFont(doc, 'Poppins', 'bold', 20, COLORS.surface);
        const titleLines = doc.splitTextToSize(course.shortTitle || course.title, CONTENT_W - 18);
        const titleStep = lineHeightMm(20, 1.2);
        const hasSubtitle = Boolean(course.title && course.title !== course.shortTitle);
        const subLines = hasSubtitle ? doc.splitTextToSize(course.title, CONTENT_W - 18) : [];
        const subStep = lineHeightMm(9.5, 1.35);

        setPdfFont(doc, 'Inter', 'normal', 9.2, COLORS.navySubtle);
        const overviewText = course.overview || enrichData.introduction || '';
        const overviewLines = doc.splitTextToSize(overviewText, CONTENT_W - 18);
        const overviewStep = lineHeightMm(9.2, 1.45);

        const heroH =
            16 + // top padding + badge
            titleLines.length * titleStep +
            (subLines.length ? subLines.length * subStep + 2 : 0) +
            5 + // divider gap
            overviewLines.length * overviewStep +
            8; // bottom padding

        doc.setFillColor(...COLORS.navy);
        doc.roundedRect(MARGIN_X, heroY, CONTENT_W, heroH, 3.2, 3.2, 'F');
        // Left indigo bar inside dark hero
        doc.setFillColor(...COLORS.primary);
        doc.rect(MARGIN_X, heroY + 4, 2.2, heroH - 8, 'F');

        let curY = heroY + 8;
        // Category pill
        setPdfFont(doc, 'Poppins', 'bold', 7, COLORS.surface);
        const catText = String(course.category || '').toUpperCase();
        const badgeW = Math.min(CONTENT_W - 16, doc.getTextWidth(catText) + 7);
        doc.setFillColor(...COLORS.primary);
        doc.roundedRect(MARGIN_X + 8, curY - 3.6, badgeW, 5.4, 2.7, 2.7, 'F');
        doc.text(catText, MARGIN_X + 11.5, curY);
        curY += 9.5;

        setPdfFont(doc, 'Poppins', 'bold', 20, COLORS.surface);
        drawLinesExact(doc, titleLines, MARGIN_X + 8, curY, titleStep);
        curY += titleLines.length * titleStep + 1;

        if (subLines.length > 0) {
            setPdfFont(doc, 'Inter', 'normal', 9.5, COLORS.navyTag);
            drawLinesExact(doc, subLines, MARGIN_X + 8, curY, subStep);
            curY += subLines.length * subStep + 1.5;
        }

        doc.setDrawColor(...COLORS.navyDivider);
        doc.setLineWidth(0.3);
        doc.line(MARGIN_X + 8, curY, PAGE_W - MARGIN_X - 8, curY);
        curY += 5.5;

        setPdfFont(doc, 'Inter', 'normal', 9.2, COLORS.navySubtle);
        drawLinesExact(doc, overviewLines, MARGIN_X + 8, curY, overviewStep);

        y = heroY + heroH + 6;

        // Visual Thumbnail + Program Highlights Row
        const coverHighlights = [
            `${modules.length} Structured Module${modules.length === 1 ? '' : 's'} · ${totalTopics} Detailed Topics`,
            trainingDisplay
        ];
        if (exercises.length > 0 || projects.length > 0) {
            coverHighlights.push(`${exercises.length} Practical Lab Exercise${exercises.length === 1 ? '' : 's'} & ${projects.length} Project${projects.length === 1 ? '' : 's'}`);
        }
        coverHighlights.push(`Classroom & Practical Lab Training at Hyderganj`);

        const rowH = 44;
        if (coverAsset) {
            const mediaW = 66;
            const summaryX = MARGIN_X + mediaW + 5;
            const summaryW = CONTENT_W - mediaW - 5;

            doc.setFillColor(...COLORS.lightBg);
            doc.setDrawColor(...COLORS.border);
            doc.setLineWidth(0.3);
            doc.roundedRect(MARGIN_X, y, mediaW, rowH, 2.4, 2.4, 'FD');

            // Center-crop preview cleanly inside mediaW x rowH box
            const boxRatio = mediaW / rowH;
            let drawW = mediaW - 2;
            let drawH = drawW / coverAsset.ratio;
            if (drawH > rowH - 2) {
                drawH = rowH - 2;
                drawW = drawH * coverAsset.ratio;
            }
            const imgX = MARGIN_X + (mediaW - drawW) / 2;
            const imgY = y + (rowH - drawH) / 2;
            doc.addImage(coverAsset.dataUrl, coverAsset.format, imgX, imgY, drawW, drawH, undefined, 'FAST');

            doc.setFillColor(...COLORS.surface);
            doc.setDrawColor(...COLORS.border);
            doc.roundedRect(summaryX, y, summaryW, rowH, 2.4, 2.4, 'FD');
            doc.setFillColor(...COLORS.secondary);
            doc.rect(summaryX, y, summaryW, 1.1, 'F');

            setPdfFont(doc, 'Poppins', 'bold', 7.8, COLORS.secondaryDark);
            doc.text('PROGRAM HIGHLIGHTS', summaryX + 4.5, y + 6.5);

            let hy = y + 12;
            setPdfFont(doc, 'Inter', 'normal', 8.4, COLORS.slate);
            const hlStep = lineHeightMm(8.4, 1.35);
            for (const hl of coverHighlights) {
                const hLines = doc.splitTextToSize(hl, summaryW - 12);
                doc.setFillColor(...COLORS.primary);
                doc.circle(summaryX + 6, hy - 1, 0.85, 'F');
                drawLinesExact(doc, hLines, summaryX + 9, hy, hlStep);
                hy += hLines.length * hlStep + 2.4;
            }
        } else {
            doc.setFillColor(...COLORS.surface);
            doc.setDrawColor(...COLORS.border);
            doc.roundedRect(MARGIN_X, y, CONTENT_W, rowH, 2.4, 2.4, 'FD');
            doc.setFillColor(...COLORS.secondary);
            doc.rect(MARGIN_X, y, CONTENT_W, 1.1, 'F');
            setPdfFont(doc, 'Poppins', 'bold', 8, COLORS.secondaryDark);
            doc.text('PROGRAM HIGHLIGHTS', MARGIN_X + 5, y + 6.5);
            let hy = y + 12.5;
            setPdfFont(doc, 'Inter', 'normal', 8.6, COLORS.slate);
            const hlStep = lineHeightMm(8.6, 1.38);
            for (const hl of coverHighlights) {
                const hLines = doc.splitTextToSize(hl, CONTENT_W - 14);
                doc.setFillColor(...COLORS.primary);
                doc.circle(MARGIN_X + 6.5, hy - 1, 0.9, 'F');
                drawLinesExact(doc, hLines, MARGIN_X + 10, hy, hlStep);
                hy += hLines.length * hlStep + 2.2;
            }
        }

        y += rowH + 6;

        // Key Program Metric Boxes (2 Rows)
        const col3W = (CONTENT_W - 8) / 3;
        const metricRow1H = 22;
        const metricsRow1 = [
            { label: 'COURSE DURATION', value: durationDisplay, accent: false },
            { label: 'COURSE FEE', value: feeDisplay, accent: true },
            { label: 'COURSE MODE', value: modeDisplay, accent: false }
        ];
        metricsRow1.forEach((m, idx) => {
            const bx = MARGIN_X + idx * (col3W + 4);
            doc.setFillColor(...(m.accent ? COLORS.primarySoft : COLORS.surface));
            doc.setDrawColor(...(m.accent ? COLORS.primaryBorder : COLORS.border));
            doc.setLineWidth(0.3);
            doc.roundedRect(bx, y, col3W, metricRow1H, 2.2, 2.2, 'FD');

            setPdfFont(doc, 'Poppins', 'bold', 7, m.accent ? COLORS.primary : COLORS.muted);
            doc.text(m.label, bx + 4, y + 6);

            setPdfFont(doc, 'Poppins', 'bold', m.accent ? 11.5 : 9.4, m.accent ? COLORS.primary : COLORS.navy);
            const valLines = doc.splitTextToSize(m.value, col3W - 8);
            drawLinesExact(doc, valLines.slice(0, 2), bx + 4, y + (m.accent ? 12.5 : 11.5), lineHeightMm(9.4, 1.3));
        });

        y += metricRow1H + 4;

        const metricRow2H = 21;
        const leftW = col3W;
        const rightW = CONTENT_W - leftW - 4;
        // Eligibility
        doc.setFillColor(...COLORS.surface);
        doc.setDrawColor(...COLORS.border);
        doc.roundedRect(MARGIN_X, y, leftW, metricRow2H, 2.2, 2.2, 'FD');
        setPdfFont(doc, 'Poppins', 'bold', 7, COLORS.muted);
        doc.text('ELIGIBILITY', MARGIN_X + 4, y + 6);
        setPdfFont(doc, 'Poppins', 'bold', 8.8, COLORS.navy);
        drawLinesExact(doc, doc.splitTextToSize(eligibilityDisplay, leftW - 8).slice(0, 2), MARGIN_X + 4, y + 11.5, lineHeightMm(8.8, 1.28));

        // Certificate Availability
        doc.setFillColor(...COLORS.surface);
        doc.setDrawColor(...COLORS.border);
        doc.roundedRect(MARGIN_X + leftW + 4, y, rightW, metricRow2H, 2.2, 2.2, 'FD');
        setPdfFont(doc, 'Poppins', 'bold', 7, COLORS.muted);
        doc.text('CERTIFICATE AVAILABILITY', MARGIN_X + leftW + 8, y + 6);
        setPdfFont(doc, 'Poppins', 'bold', 9.2, COLORS.navy);
        drawLinesExact(doc, doc.splitTextToSize(certificateDisplay, rightW - 8).slice(0, 2), MARGIN_X + leftW + 8, y + 11.5, lineHeightMm(9.2, 1.3));

        // Cover Bottom Footer Band
        const coverFootY = 272;
        doc.setDrawColor(...COLORS.border);
        doc.setLineWidth(0.3);
        doc.line(MARGIN_X, coverFootY, PAGE_W - MARGIN_X, coverFootY);

        setPdfFont(doc, 'Poppins', 'bold', 8.5, COLORS.navy);
        doc.text(`${ACADEMY_PROFILE.name}  •  ${ACADEMY_PROFILE.location}`, MARGIN_X, coverFootY + 6);
        setPdfFont(doc, 'Inter', 'normal', 7.8, COLORS.muted);
        doc.text(ACADEMY_PROFILE.timings, MARGIN_X, coverFootY + 10.5);

        setPdfFont(doc, 'Poppins', 'bold', 8, COLORS.primary);
        doc.textWithLink(ACADEMY_PROFILE.websiteShort, PAGE_W - MARGIN_X, coverFootY + 6, { align: 'right', url: ACADEMY_PROFILE.website });
        setPdfFont(doc, 'Inter', 'bold', 8, COLORS.navy);
        doc.text(`${ACADEMY_PROFILE.phoneDisplay}  •  ${ACADEMY_PROFILE.additionalPhoneDisplay}`, PAGE_W - MARGIN_X, coverFootY + 10.5, { align: 'right' });

        // =====================================================================
        // PAGE 2 — ABOUT THE COURSE
        // =====================================================================
        startInternalPage();
        drawSectionHeader(
            'Section 01 • Program Profile',
            'About the Course',
            'Complete overview, eligibility details, key program specifications, and educational objectives.'
        );

        drawSubHeading('Course Introduction');
        setPdfFont(doc, 'Inter', 'normal', 8.9, COLORS.slate);
        const introLines = doc.splitTextToSize(enrichData.introduction || course.overview || '', CONTENT_W);
        const bodyStep = lineHeightMm(8.9, 1.4);
        ensureSpace(introLines.length * bodyStep + 3);
        drawLinesExact(doc, introLines, MARGIN_X, y, bodyStep);
        y += introLines.length * bodyStep + 2.5;

        if (course.overview && enrichData.introduction && course.overview !== enrichData.introduction) {
            drawSubHeading('Course Overview');
            setPdfFont(doc, 'Inter', 'normal', 8.9, COLORS.slate);
            const ovLines = doc.splitTextToSize(course.overview, CONTENT_W);
            ensureSpace(ovLines.length * bodyStep + 3);
            drawLinesExact(doc, ovLines, MARGIN_X, y, bodyStep);
            y += ovLines.length * bodyStep + 3;
        }

        // Key Specification Table (2 pairs per row)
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
        const halfW = CONTENT_W / 2;
        const labelW = 26;
        const valW = halfW - labelW;

        for (let i = 0; i < metaPairs.length; i += 2) {
            const left = metaPairs[i];
            const right = metaPairs[i + 1];
            setPdfFont(doc, 'Inter', 'normal', 8.1, COLORS.navy);
            const lValLines = doc.splitTextToSize(left[1], valW - 5);
            const rValLines = right ? doc.splitTextToSize(right[1], valW - 5) : [];
            const maxLines = Math.max(lValLines.length, rValLines.length, 1);
            const cellH = maxLines * lineHeightMm(8.1, 1.32) + 4;
            ensureSpace(cellH + 1);

            doc.setDrawColor(...COLORS.border);
            doc.setLineWidth(0.25);

            // Left label
            doc.setFillColor(...COLORS.lightBg);
            doc.rect(MARGIN_X, y, labelW, cellH, 'FD');
            setPdfFont(doc, 'Poppins', 'bold', 7.3, COLORS.muted);
            doc.text(left[0], MARGIN_X + 2.5, y + 4.8);

            // Left value
            doc.setFillColor(...COLORS.surface);
            doc.rect(MARGIN_X + labelW, y, valW, cellH, 'FD');
            setPdfFont(doc, 'Inter', 'bold', 8.1, COLORS.navy);
            drawLinesExact(doc, lValLines, MARGIN_X + labelW + 2.5, y + 4.8, lineHeightMm(8.1, 1.32));

            if (right) {
                const rx = MARGIN_X + halfW;
                doc.setFillColor(...COLORS.lightBg);
                doc.rect(rx, y, labelW, cellH, 'FD');
                setPdfFont(doc, 'Poppins', 'bold', 7.3, COLORS.muted);
                doc.text(right[0], rx + 2.5, y + 4.8);

                doc.setFillColor(...COLORS.surface);
                doc.rect(rx + labelW, y, valW, cellH, 'FD');
                setPdfFont(doc, 'Inter', 'bold', 8.1, COLORS.navy);
                drawLinesExact(doc, rValLines, rx + labelW + 2.5, y + 4.8, lineHeightMm(8.1, 1.32));
            }
            y += cellH;
        }
        y += 4.5;

        drawSubHeading('Who Can Join? — Eligibility & Prerequisites');
        setPdfFont(doc, 'Inter', 'normal', 8.8, COLORS.slate);
        const joinText = `Designed for students, beginners, and learners looking to build structured practical competence in ${course.title} (${course.category}). Academic Eligibility: ${eligibilityDisplay}.`;
        const joinLines = doc.splitTextToSize(joinText, CONTENT_W);
        ensureSpace(joinLines.length * bodyStep + 3);
        drawLinesExact(doc, joinLines, MARGIN_X, y, bodyStep);
        y += joinLines.length * bodyStep + 2.5;

        if (enrichData.prerequisites) {
            setPdfFont(doc, 'Inter', 'normal', 8.5, COLORS.navy);
            const preLines = doc.splitTextToSize(`Recommended Prerequisites: ${enrichData.prerequisites}`, CONTENT_W - 8);
            const preStep = lineHeightMm(8.5, 1.36);
            const preH = preLines.length * preStep + 4.2;
            ensureSpace(preH + 2.5);
            doc.setFillColor(...COLORS.primarySoft);
            doc.roundedRect(MARGIN_X, y, CONTENT_W, preH, 1.6, 1.6, 'F');
            doc.setFillColor(...COLORS.primary);
            doc.rect(MARGIN_X, y, 1.2, preH, 'F');
            drawLinesExact(doc, preLines, MARGIN_X + 4.5, y + 4.5, preStep);
            y += preH + 4;
        }

        if (objectives.length > 0) {
            drawSubHeading('Course Objectives');
            drawNumberedList(objectives, COLORS.primary);
        }

        if (whatYouLearn.length > 0 && skillGroups.length === 0) {
            drawSubHeading('Key Topics Overview');
            drawNumberedList(whatYouLearn, COLORS.secondaryDark);
        }

        // =====================================================================
        // PAGE 3 — SKILLS YOU WILL LEARN
        // =====================================================================
        if (skillGroups.length > 0) {
            startInternalPage();
            drawSectionHeader(
                'Section 02 • Core Competencies',
                'Skills You Will Learn',
                `Practical tools, technical workflows, and job-ready competencies covered directly within ${course.shortTitle || course.title}.`
            );

            for (const grp of skillGroups) {
                const isGreen = grp.variant === 'green';
                const accent = isGreen ? COLORS.secondaryDark : COLORS.primary;
                const badgeBg = isGreen ? COLORS.secondarySoft : COLORS.primarySoft;

                // Group header
                ensureSpace(18);
                doc.setFillColor(...badgeBg);
                doc.setDrawColor(...COLORS.border);
                doc.setLineWidth(0.25);
                doc.roundedRect(MARGIN_X, y, CONTENT_W, 7.5, 1.5, 1.5, 'FD');
                doc.setFillColor(...accent);
                doc.rect(MARGIN_X, y, 1.5, 7.5, 'F');
                setPdfFont(doc, 'Poppins', 'bold', 9.2, accent);
                doc.text(grp.title, MARGIN_X + 4.5, y + 5.1);
                y += 9.5;

                // Two-column crisp skill bullets cleanly laid out row by row
                const colW = (CONTENT_W - 4) / 2;
                for (let idx = 0; idx < grp.items.length; idx += 2) {
                    const leftItem = grp.items[idx];
                    const rightItem = grp.items[idx + 1];
                    setPdfFont(doc, 'Inter', 'normal', 8.5, COLORS.slate);
                    const sStep = lineHeightMm(8.5, 1.38);
                    const lLines = doc.splitTextToSize(leftItem, colW - 8.5);
                    const rLines = rightItem ? doc.splitTextToSize(rightItem, colW - 8.5) : [];
                    const boxH = Math.max(lLines.length, rLines.length) * sStep + 4;
                    ensureSpace(boxH + 2);

                    // Left card
                    doc.setFillColor(...COLORS.surface);
                    doc.setDrawColor(...COLORS.border);
                    doc.roundedRect(MARGIN_X, y, colW, boxH, 1.2, 1.2, 'FD');
                    setPdfFont(doc, 'Inter', 'bold', 8.5, isGreen ? COLORS.secondaryDark : COLORS.primary);
                    doc.text('✓', MARGIN_X + 3, y + 4.8);
                    setPdfFont(doc, 'Inter', 'normal', 8.5, COLORS.slate);
                    drawLinesExact(doc, lLines, MARGIN_X + 7, y + 4.8, sStep);

                    if (rightItem) {
                        const rx = MARGIN_X + colW + 4;
                        doc.setFillColor(...COLORS.surface);
                        doc.setDrawColor(...COLORS.border);
                        doc.roundedRect(rx, y, colW, boxH, 1.2, 1.2, 'FD');
                        setPdfFont(doc, 'Inter', 'bold', 8.5, isGreen ? COLORS.secondaryDark : COLORS.primary);
                        doc.text('✓', rx + 3, y + 4.8);
                        setPdfFont(doc, 'Inter', 'normal', 8.5, COLORS.slate);
                        drawLinesExact(doc, rLines, rx + 7, y + 4.8, sStep);
                    }
                    y += boxH + 1.8;
                }
                y += 4;
            }
        }

        // =====================================================================
        // PAGE 4 ONWARDS — COMPLETE COURSE SYLLABUS
        // =====================================================================
        startInternalPage();
        drawSectionHeader(
            'Section 03 • Academic Curriculum',
            'Complete Course Syllabus',
            `Official module-wise syllabus preserving all ${modules.length} curriculum modules and all ${totalTopics} instructional topics in sequence.`
        );

        // Program scope summary strip
        doc.setFillColor(...COLORS.primarySoft);
        doc.setDrawColor(...COLORS.primaryBorder);
        doc.setLineWidth(0.25);
        doc.roundedRect(MARGIN_X, y, CONTENT_W, 8.2, 1.5, 1.5, 'FD');
        setPdfFont(doc, 'Poppins', 'bold', 8.4, COLORS.navy);
        doc.text(`Program: ${course.shortTitle || course.title}`, MARGIN_X + 4, y + 5.4);
        setPdfFont(doc, 'Poppins', 'bold', 8.4, COLORS.primary);
        doc.text(`Scope: ${modules.length} Modules  •  ${totalTopics} Topics`, PAGE_W - MARGIN_X - 4, y + 5.4, { align: 'right' });
        y += 12;

        modules.forEach((mod, mIdx) => {
            const modNum = String(mIdx + 1).padStart(2, '0');
            const cleanModTitle = String(mod.title || '')
                .replace(/^Module\s+\d+\s*:?\s*/i, '')
                .replace(/^\(([^)]+)\):\s*/, '$1: ');
            const topics = Array.isArray(mod.topics) ? mod.topics : [];
            const hasTopics = topics.length > 0;
            const topicLabel = hasTopics ? `${topics.length} Topic${topics.length === 1 ? '' : 's'}` : '';

            setPdfFont(doc, 'Poppins', 'bold', 9.4, COLORS.surface);
            const modTitleLines = doc.splitTextToSize(cleanModTitle, CONTENT_W - 50);
            const contTitleLines = doc.splitTextToSize(`${cleanModTitle} (continued)`, CONTENT_W - 52);
            const modHeadH = Math.max(8.5, Math.max(modTitleLines.length, contTitleLines.length) * lineHeightMm(9.4, 1.25) + 4);

            // Prevent orphan module header: ensure space for header + summary + at least 2 topics (or header alone for heading-only modules)
            let minNeeded = modHeadH + (hasTopics ? 16 : 3);
            if (mod.summary) minNeeded += 8;
            ensureSpace(minNeeded);

            const drawModBanner = (isContinuation) => {
                doc.setFillColor(...COLORS.navy);
                doc.roundedRect(MARGIN_X, y, CONTENT_W, modHeadH, 1.6, 1.6, 'F');
                doc.setFillColor(...COLORS.primary);
                doc.roundedRect(MARGIN_X + 2.5, y + 1.8, 22, 5, 1, 1, 'F');
                setPdfFont(doc, 'Poppins', 'bold', 7.2, COLORS.surface);
                doc.text(`MODULE ${modNum}`, MARGIN_X + 13.5, y + 5.2, { align: 'center' });

                setPdfFont(doc, 'Poppins', 'bold', 9.2, COLORS.surface);
                const labelTxt = isContinuation ? `${cleanModTitle} (continued)` : cleanModTitle;
                const lLines = doc.splitTextToSize(labelTxt, CONTENT_W - 52);
                drawLinesExact(doc, lLines, MARGIN_X + 27.5, y + 5.3, lineHeightMm(9.2, 1.25));

                if (topicLabel) {
                    setPdfFont(doc, 'Inter', 'bold', 7.6, COLORS.navyTag);
                    doc.text(topicLabel, PAGE_W - MARGIN_X - 3.5, y + 5.3, { align: 'right' });
                }
                y += modHeadH;
            };

            drawModBanner(false);

            if (mod.summary) {
                setPdfFont(doc, 'Inter', 'normal', 8.3, COLORS.slate);
                const sumLines = doc.splitTextToSize(mod.summary, CONTENT_W - 8);
                const sumStep = lineHeightMm(8.3, 1.35);
                const sumH = sumLines.length * sumStep + 3.6;
                doc.setFillColor(...COLORS.primarySoft);
                doc.setDrawColor(...COLORS.border);
                doc.rect(MARGIN_X, y, CONTENT_W, sumH, 'FD');
                drawLinesExact(doc, sumLines, MARGIN_X + 4, y + 4.3, sumStep);
                y += sumH;
            }

            topics.forEach((topic, tIdx) => {
                setPdfFont(doc, 'Inter', 'normal', 8.7, COLORS.navy);
                const tStep = lineHeightMm(8.7, 1.4);
                const cleanTopicText = String(topic || '').replace(/\u0000/g, '\\0');
                const tLines = doc.splitTextToSize(cleanTopicText, CONTENT_W - 15);
                const tRowH = Math.max(6.4, tLines.length * tStep + 2.6);

                if (ensureSpace(tRowH)) {
                    drawModBanner(true);
                }

                doc.setFillColor(...(tIdx % 2 === 1 ? COLORS.lightBg : COLORS.surface));
                doc.setDrawColor(...COLORS.border);
                doc.setLineWidth(0.2);
                doc.rect(MARGIN_X, y, CONTENT_W, tRowH, 'FD');

                setPdfFont(doc, 'Poppins', 'bold', 7.6, COLORS.primary);
                doc.text(String(tIdx + 1).padStart(2, '0'), MARGIN_X + 4.5, y + 4.3);

                setPdfFont(doc, 'Inter', 'normal', 8.7, COLORS.navy);
                drawLinesExact(doc, tLines, MARGIN_X + 12, y + 4.3, tStep);
                y += tRowH;
            });

            const bottomGap = hasTopics
                ? 5
                : (mIdx === modules.length - 1 ? 6.5 : 2.8);
            y += bottomGap;
        });

        // =====================================================================
        // SECTION 04 — PRACTICAL TRAINING & PROJECTS
        // =====================================================================
        const hasTrainingPage = trainingCards.length > 0 || exercises.length > 0 || projects.length > 0 || Boolean(enrichData.assessment);
        if (hasTrainingPage) {
            startInternalPage();
            drawSectionHeader(
                'Section 04 • Applied Lab Work',
                'Practical Training & Projects',
                'Hands-on computer lab methodology, assignments, projects, and practical assessment structure.'
            );

            if (trainingCards.length > 0) {
                drawSubHeading('Practical Training Methodology & Lab Setup');
                const colW = (CONTENT_W - 4) / 2;
                let maxH = 0;
                const cardMeta = trainingCards.map(tc => {
                    setPdfFont(doc, 'Inter', 'normal', 8.5, COLORS.slate);
                    const lines = doc.splitTextToSize(tc.description || '', colW - 8);
                    const h = lines.length * lineHeightMm(8.5, 1.4) + 12;
                    if (h > maxH) maxH = h;
                    return { tc, lines };
                });
                ensureSpace(maxH + 3);
                cardMeta.forEach((cm, idx) => {
                    const cx = MARGIN_X + idx * (colW + 4);
                    doc.setFillColor(...COLORS.lightBg);
                    doc.setDrawColor(...COLORS.border);
                    doc.roundedRect(cx, y, colW, maxH, 1.5, 1.5, 'FD');
                    setPdfFont(doc, 'Poppins', 'bold', 7.5, COLORS.primary);
                    doc.text(String(cm.tc.title || '').toUpperCase(), cx + 4, y + 5.5);
                    setPdfFont(doc, 'Inter', 'normal', 8.5, COLORS.slate);
                    drawLinesExact(doc, cm.lines, cx + 4, y + 10.5, lineHeightMm(8.5, 1.4));
                });
                y += maxH + 6;
            }

            if (exercises.length > 0) {
                drawSubHeading('Practical Lab Exercises');
                drawNumberedList(exercises, COLORS.primary);
            }

            if (projects.length > 0) {
                drawSubHeading('Assignments & Real-World Projects');
                for (let idx = 0; idx < projects.length; idx++) {
                    setPdfFont(doc, 'Inter', 'normal', 8.7, COLORS.slate);
                    const pLines = doc.splitTextToSize(String(projects[idx]), CONTENT_W - 8);
                    const pStep = lineHeightMm(8.7, 1.42);
                    const pH = pLines.length * pStep + 10.5;
                    ensureSpace(pH + 2);
                    doc.setFillColor(...COLORS.lightBg);
                    doc.setDrawColor(...COLORS.border);
                    doc.roundedRect(MARGIN_X, y, CONTENT_W, pH, 1.5, 1.5, 'FD');
                    setPdfFont(doc, 'Poppins', 'bold', 7.4, COLORS.primary);
                    doc.text(`ASSIGNMENT / PROJECT ${String(idx + 1).padStart(2, '0')}`, MARGIN_X + 4, y + 5);
                    setPdfFont(doc, 'Inter', 'normal', 8.7, COLORS.slate);
                    drawLinesExact(doc, pLines, MARGIN_X + 4, y + 9.5, pStep);
                    y += pH + 2.5;
                }
                y += 3;
            }

            if (enrichData.assessment) {
                drawSubHeading('Assessment & Evaluation');
                const assessBody = `${enrichData.assessment}\n${certificateDisplay}${cfg.defaultCertificateNote ? ` — ${cfg.defaultCertificateNote}` : ''}`;
                setPdfFont(doc, 'Inter', 'normal', 8.8, COLORS.navy);
                const aLines = doc.splitTextToSize(assessBody, CONTENT_W - 10);
                const aStep = lineHeightMm(8.8, 1.45);
                const aH = aLines.length * aStep + 7;
                ensureSpace(aH + 2);
                doc.setFillColor(...COLORS.secondarySoft);
                doc.setDrawColor(...COLORS.secondaryBorder);
                doc.roundedRect(MARGIN_X, y, CONTENT_W, aH, 1.6, 1.6, 'FD');
                drawLinesExact(doc, aLines, MARGIN_X + 5, y + 6, aStep);
                y += aH + 4;
            }
        }

        // =====================================================================
        // SECTION 05 — CAREER OPPORTUNITIES
        // =====================================================================
        if (outcomes.length > 0 || roles.length > 0) {
            startInternalPage();
            drawSectionHeader(
                'Section 05 • Outcomes & Pathways',
                'Career Opportunities',
                'Practical competencies earned upon completion and relevant job roles aligned to these skills.'
            );

            if (outcomes.length > 0) {
                drawSubHeading('Skills & Learning Outcomes');
                drawNumberedList(outcomes, COLORS.primary);
            }

            if (roles.length > 0) {
                drawSubHeading('Relevant Job Roles & Professional Pathways');
                const colW = (CONTENT_W - 4) / 2;
                for (let idx = 0; idx < roles.length; idx += 2) {
                    const leftRole = roles[idx];
                    const rightRole = roles[idx + 1];
                    setPdfFont(doc, 'Poppins', 'bold', 8.6, COLORS.navy);
                    const lLines = doc.splitTextToSize(leftRole, colW - 10);
                    const rLines = rightRole ? doc.splitTextToSize(rightRole, colW - 10) : [];
                    const pillH = Math.max(lLines.length, rLines.length) * lineHeightMm(8.6, 1.35) + 4.5;
                    ensureSpace(pillH + 2);

                    doc.setFillColor(...COLORS.surface);
                    doc.setDrawColor(...COLORS.border);
                    doc.roundedRect(MARGIN_X, y, colW, pillH, 1.3, 1.3, 'FD');
                    doc.setFillColor(...COLORS.secondary);
                    doc.circle(MARGIN_X + 4.2, y + 4.4, 1, 'F');
                    setPdfFont(doc, 'Poppins', 'bold', 8.6, COLORS.navy);
                    drawLinesExact(doc, lLines, MARGIN_X + 7.2, y + 5.2, lineHeightMm(8.6, 1.35));

                    if (rightRole) {
                        const rx = MARGIN_X + colW + 4;
                        doc.setFillColor(...COLORS.surface);
                        doc.setDrawColor(...COLORS.border);
                        doc.roundedRect(rx, y, colW, pillH, 1.3, 1.3, 'FD');
                        doc.setFillColor(...COLORS.secondary);
                        doc.circle(rx + 4.2, y + 4.4, 1, 'F');
                        setPdfFont(doc, 'Poppins', 'bold', 8.6, COLORS.navy);
                        drawLinesExact(doc, rLines, rx + 7.2, y + 5.2, lineHeightMm(8.6, 1.35));
                    }
                    y += pillH + 2;
                }

                const noteText = 'Note: Professional readiness grows with consistent hands-on practice, project quality, and subject accuracy. Sankalp Computer Academy provides structured skill education without making unrealistic job placement or salary guarantees.';
                setPdfFont(doc, 'Inter', 'normal', 8, COLORS.muted);
                const noteLines = doc.splitTextToSize(noteText, CONTENT_W);
                const noteStep = lineHeightMm(8, 1.42);
                ensureSpace(noteLines.length * noteStep + 5);
                y += 2;
                drawLinesExact(doc, noteLines, MARGIN_X, y, noteStep);
                y += noteLines.length * noteStep + 5;
            }

            drawSubHeading('Course Completion & Certification Information');
            const compText = `${certificateDisplay}. Students complete scheduled module evaluations and practical assignments at the academy lab.\nCourse Fee: ${feeDisplay}  •  Course Duration: ${durationDisplay}`;
            setPdfFont(doc, 'Inter', 'normal', 8.8, COLORS.navy);
            const compLines = doc.splitTextToSize(compText, CONTENT_W - 10);
            const compStep = lineHeightMm(8.8, 1.45);
            const compH = compLines.length * compStep + 7;
            ensureSpace(compH + 2);
            doc.setFillColor(...COLORS.secondarySoft);
            doc.setDrawColor(...COLORS.secondaryBorder);
            doc.roundedRect(MARGIN_X, y, CONTENT_W, compH, 1.6, 1.6, 'FD');
            drawLinesExact(doc, compLines, MARGIN_X + 5, y + 6, compStep);
        }

        // =====================================================================
        // SECTION 06 — ADMISSION PROCESS & COURSE ENROLMENT GUIDE
        // =====================================================================
        startInternalPage();
        drawSectionHeader(
            'Section 06 • Enrolment Process',
            'How to Take Admission',
            'Official step-by-step admission procedure, required documents checklist, and quick WhatsApp or phone enquiry.'
        );

        drawSubHeading('Step-by-Step Admission Procedure');
        const admissionSteps = [
            { step: 'STEP 01', title: 'Choose Your Course', desc: `Review the syllabus, duration (${durationDisplay}), and goals for ${course.shortTitle || course.title} or consult faculty.` },
            { step: 'STEP 02', title: 'Contact the Academy', desc: `Message us on WhatsApp (${ACADEMY_PROFILE.phoneDisplay}) or call ${ACADEMY_PROFILE.phoneDisplay} / ${ACADEMY_PROFILE.additionalPhoneDisplay}.` },
            { step: 'STEP 03', title: 'Admission Registration', desc: 'Complete personal, academic qualification, and batch preference details via Online Admission Form or center desk.' },
            { step: 'STEP 04', title: 'Submit Documents', desc: 'Provide Passport Size Photograph, Aadhaar Card copy, and qualification details as listed on the Admission Form.' },
            { step: 'STEP 05', title: 'Applicable Fee Formalities', desc: `Complete fee formalities (${feeDisplay}) and clarify batch schedule and installment rules at the office.` },
            { step: 'STEP 06', title: 'Start Learning Journey', desc: 'Receive your batch schedule and begin guided classroom and practical computer lab training.' }
        ];

        const stepColW = (CONTENT_W - 6) / 3;
        for (let r = 0; r < admissionSteps.length; r += 3) {
            const rowItems = admissionSteps.slice(r, r + 3);
            let maxStepH = 0;
            const prepared = rowItems.map(item => {
                setPdfFont(doc, 'Inter', 'normal', 7.8, COLORS.slate);
                const dLines = doc.splitTextToSize(item.desc, stepColW - 7);
                const h = 15 + dLines.length * lineHeightMm(7.8, 1.34) + 3.5;
                if (h > maxStepH) maxStepH = h;
                return { item, dLines };
            });
            ensureSpace(maxStepH + 3);
            prepared.forEach((p, idx) => {
                const sx = MARGIN_X + idx * (stepColW + 3);
                doc.setFillColor(...COLORS.surface);
                doc.setDrawColor(...COLORS.border);
                doc.roundedRect(sx, y, stepColW, maxStepH, 1.5, 1.5, 'FD');

                doc.setFillColor(...COLORS.primarySoft);
                doc.roundedRect(sx + 3, y + 3, 14, 4.4, 0.9, 0.9, 'F');
                setPdfFont(doc, 'Poppins', 'bold', 6.8, COLORS.primary);
                doc.text(p.item.step, sx + 10, y + 6.1, { align: 'center' });

                setPdfFont(doc, 'Poppins', 'bold', 8.5, COLORS.navy);
                doc.text(p.item.title, sx + 3, y + 11.8);

                setPdfFont(doc, 'Inter', 'normal', 7.8, COLORS.slate);
                drawLinesExact(doc, p.dLines, sx + 3, y + 16, lineHeightMm(7.8, 1.34));
            });
            y += maxStepH + 3;
        }

        // Documents Checklist Callout
        const docChecklist = 'Verified Documents Checklist (Online & Offline Admission): Student Passport Size Photograph, Aadhaar Card copy, and Academic Qualification details.';
        setPdfFont(doc, 'Inter', 'normal', 8.4, COLORS.navy);
        const chkLines = doc.splitTextToSize(docChecklist, CONTENT_W - 10);
        const chkH = chkLines.length * lineHeightMm(8.4, 1.4) + 5.5;
        ensureSpace(chkH + 6);
        doc.setFillColor(...COLORS.primarySoft);
        doc.roundedRect(MARGIN_X, y + 1, CONTENT_W, chkH, 1.5, 1.5, 'F');
        doc.setFillColor(...COLORS.primary);
        doc.rect(MARGIN_X, y + 1, 1.3, chkH, 'F');
        drawLinesExact(doc, chkLines, MARGIN_X + 4.5, y + 6, lineHeightMm(8.4, 1.4));
        y += chkH + 7;

        // Course Enrolment Summary & Direct Action Card
        ensureSpace(46);
        doc.setFillColor(...COLORS.surface);
        doc.setDrawColor(...COLORS.primaryBorder);
        doc.roundedRect(MARGIN_X, y, CONTENT_W, 42, 2.2, 2.2, 'FD');
        doc.setFillColor(...COLORS.primary);
        doc.rect(MARGIN_X, y, 2, 42, 'F');

        setPdfFont(doc, 'Poppins', 'bold', 10.5, COLORS.navy);
        doc.text(`Enquire for ${course.title}`, MARGIN_X + 6, y + 8);
        setPdfFont(doc, 'Inter', 'normal', 8.6, COLORS.slate);
        doc.text(`Course Fee: ${feeDisplay}   •   Duration: ${durationDisplay}   •   Eligibility: ${eligibilityDisplay}`, MARGIN_X + 6, y + 14.5);
        doc.text('Visit our academy desk or connect with us directly for upcoming batch timings and admission assistance.', MARGIN_X + 6, y + 20.5);

        // Action pills inside Enrolment box
        const waBtnW = 62;
        doc.setFillColor(...COLORS.secondaryDark);
        doc.roundedRect(MARGIN_X + 6, y + 26.5, waBtnW, 9.5, 1.6, 1.6, 'F');
        setPdfFont(doc, 'Poppins', 'bold', 8.2, COLORS.surface);
        doc.text(`WhatsApp: ${ACADEMY_PROFILE.phoneDisplay}`, MARGIN_X + 6 + waBtnW / 2, y + 32.5, { align: 'center' });
        doc.link(MARGIN_X + 6, y + 26.5, waBtnW, 9.5, { url: whatsappUrl });

        const callBtnX = MARGIN_X + 6 + waBtnW + 4;
        const callBtnW = CONTENT_W - 12 - waBtnW - 4;
        doc.setFillColor(...COLORS.lightBg);
        doc.setDrawColor(...COLORS.border);
        doc.roundedRect(callBtnX, y + 26.5, callBtnW, 9.5, 1.6, 1.6, 'FD');
        setPdfFont(doc, 'Poppins', 'bold', 8, COLORS.navy);
        doc.text(`Call: ${ACADEMY_PROFILE.phoneDisplay}  •  ${ACADEMY_PROFILE.additionalPhoneDisplay}`, callBtnX + callBtnW / 2, y + 32.5, { align: 'center' });
        doc.link(callBtnX, y + 26.5, callBtnW, 9.5, { url: `tel:${ACADEMY_PROFILE.phoneRaw}` });

        // =====================================================================
        // FINAL BROCHURE CLOSING PAGE — ABOUT ACADEMY & DIRECTOR'S MESSAGE
        // =====================================================================
        startInternalPage();
        drawSectionHeader(
            'About The Institute & Leadership',
            'About Sankalp Computer Academy',
            `${ACADEMY_PROFILE.tagline} — Practical computer education, dedicated lab mentorship, and career-oriented digital skills training in Hyderganj, Ayodhya.`
        );

        // 1. About Sankalp Computer Academy Narrative Paragraphs
        const aboutParagraphs = [
            'Sankalp Computer Academy is dedicated to providing practical computer education and digital skill development to students in Hyderganj and nearby areas.',
            'Our focus is on hands-on learning, technical knowledge, and practical training that helps students build confidence in using modern computer applications and digital technologies.',
            'We aim to make quality computer education accessible and help learners develop skills that support their academic and professional growth.'
        ];
        const aboutParaStep = lineHeightMm(8.6, 1.38);
        const wrappedAboutParas = aboutParagraphs.map(p => doc.splitTextToSize(p, CONTENT_W - 11));
        const aboutBoxTextH = wrappedAboutParas.reduce((acc, lines, idx) => acc + lines.length * aboutParaStep + (idx < wrappedAboutParas.length - 1 ? 2.2 : 0), 0);
        const aboutBoxH = aboutBoxTextH + 8.5;

        ensureSpace(aboutBoxH + 4);
        doc.setFillColor(...COLORS.lightBg);
        doc.setDrawColor(...COLORS.border);
        doc.setLineWidth(0.25);
        doc.roundedRect(MARGIN_X, y, CONTENT_W, aboutBoxH, 2, 2, 'FD');
        doc.setFillColor(...COLORS.primary);
        doc.rect(MARGIN_X, y, 1.6, aboutBoxH, 'F');

        let ay = y + 5.6;
        setPdfFont(doc, 'Inter', 'normal', 8.6, COLORS.slate);
        wrappedAboutParas.forEach((lines, idx) => {
            drawLinesExact(doc, lines, MARGIN_X + 5.5, ay, aboutParaStep);
            ay += lines.length * aboutParaStep + (idx < wrappedAboutParas.length - 1 ? 2.2 : 0);
        });
        y += aboutBoxH + 5.5;

        // 2. Director's Message with Existing Director Photograph
        drawSubHeading("Director's Message");
        const dirMsgParas = [
            'Our mission is to bridge the gap between imagination and technology. Whether it is cutting-edge AI, modern programming, or creative innovation and VFX, we are dedicated to equipping our students with industry-ready skills to turn their creative visions into successful digital careers.',
            'We believe that practical learning, continuous improvement, and technical knowledge are essential for building a strong future.'
        ];

        const photoAreaW = 42;
        const msgStartX = MARGIN_X + photoAreaW + 9.5;
        const msgTextW = PAGE_W - MARGIN_X - msgStartX - 5;
        const dirMsgStep = lineHeightMm(8.3, 1.36);
        const wrappedDirParas = dirMsgParas.map(p => doc.splitTextToSize(p, msgTextW));
        const dirParaBlockH = wrappedDirParas.reduce((acc, lines, idx) => acc + lines.length * dirMsgStep + (idx < wrappedDirParas.length - 1 ? 2.1 : 0), 0);
        const photoDrawH = directorAsset ? (photoAreaW / directorAsset.ratio) : 52.5;
        const cappedPhotoH = Math.min(52, photoDrawH);
        const cappedPhotoW = directorAsset ? (cappedPhotoH * directorAsset.ratio) : photoAreaW;
        const leftColTotalH = cappedPhotoH + 14;
        const rightColTotalH = 9 + dirParaBlockH + 15;
        const dirCardH = Math.max(leftColTotalH, rightColTotalH) + 8;

        ensureSpace(dirCardH + 5);
        doc.setFillColor(...COLORS.surface);
        doc.setDrawColor(...COLORS.border);
        doc.setLineWidth(0.3);
        doc.roundedRect(MARGIN_X, y, CONTENT_W, dirCardH, 2.2, 2.2, 'FD');
        doc.setFillColor(...COLORS.primary);
        doc.rect(MARGIN_X, y, CONTENT_W, 1, 'F');

        // Left: Director Photograph & Caption Frame
        const photoFrameX = MARGIN_X + 4.5;
        const photoFrameY = y + 5;
        doc.setFillColor(...COLORS.lightBg);
        doc.setDrawColor(...COLORS.border);
        doc.roundedRect(photoFrameX - 0.6, photoFrameY - 0.6, cappedPhotoW + 1.2, cappedPhotoH + 1.2, 1.6, 1.6, 'FD');
        if (directorAsset) {
            doc.addImage(directorAsset.dataUrl, directorAsset.format, photoFrameX, photoFrameY, cappedPhotoW, cappedPhotoH, `sankalp-director-${directorAsset.format}`, 'FAST');
        } else {
            doc.setFillColor(...COLORS.navy);
            doc.rect(photoFrameX, photoFrameY, cappedPhotoW, cappedPhotoH, 'F');
            setPdfFont(doc, 'Poppins', 'bold', 9.5, COLORS.surface);
            doc.text('Suraj Sir', photoFrameX + cappedPhotoW / 2, photoFrameY + cappedPhotoH / 2, { align: 'center' });
        }

        // Clean Navy Caption Tag right beneath Portrait
        const capY = photoFrameY + cappedPhotoH + 1.8;
        doc.setFillColor(...COLORS.navy);
        doc.roundedRect(photoFrameX - 0.6, capY, cappedPhotoW + 1.2, 9.6, 1.4, 1.4, 'F');
        setPdfFont(doc, 'Poppins', 'bold', 7.8, COLORS.surface);
        doc.text('Suraj Sir', photoFrameX + cappedPhotoW / 2, capY + 4.2, { align: 'center' });
        setPdfFont(doc, 'Inter', 'normal', 6.6, COLORS.navyTag);
        doc.text('Founder & Director', photoFrameX + cappedPhotoW / 2, capY + 7.9, { align: 'center' });

        // Right: Director Welcome Quote & Signature
        let dy = y + 9;
        doc.setFillColor(...COLORS.primarySoft);
        doc.rect(msgStartX - 3, y + 6, 0.9, dirCardH - 12, 'F');

        setPdfFont(doc, 'Poppins', 'bold', 9.4, COLORS.primary);
        doc.text('"Welcome to Sankalp Computer Academy."', msgStartX, dy);
        dy += 6;

        setPdfFont(doc, 'Inter', 'normal', 8.3, COLORS.slate);
        wrappedDirParas.forEach((lines, idx) => {
            drawLinesExact(doc, lines, msgStartX, dy, dirMsgStep);
            dy += lines.length * dirMsgStep + (idx < wrappedDirParas.length - 1 ? 2.1 : 0);
        });
        dy += 2.5;

        doc.setDrawColor(...COLORS.border);
        doc.setLineWidth(0.25);
        doc.line(msgStartX, dy, MARGIN_X + CONTENT_W - 6, dy);
        dy += 4.5;

        setPdfFont(doc, 'Poppins', 'bold', 9.4, COLORS.navy);
        doc.text('Suraj Sir', msgStartX, dy);
        dy += 3.9;
        setPdfFont(doc, 'Poppins', 'bold', 7.6, COLORS.primary);
        doc.text('Founder & Director  |  Sankalp Computer Academy', msgStartX, dy);

        y += dirCardH + 5.5;

        // 3. Verified Academy Information, Contact Directory & QR Card
        const contactRows = [
            ['Name', ACADEMY_PROFILE.name, ACADEMY_PROFILE.website],
            ['Address', ACADEMY_PROFILE.location, ACADEMY_PROFILE.mapsUrl],
            ['Operating Hours', ACADEMY_PROFILE.timings, null],
            ['Contact', `${ACADEMY_PROFILE.phoneRaw}  •  ${ACADEMY_PROFILE.additionalPhoneRaw}`, `tel:${ACADEMY_PROFILE.phoneRaw}`],
            ['WhatsApp', `${ACADEMY_PROFILE.phoneDisplay} (WhatsApp Enquiry)`, whatsappUrl],
            ['Email & Web', `${ACADEMY_PROFILE.email}  •  ${ACADEMY_PROFILE.websiteShort}`, ACADEMY_PROFILE.website]
        ];

        const infoTableW = qrMatrix ? CONTENT_W - 42 : CONTENT_W - 8;
        let tableH = 0;
        const measuredRows = contactRows.map(([k, v, url]) => {
            setPdfFont(doc, 'Inter', 'normal', 7.9, COLORS.navy);
            const vLines = doc.splitTextToSize(v, infoTableW - 31);
            const rh = Math.max(5.2, vLines.length * lineHeightMm(7.9, 1.3) + 2);
            tableH += rh;
            return { k, vLines, rh, url };
        });

        const cardHeadH = 13.5;
        const cardBodyH = Math.max(tableH + 6, qrMatrix ? 39 : 20);
        const totalAcademyH = cardHeadH + cardBodyH;

        ensureSpace(totalAcademyH + 13);

        doc.setFillColor(...COLORS.surface);
        doc.setDrawColor(...COLORS.border);
        doc.roundedRect(MARGIN_X, y, CONTENT_W, totalAcademyH, 2.2, 2.2, 'FD');

        doc.setFillColor(...COLORS.navy);
        doc.roundedRect(MARGIN_X, y, CONTENT_W, cardHeadH, 2.2, 2.2, 'F');
        doc.rect(MARGIN_X, y + cardHeadH - 3, CONTENT_W, 3, 'F');

        setPdfFont(doc, 'Poppins', 'bold', 10.2, COLORS.surface);
        doc.text('Sankalp Computer Academy — Official Contact & Visit Info', MARGIN_X + 5, y + 6.5);
        setPdfFont(doc, 'Inter', 'normal', 7.4, COLORS.navySubtle);
        doc.text(ACADEMY_PROFILE.location, MARGIN_X + 5, y + 11.1);

        const cardLogo = headerLogoAsset || watermarkLogoAsset;
        if (cardLogo) {
            const lh = 7.6;
            const lw = lh * cardLogo.ratio;
            doc.setFillColor(...COLORS.surface);
            doc.roundedRect(PAGE_W - MARGIN_X - lw - 7, y + 2.2, lw + 4, lh + 1.8, 1.2, 1.2, 'F');
            doc.addImage(cardLogo.dataUrl, cardLogo.format, PAGE_W - MARGIN_X - lw - 5, y + 3.1, lw, lh, `sankalp-hdr-${cardLogo.format}`, 'FAST');
        }

        let cy = y + cardHeadH + 3.5;
        measuredRows.forEach((mr) => {
            doc.setDrawColor(...COLORS.border);
            doc.setLineWidth(0.2);
            setPdfFont(doc, 'Poppins', 'bold', 7.6, COLORS.primary);
            doc.text(mr.k, MARGIN_X + 5, cy + 3.5);

            setPdfFont(doc, 'Inter', 'bold', 7.9, COLORS.navy);
            drawLinesExact(doc, mr.vLines, MARGIN_X + 33, cy + 3.5, lineHeightMm(7.9, 1.3));
            if (mr.url) {
                doc.link(MARGIN_X + 33, cy, infoTableW - 33, mr.rh, { url: mr.url });
            }
            doc.line(MARGIN_X + 5, cy + mr.rh, MARGIN_X + infoTableW + 2, cy + mr.rh);
            cy += mr.rh;
        });

        // Vector QR Code Box on Right
        if (qrMatrix) {
            const qrBoxW = 28;
            const qrBoxX = PAGE_W - MARGIN_X - qrBoxW - 5;
            const qrBoxY = y + cardHeadH + 4;
            doc.setFillColor(...COLORS.lightBg);
            doc.setDrawColor(...COLORS.border);
            doc.roundedRect(qrBoxX, qrBoxY, qrBoxW, qrBoxW + 7, 1.8, 1.8, 'FD');

            const qrSizeMm = 22;
            const modMm = qrSizeMm / qrMatrix.length;
            const qrX0 = qrBoxX + (qrBoxW - qrSizeMm) / 2;
            const qrY0 = qrBoxY + 2.5;
            doc.setFillColor(...COLORS.surface);
            doc.rect(qrX0 - 1, qrY0 - 1, qrSizeMm + 2, qrSizeMm + 2, 'F');

            doc.setFillColor(...COLORS.navy);
            for (let rr = 0; rr < qrMatrix.length; rr++) {
                for (let cc = 0; cc < qrMatrix.length; cc++) {
                    if (qrMatrix[rr][cc]) {
                        doc.rect(qrX0 + cc * modMm, qrY0 + rr * modMm, modMm + 0.03, modMm + 0.03, 'F');
                    }
                }
            }

            setPdfFont(doc, 'Poppins', 'bold', 6, COLORS.primary);
            doc.text('Scan Official Website', qrBoxX + qrBoxW / 2, qrBoxY + qrBoxW + 4.4, { align: 'center' });
        }

        y += totalAcademyH + 4;

        // Closing Banner
        ensureSpace(12);
        doc.setFillColor(...COLORS.secondarySoft);
        doc.setDrawColor(...COLORS.primaryBorder);
        doc.roundedRect(MARGIN_X, y, CONTENT_W, 11.5, 1.8, 1.8, 'FD');
        setPdfFont(doc, 'Poppins', 'bold', 8.8, COLORS.navy);
        doc.text(`${ACADEMY_PROFILE.tagline}   •   Sankalp Computer Academy`, PAGE_W / 2, y + 7.2, { align: 'center' });

        // =====================================================================
        // FINAL PASS — INTERNAL PAGE RUNNING HEADER & PAGE X OF Y FOOTER
        // =====================================================================
        const totalPages = doc.getNumberOfPages();
        const internalLogo = headerLogoAsset || watermarkLogoAsset;
        for (let p = 2; p <= totalPages; p++) {
            doc.setPage(p);

            // Top thin brand rule + crisp running header with embedded Logo
            doc.setFillColor(...COLORS.primary);
            doc.rect(MARGIN_X, 9.5, CONTENT_W, 0.5, 'F');

            if (internalLogo) {
                const headLogoH = 7.4;
                const headLogoW = headLogoH * internalLogo.ratio;
                doc.addImage(internalLogo.dataUrl, internalLogo.format, MARGIN_X, 11.4, headLogoW, headLogoH, `sankalp-hdr-${internalLogo.format}`, 'FAST');
                doc.setDrawColor(...COLORS.border);
                doc.setLineWidth(0.3);
                doc.line(MARGIN_X + headLogoW + 3, 12.2, MARGIN_X + headLogoW + 3, 18.2);
                setPdfFont(doc, 'Poppins', 'bold', 7.3, COLORS.navy);
                doc.text('COURSE PROSPECTUS & SYLLABUS', MARGIN_X + headLogoW + 5.8, 16.1);
            } else {
                setPdfFont(doc, 'Poppins', 'bold', 7.8, COLORS.navy);
                doc.text('SANKALP COMPUTER ACADEMY', MARGIN_X, 16.1);
            }

            setPdfFont(doc, 'Poppins', 'bold', 7.8, COLORS.primary);
            doc.text(course.shortTitle || course.title, PAGE_W - MARGIN_X, 16.1, { align: 'right' });

            doc.setDrawColor(...COLORS.border);
            doc.setLineWidth(0.25);
            doc.line(MARGIN_X, 20.5, PAGE_W - MARGIN_X, 20.5);

            // Footer separator + 3-column metadata with exact Page X of Y
            doc.line(MARGIN_X, 281, PAGE_W - MARGIN_X, 281);
            setPdfFont(doc, 'Inter', 'normal', 7, COLORS.muted);
            doc.textWithLink(ACADEMY_PROFILE.websiteShort, MARGIN_X, 285.5, { url: ACADEMY_PROFILE.website });
            doc.text(`${ACADEMY_PROFILE.location}  |  ${ACADEMY_PROFILE.phoneRaw} • ${ACADEMY_PROFILE.additionalPhoneRaw}`, PAGE_W / 2, 285.5, { align: 'center' });
            setPdfFont(doc, 'Poppins', 'bold', 7.2, COLORS.primary);
            doc.text(`Page ${p} of ${totalPages}`, PAGE_W - MARGIN_X, 285.5, { align: 'right' });
        }

        return doc.output('blob');
    }

    function showToastMessage(text, isError) {
        const toast = document.getElementById('brochureStatusToast');
        const msgEl = document.getElementById('brochureStatusText');
        if (!toast || !msgEl) return;
        toast.classList.toggle('is-error', Boolean(isError));
        toast.classList.add('is-visible');
        msgEl.textContent = text;
        clearTimeout(toast._hideTimer);
        toast._hideTimer = setTimeout(() => {
            toast.classList.remove('is-visible');
        }, isError ? 9000 : 6000);
    }

    function setButtonsBusy(busy) {
        const buttons = document.querySelectorAll('[data-brochure-download]');
        buttons.forEach(btn => {
            btn.disabled = Boolean(busy);
            btn.setAttribute('aria-busy', busy ? 'true' : 'false');
            const label = btn.querySelector('.brochure-btn-label');
            if (!label) return;
            if (!btn.dataset.originalLabel) {
                btn.dataset.originalLabel = label.textContent.trim() || 'Brochure Download';
            }
            label.textContent = busy
                ? 'Generating PDF...'
                : btn.dataset.originalLabel;
        });
    }

    function triggerBlobDownload(blob, filename) {
        const objectUrl = URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = objectUrl;
        anchor.download = filename;
        anchor.rel = 'noopener';
        anchor.style.display = 'none';
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        setTimeout(() => {
            URL.revokeObjectURL(objectUrl);
        }, 15000);
    }

    async function downloadCourseBrochure(course, modules, enrichData) {
        if (activeDownloadPromise) {
            return activeDownloadPromise;
        }

        const validation = validateBrochureData(course, modules, enrichData);
        if (!validation.ok) {
            showToastMessage(`Unable to generate brochure PDF: ${validation.errors.join(' ')}`, true);
            return null;
        }

        const filename = buildBrochureFilename(course);
        setButtonsBusy(true);
        showToastMessage(`Generating "${filename}"...`, false);

        activeDownloadPromise = (async () => {
            try {
                const pdfBlob = await generateCoursePdfBlob(course, modules, enrichData);
                if (!pdfBlob || pdfBlob.size === 0) {
                    throw new Error('Generated PDF document was empty.');
                }
                triggerBlobDownload(pdfBlob, filename);
                showToastMessage(`Downloaded "${filename}" (${Math.round(pdfBlob.size / 1024)} KB).`, false);
                return { filename, size: pdfBlob.size };
            } catch (err) {
                console.error('[AcademyCourseBrochure] PDF generation failed:', err);
                showToastMessage(
                    `Failed to generate brochure PDF automatically. Please retry or contact us on WhatsApp (${ACADEMY_PROFILE.phoneDisplay}).`,
                    true
                );
                return null;
            } finally {
                setButtonsBusy(false);
                activeDownloadPromise = null;
            }
        })();

        return activeDownloadPromise;
    }

    // Warm-up local brand assets cleanly once script loads
    if (typeof Image !== 'undefined') {
        try {
            const preloadLogo = new Image();
            preloadLogo.decoding = 'async';
            preloadLogo.src = ACADEMY_PROFILE.logoPath;
            const preloadDirector = new Image();
            preloadDirector.decoding = 'async';
            preloadDirector.src = ACADEMY_PROFILE.directorPhotoPath;
        } catch (_) {}
    }

    global.AcademyCourseBrochure = {
        ACADEMY_PROFILE,
        buildBrochureFilename,
        buildBrochureDocumentTitle,
        categorizeVerifiedSkills,
        validateBrochureData,
        generateCoursePdfBlob,
        downloadCourseBrochure,
        _shared: {
            ACADEMY_PROFILE,
            COLORS,
            PAGE_W,
            PAGE_H,
            MARGIN_X,
            CONTENT_W,
            HEADER_END_Y,
            FOOTER_START_Y,
            uniqueCleanList,
            buildQrMatrix,
            loadImageAsAsset,
            setPdfFont,
            drawLinesExact,
            lineHeightMm,
            showToastMessage,
            triggerBlobDownload
        }
    };
})(window);
