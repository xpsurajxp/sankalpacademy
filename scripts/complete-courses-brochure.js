/**
 * Sankalp Computer Academy — Complete Master Courses & Syllabus Brochure PDF Generator
 * Pure Vanilla JS + jsPDF + Embedded Poppins/Inter Unicode Fonts (real selectable text).
 * Reuses shared drawing, image-decode, font, QR, and profile helpers from AcademyCourseBrochure._shared.
 * Directly downloads one unified multi-page A4 PDF:
 *   Section 1: Academy Introduction
 *   Section 2: Complete Course List (All 23 Active Courses & Fees Table)
 *   Section 3: Detailed Module-Wise Syllabus for All 23 Courses
 *   Section 4: Director's Message (Suraj Sir) with Official Photograph & Contact Card
 */
(function (global) {
    'use strict';

    const MASTER_BROCHURE_FILENAME = 'Sankalp_Computer_Academy_Complete_Courses_Brochure.pdf';
    let activeMasterDownloadPromise = null;

    function getSharedTools() {
        const brochureApi = global.AcademyCourseBrochure;
        if (!brochureApi || !brochureApi._shared) {
            throw new Error('Shared PDF brochure utilities are not loaded.');
        }
        return brochureApi._shared;
    }

    function setMasterButtonBusy(busy) {
        const buttons = document.querySelectorAll('[data-complete-brochure-download]');
        buttons.forEach((btn) => {
            btn.disabled = Boolean(busy);
            btn.setAttribute('aria-busy', busy ? 'true' : 'false');
            const labelEl = btn.querySelector('.master-brochure-btn-label');
            if (!labelEl) return;
            if (!btn.dataset.originalLabel) {
                btn.dataset.originalLabel = labelEl.textContent.trim() || 'Download Courses Brochure';
            }
            labelEl.textContent = busy
                ? 'Generating Complete PDF...'
                : btn.dataset.originalLabel;
        });
    }

    function sanitizeFilenameMissingReport(allCourses, detailsApi) {
        const incompleteCourses = [];
        allCourses.forEach((course) => {
            const mods = detailsApi ? detailsApi.buildCourseModules(course) : [];
            if (!Array.isArray(mods) || mods.length === 0) {
                incompleteCourses.push(course.shortTitle || course.title);
            }
        });
        return incompleteCourses;
    }

    async function generateCompleteCoursesPdfBlob() {
        const JsPdfCtor = (global.jspdf && global.jspdf.jsPDF) || global.jsPDF;
        if (!JsPdfCtor) {
            throw new Error('Client-side PDF engine (jsPDF) is not loaded.');
        }

        const shared = getSharedTools();
        const {
            ACADEMY_PROFILE,
            COLORS,
            PAGE_W,
            PAGE_H,
            MARGIN_X,
            CONTENT_W,
            HEADER_END_Y,
            FOOTER_START_Y,
            buildQrMatrix,
            loadImageAsAsset,
            setPdfFont,
            drawLinesExact,
            lineHeightMm
        } = shared;

        const allCourses = Array.isArray(global.coursesData) ? global.coursesData : [];
        if (allCourses.length === 0) {
            throw new Error('Official course catalogue data could not be loaded.');
        }

        const cfg = global.COURSE_CONFIG || {};
        const cardsApi = global.AcademyCourseCards || null;
        const detailsApi = global.AcademyCourseDetails || null;
        const incompleteCourses = sanitizeFilenameMissingReport(allCourses, detailsApi);
        const qrMatrix = buildQrMatrix(ACADEMY_PROFILE.website);

        // Wait for official Academy Logo (header + watermark variants) and Director Photograph
        const bundled = global.SANKALP_PDF_ASSETS || {};
        const [headerLogoAsset, watermarkLogoAsset, directorAsset] = await Promise.all([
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
            title: `${ACADEMY_PROFILE.name} — Complete Courses & Syllabus Brochure`,
            subject: `${ACADEMY_PROFILE.tagline} — Complete Catalogue, Fee Structure, Syllabuses (23 Courses) & Director Message`,
            author: ACADEMY_PROFILE.name,
            creator: ACADEMY_PROFILE.name
        });

        const pageHeaderTags = {};
        let currentSectionTag = 'Academy Catalogue';

        const drawWatermarkOnCurrentPage = () => {
            const wmAsset = watermarkLogoAsset || headerLogoAsset;
            if (!wmAsset) return;
            try {
                const wmW = 104;
                const wmH = wmW / wmAsset.ratio;
                const wmX = (PAGE_W - wmW) / 2;
                const wmY = (PAGE_H - wmH) / 2 + 6;
                doc.saveGraphicsState();
                doc.setGState(new doc.GState({ opacity: 0.04 }));
                doc.addImage(wmAsset.dataUrl, wmAsset.format, wmX, wmY, wmW, wmH, `sankalp-wm-${wmAsset.format}`, 'FAST');
                doc.restoreGraphicsState();
            } catch (_) {
                try { doc.restoreGraphicsState(); } catch (__) {}
            }
        };

        let y = MARGIN_X;

        const startInternalPage = (sectionTag) => {
            if (sectionTag) currentSectionTag = sectionTag;
            doc.addPage('a4', 'portrait');
            pageHeaderTags[doc.getNumberOfPages()] = currentSectionTag;
            drawWatermarkOnCurrentPage();
            y = HEADER_END_Y + 3.5;
        };

        const ensureSpace = (neededMm, onBreakCallback) => {
            if (y + neededMm > FOOTER_START_Y) {
                startInternalPage(currentSectionTag);
                if (typeof onBreakCallback === 'function') {
                    onBreakCallback();
                }
                return true;
            }
            return false;
        };

        const drawSectionHeader = (eyebrow, title, subtitle) => {
            ensureSpace(22);
            setPdfFont(doc, 'Poppins', 'bold', 7.5, COLORS.primary);
            doc.text(eyebrow.toUpperCase(), MARGIN_X, y);
            y += 4.8;

            setPdfFont(doc, 'Poppins', 'bold', 14.2, COLORS.navy);
            doc.text(title, MARGIN_X, y);
            y += 4.3;

            if (subtitle) {
                setPdfFont(doc, 'Inter', 'normal', 8.6, COLORS.muted);
                const subLines = doc.splitTextToSize(subtitle, CONTENT_W);
                const subStep = lineHeightMm(8.6, 1.36);
                drawLinesExact(doc, subLines, MARGIN_X, y, subStep);
                y += subLines.length * subStep + 1;
            }

            doc.setDrawColor(...COLORS.primary);
            doc.setLineWidth(0.5);
            doc.line(MARGIN_X, y, MARGIN_X + 26, y);
            doc.setDrawColor(...COLORS.border);
            doc.setLineWidth(0.25);
            doc.line(MARGIN_X + 26, y, PAGE_W - MARGIN_X, y);
            y += 5;
        };

        const drawSubHeading = (title) => {
            ensureSpace(11);
            doc.setFillColor(...COLORS.primary);
            doc.roundedRect(MARGIN_X, y - 3.2, 1.1, 4, 0.4, 0.4, 'F');
            setPdfFont(doc, 'Poppins', 'bold', 9.8, COLORS.navy);
            doc.text(title, MARGIN_X + 3.2, y);
            y += 4.5;
        };

        const drawCompactNumberedList = (items, badgeBgRgb) => {
            const bgColor = badgeBgRgb || COLORS.primary;
            for (let i = 0; i < items.length; i++) {
                setPdfFont(doc, 'Inter', 'normal', 8.3, COLORS.slate);
                const lines = doc.splitTextToSize(String(items[i]), CONTENT_W - 14);
                const step = lineHeightMm(8.3, 1.36);
                const rowH = Math.max(6.2, lines.length * step + 2.4);
                ensureSpace(rowH + 1.2);

                doc.setFillColor(...COLORS.lightBg);
                doc.setDrawColor(...COLORS.border);
                doc.setLineWidth(0.2);
                doc.roundedRect(MARGIN_X, y - 2.9, CONTENT_W, rowH, 1.2, 1.2, 'FD');

                doc.setFillColor(...bgColor);
                doc.roundedRect(MARGIN_X + 2, y - 1.8, 5.2, 4.1, 0.9, 0.9, 'F');
                setPdfFont(doc, 'Poppins', 'bold', 6.9, COLORS.surface);
                doc.text(String(i + 1).padStart(2, '0'), MARGIN_X + 4.6, y + 1.2, { align: 'center' });

                setPdfFont(doc, 'Inter', 'normal', 8.3, COLORS.slate);
                drawLinesExact(doc, lines, MARGIN_X + 9.8, y + 0.9, step);
                y += rowH + 1.2;
            }
            y += 2;
        };

        // =====================================================================
        // DEDICATED EDITORIAL COVER PAGE (PAGE 1 ONLY — STRICTLY SINGLE A4 PAGE)
        // =====================================================================
        // Crisp light slate architectural canvas
        doc.setFillColor(...COLORS.lightBg);
        doc.rect(0, 0, PAGE_W, PAGE_H, 'F');

        // Top dual-brand geometric accent trim along top page bleed
        doc.setFillColor(...COLORS.primary);
        doc.rect(0, 0, PAGE_W * 0.72, 2.4, 'F');
        doc.setFillColor(...COLORS.secondary);
        doc.rect(PAGE_W * 0.72, 0, PAGE_W * 0.28, 2.4, 'F');

        // Cover Top Brand Header Strip (Logo + Edition Tag)
        const coverLogo = headerLogoAsset || watermarkLogoAsset;
        if (coverLogo) {
            const logoH = 14.5;
            const logoW = logoH * coverLogo.ratio;
            doc.setFillColor(...COLORS.surface);
            doc.setDrawColor(...COLORS.border);
            doc.setLineWidth(0.25);
            doc.roundedRect(MARGIN_X, 13.5, logoW + 6, logoH + 4, 2, 2, 'FD');
            doc.addImage(coverLogo.dataUrl, coverLogo.format, MARGIN_X + 3, 15.5, logoW, logoH, `sankalp-hdr-${coverLogo.format}`, 'FAST');
        } else {
            setPdfFont(doc, 'Poppins', 'bold', 13, COLORS.primary);
            doc.text('SANKALP COMPUTER ACADEMY', MARGIN_X, 23);
        }

        setPdfFont(doc, 'Poppins', 'bold', 7.6, COLORS.primary);
        doc.text('OFFICIAL COURSE PROSPECTUS', PAGE_W - MARGIN_X, 17.5, { align: 'right' });
        setPdfFont(doc, 'Poppins', 'bold', 8.2, COLORS.navy);
        doc.text(ACADEMY_PROFILE.tagline, PAGE_W - MARGIN_X, 22.4, { align: 'right' });
        setPdfFont(doc, 'Inter', 'normal', 7.6, COLORS.muted);
        doc.text(`${ACADEMY_PROFILE.location}  •  ${allCourses.length} Official Courses`, PAGE_W - MARGIN_X, 27.3, { align: 'right' });

        doc.setDrawColor(...COLORS.primary);
        doc.setLineWidth(0.6);
        doc.line(MARGIN_X, 36.5, MARGIN_X + 28, 36.5);
        doc.setDrawColor(...COLORS.border);
        doc.setLineWidth(0.25);
        doc.line(MARGIN_X + 28, 36.5, PAGE_W - MARGIN_X, 36.5);

        // Cover Hero Focal Composition (Dark Navy Architectural Block)
        const coverHeroY = 44;
        const coverDesc =
            'Explore our professional computer courses, practical training programs, and detailed syllabuses designed to build your digital skills and technical knowledge.';
        setPdfFont(doc, 'Inter', 'normal', 9.8, COLORS.navySubtle);
        const coverDescLines = doc.splitTextToSize(coverDesc, CONTENT_W - 22);
        const coverDescStep = lineHeightMm(9.8, 1.44);
        const coverHeroH = 68 + coverDescLines.length * coverDescStep;

        doc.setFillColor(...COLORS.navy);
        doc.roundedRect(MARGIN_X, coverHeroY, CONTENT_W, coverHeroH, 3.6, 3.6, 'F');
        // Vertical indigo architectural spine inside hero block
        doc.setFillColor(...COLORS.primary);
        doc.rect(MARGIN_X, coverHeroY + 5, 2.8, coverHeroH - 10, 'F');

        // Minimal geometric editorial corner accents inside top-right of hero block
        doc.setFillColor(79, 70, 229);
        doc.rect(PAGE_W - MARGIN_X - 24, coverHeroY + 8, 16, 1.1, 'F');
        doc.setFillColor(16, 185, 129);
        doc.rect(PAGE_W - MARGIN_X - 16, coverHeroY + 11.2, 8, 1.1, 'F');

        let chy = coverHeroY + 12.5;
        setPdfFont(doc, 'Poppins', 'bold', 10, COLORS.navyTag);
        doc.text('SANKALP COMPUTER ACADEMY', MARGIN_X + 10, chy);
        doc.setFillColor(...COLORS.secondary);
        doc.rect(MARGIN_X + 10, chy + 2.6, 18, 0.9, 'F');
        chy += 14;

        setPdfFont(doc, 'Poppins', 'bold', 25, COLORS.surface);
        doc.text('COMPLETE COURSES', MARGIN_X + 10, chy);
        chy += 10.2;
        doc.text('& SYLLABUS', MARGIN_X + 10, chy);
        chy += 9.5;

        setPdfFont(doc, 'Poppins', 'bold', 11.5, COLORS.secondary);
        doc.text('Professional Computer Education & Digital Skills', MARGIN_X + 10, chy);
        chy += 6.5;

        doc.setDrawColor(...COLORS.navyDivider);
        doc.setLineWidth(0.35);
        doc.line(MARGIN_X + 10, chy, PAGE_W - MARGIN_X - 10, chy);
        chy += 7.5;

        setPdfFont(doc, 'Inter', 'normal', 9.8, COLORS.navySubtle);
        drawLinesExact(doc, coverDescLines, MARGIN_X + 10, chy, coverDescStep);

        // Cover Section: Key Highlights (All 5 Exact Highlights cleanly structured)
        let coverY = coverHeroY + coverHeroH + 10;
        doc.setFillColor(...COLORS.primary);
        doc.roundedRect(MARGIN_X, coverY - 3.3, 1.2, 4.2, 0.4, 0.4, 'F');
        setPdfFont(doc, 'Poppins', 'bold', 9.5, COLORS.navy);
        doc.text('KEY HIGHLIGHTS', MARGIN_X + 3.8, coverY);
        doc.setDrawColor(...COLORS.border);
        doc.setLineWidth(0.25);
        doc.line(MARGIN_X + 38, coverY - 1.1, PAGE_W - MARGIN_X, coverY - 1.1);
        coverY += 6;

        // Highlight 01: Featured Full-Width Strip Card
        doc.setFillColor(...COLORS.surface);
        doc.setDrawColor(...COLORS.primaryBorder);
        doc.setLineWidth(0.35);
        doc.roundedRect(MARGIN_X, coverY, CONTENT_W, 16, 2.2, 2.2, 'FD');
        doc.setFillColor(...COLORS.primary);
        doc.rect(MARGIN_X, coverY, 2.2, 16, 'F');

        doc.setFillColor(...COLORS.primary);
        doc.roundedRect(MARGIN_X + 6, coverY + 4.8, 7.2, 6.4, 1.2, 1.2, 'F');
        setPdfFont(doc, 'Poppins', 'bold', 7.8, COLORS.surface);
        doc.text('01', MARGIN_X + 9.6, coverY + 9.1, { align: 'center' });

        setPdfFont(doc, 'Poppins', 'bold', 11.2, COLORS.navy);
        doc.text('23 Professional Courses', MARGIN_X + 16.5, coverY + 9.5);

        doc.setFillColor(...COLORS.primarySoft);
        doc.roundedRect(PAGE_W - MARGIN_X - 58, coverY + 4.5, 53, 7, 1.5, 1.5, 'F');
        setPdfFont(doc, 'Poppins', 'bold', 7.4, COLORS.primary);
        doc.text('Complete Fee & Syllabus Guide', PAGE_W - MARGIN_X - 31.5, coverY + 9.1, { align: 'center' });
        coverY += 19.5;

        // Highlights 02..05 in balanced 2x2 Architectural Grid
        const coverPillars = [
            { num: '02', title: 'Practical Computer Training', accent: COLORS.secondaryDark, note: 'Dedicated hands-on daily computer lab sessions' },
            { num: '03', title: 'Computer & IT Education', accent: COLORS.primary, note: 'ADCA, ADCA Plus, DCA, O Level, CCC, DFA & Tally' },
            { num: '04', title: 'Creative Design & Animation', accent: COLORS.primary, note: 'Graphic Design, DTP, Video, Audio, 2D & 3D Media' },
            { num: '05', title: 'Programming & Artificial Intelligence', accent: COLORS.secondaryDark, note: 'C, C++, C#, Python, Web Dev & Applied AI Tools' }
        ];
        const covColW = (CONTENT_W - 5) / 2;
        const covRowH = 22.5;

        coverPillars.forEach((item, idx) => {
            const colIdx = idx % 2;
            const rowIdx = Math.floor(idx / 2);
            const cx = MARGIN_X + colIdx * (covColW + 5);
            const rTop = coverY + rowIdx * (covRowH + 4);

            doc.setFillColor(...COLORS.surface);
            doc.setDrawColor(...COLORS.border);
            doc.setLineWidth(0.3);
            doc.roundedRect(cx, rTop, covColW, covRowH, 2.2, 2.2, 'FD');
            doc.setFillColor(...item.accent);
            doc.rect(cx, rTop, covColW, 1.2, 'F');

            doc.setFillColor(...item.accent);
            doc.roundedRect(cx + 4.5, rTop + 4.8, 6.8, 5.6, 1.1, 1.1, 'F');
            setPdfFont(doc, 'Poppins', 'bold', 7.3, COLORS.surface);
            doc.text(item.num, cx + 7.9, rTop + 8.6, { align: 'center' });

            setPdfFont(doc, 'Poppins', 'bold', 9.2, COLORS.navy);
            const hlTitleLines = doc.splitTextToSize(item.title, covColW - 18);
            drawLinesExact(doc, hlTitleLines, cx + 13.5, rTop + 8.8, lineHeightMm(9.2, 1.2));

            setPdfFont(doc, 'Inter', 'normal', 7.8, COLORS.muted);
            const noteY = rTop + (hlTitleLines.length > 1 ? 18 : 15.8);
            doc.text(item.note, cx + 4.5, noteY);
        });

        // Cover Bottom Contact & Website Card
        const covContactY = 230;
        const covContactH = 44;
        doc.setFillColor(...COLORS.surface);
        doc.setDrawColor(...COLORS.border);
        doc.setLineWidth(0.35);
        doc.roundedRect(MARGIN_X, covContactY, CONTENT_W, covContactH, 2.6, 2.6, 'FD');
        doc.setFillColor(...COLORS.navy);
        doc.rect(MARGIN_X, covContactY, CONTENT_W, 1.8, 'F');

        const covInfoRows = [
            { label: 'ADDRESS', value: ACADEMY_PROFILE.location, url: ACADEMY_PROFILE.mapsUrl },
            { label: 'CONTACT NUMBERS', value: `${ACADEMY_PROFILE.phoneRaw}   •   ${ACADEMY_PROFILE.additionalPhoneRaw}`, url: `tel:${ACADEMY_PROFILE.phoneRaw}` },
            { label: 'WEBSITE', value: ACADEMY_PROFILE.websiteShort, url: ACADEMY_PROFILE.website }
        ];
        const covInfoRightLimit = qrMatrix ? PAGE_W - MARGIN_X - 42 : PAGE_W - MARGIN_X - 6;
        let ciy = covContactY + 9;
        covInfoRows.forEach((row, rIdx) => {
            setPdfFont(doc, 'Poppins', 'bold', 7.4, COLORS.primary);
            doc.text(row.label, MARGIN_X + 6, ciy);
            setPdfFont(doc, 'Poppins', 'bold', 9.4, rIdx === 2 ? COLORS.primary : COLORS.navy);
            doc.text(row.value, MARGIN_X + 42, ciy);
            if (row.url) {
                doc.link(MARGIN_X + 42, ciy - 4, covInfoRightLimit - (MARGIN_X + 42), 7.5, { url: row.url });
            }
            if (rIdx < covInfoRows.length - 1) {
                doc.setDrawColor(...COLORS.border);
                doc.setLineWidth(0.2);
                doc.line(MARGIN_X + 6, ciy + 3.6, covInfoRightLimit, ciy + 3.6);
            }
            ciy += 11.2;
        });

        if (qrMatrix) {
            const cqrBoxW = 30;
            const cqrBoxX = PAGE_W - MARGIN_X - cqrBoxW - 5;
            const cqrBoxY = covContactY + 4.5;
            doc.setFillColor(...COLORS.lightBg);
            doc.setDrawColor(...COLORS.border);
            doc.roundedRect(cqrBoxX, cqrBoxY, cqrBoxW, cqrBoxW + 6, 1.8, 1.8, 'FD');

            const cqrSizeMm = 23;
            const cmodMm = cqrSizeMm / qrMatrix.length;
            const cqrX0 = cqrBoxX + (cqrBoxW - cqrSizeMm) / 2;
            const cqrY0 = cqrBoxY + 2.3;
            doc.setFillColor(...COLORS.surface);
            doc.rect(cqrX0 - 1, cqrY0 - 1, cqrSizeMm + 2, cqrSizeMm + 2, 'F');
            doc.setFillColor(...COLORS.navy);
            for (let rr = 0; rr < qrMatrix.length; rr++) {
                for (let cc = 0; cc < qrMatrix.length; cc++) {
                    if (qrMatrix[rr][cc]) {
                        doc.rect(cqrX0 + cc * cmodMm, cqrY0 + rr * cmodMm, cmodMm + 0.03, cmodMm + 0.03, 'F');
                    }
                }
            }
            setPdfFont(doc, 'Poppins', 'bold', 5.8, COLORS.primary);
            doc.text('Scan Official Website', cqrBoxX + cqrBoxW / 2, cqrBoxY + cqrBoxW + 4.1, { align: 'center' });
        }

        // =====================================================================
        // SECTION 1 (PAGE 2): ACADEMY INTRODUCTION
        // =====================================================================
        startInternalPage('Academy Introduction');
        drawSectionHeader(
            'Section 01 • About The Institute',
            'Academy Introduction',
            `${ACADEMY_PROFILE.tagline} — Practical computer education, dedicated lab mentorship, and career-oriented digital skills training at Sankalp Computer Academy.`
        );

        const introPara =
            'Sankalp Computer Academy is dedicated to providing practical computer education and digital skill development to students in Hyderganj, Ayodhya and nearby areas. Covering 23 official programs across computer applications, accounting, CAD, programming, web design, digital marketing, multimedia, and Artificial Intelligence (AI), our training blends clear classroom instruction with dedicated daily lab practice.';
        setPdfFont(doc, 'Inter', 'normal', 8.8, COLORS.slate);
        const introLines = doc.splitTextToSize(introPara, CONTENT_W - 11);
        const introStep = lineHeightMm(8.8, 1.4);
        const introCardH = introLines.length * introStep + 8;

        doc.setFillColor(...COLORS.surface);
        doc.setDrawColor(...COLORS.border);
        doc.setLineWidth(0.3);
        doc.roundedRect(MARGIN_X, y, CONTENT_W, introCardH, 2, 2, 'FD');
        doc.setFillColor(...COLORS.primary);
        doc.rect(MARGIN_X, y, 1.8, introCardH, 'F');
        drawLinesExact(doc, introLines, MARGIN_X + 6, y + 5.6, introStep);
        y += introCardH + 6;

        // Our Mission & Our Vision Two-Column Cards
        const col2W = (CONTENT_W - 5) / 2;
        const missionVision = [
            {
                title: 'Our Mission',
                accent: COLORS.primary,
                text: 'To deliver structured, hands-on computer education that equips school students, college learners, and working professionals in Hyderganj with practical technical knowledge, daily lab confidence, and workplace-ready digital skills.'
            },
            {
                title: 'Our Vision',
                accent: COLORS.secondaryDark,
                text: 'To make accessible, honest, and quality technical education a dependable pathway for learners across Hyderganj and nearby areas—fostering continuous learning, real project execution, and career clarity.'
            }
        ];

        const mvStep = lineHeightMm(8.4, 1.38);
        const mvPrepared = missionVision.map((item) => {
            setPdfFont(doc, 'Inter', 'normal', 8.4, COLORS.slate);
            return { ...item, lines: doc.splitTextToSize(item.text, col2W - 9) };
        });
        const mvMaxLines = Math.max(...mvPrepared.map((m) => m.lines.length));
        const mvH = 12.5 + mvMaxLines * mvStep + 5;

        mvPrepared.forEach((m, idx) => {
            const mx = MARGIN_X + idx * (col2W + 5);
            doc.setFillColor(...COLORS.surface);
            doc.setDrawColor(...COLORS.border);
            doc.setLineWidth(0.3);
            doc.roundedRect(mx, y, col2W, mvH, 2.2, 2.2, 'FD');
            doc.setFillColor(...m.accent);
            doc.rect(mx, y, col2W, 1.2, 'F');

            setPdfFont(doc, 'Poppins', 'bold', 9.5, m.accent);
            doc.text(m.title, mx + 4.5, y + 7.2);

            setPdfFont(doc, 'Inter', 'normal', 8.4, COLORS.slate);
            drawLinesExact(doc, m.lines, mx + 4.5, y + 12.5, mvStep);
        });

        y += mvH + 6.5;

        // Practical Computer Education Approach Strip
        drawSubHeading('Practical Computer Education Approach');
        const approachCards = [
            { tag: '01 • GUIDED CLASSES', title: 'Instructor-Led Learning', desc: 'Step-by-step concept clarity from fundamentals to advanced applied modules.' },
            { tag: '02 • HANDS-ON LAB', title: 'Practical Computer Lab', desc: 'Dedicated daily lab sessions practicing directly on industry software tools.' },
            { tag: '03 • APPLIED SKILLS', title: 'Exercises & Projects', desc: 'Structured lab tasks, practical assignments, and academy assessments.' }
        ];
        const appW = (CONTENT_W - 6) / 3;
        const appStep = lineHeightMm(7.9, 1.34);
        const appPrepared = approachCards.map((a) => {
            setPdfFont(doc, 'Inter', 'normal', 7.9, COLORS.slate);
            return { ...a, lines: doc.splitTextToSize(a.desc, appW - 7) };
        });
        const appH = 14 + Math.max(...appPrepared.map((a) => a.lines.length)) * appStep + 4;

        appPrepared.forEach((a, idx) => {
            const ax = MARGIN_X + idx * (appW + 3);
            doc.setFillColor(...COLORS.lightBg);
            doc.setDrawColor(...COLORS.border);
            doc.roundedRect(ax, y, appW, appH, 1.6, 1.6, 'FD');
            setPdfFont(doc, 'Poppins', 'bold', 6.8, COLORS.primary);
            doc.text(a.tag, ax + 3.5, y + 5.2);
            setPdfFont(doc, 'Poppins', 'bold', 8.6, COLORS.navy);
            doc.text(a.title, ax + 3.5, y + 10.2);
            setPdfFont(doc, 'Inter', 'normal', 7.9, COLORS.slate);
            drawLinesExact(doc, a.lines, ax + 3.5, y + 14.5, appStep);
        });

        y += appH + 6.5;

        // Verified Academy Address, Contact Numbers, Operating Hours & QR Code Box
        const infoBoxHeadH = 12;
        const infoBoxBodyH = 40;
        const infoBoxH = infoBoxHeadH + infoBoxBodyH;
        const introTableW = qrMatrix ? CONTENT_W - 42 : CONTENT_W - 8;

        doc.setFillColor(...COLORS.surface);
        doc.setDrawColor(...COLORS.border);
        doc.roundedRect(MARGIN_X, y, CONTENT_W, infoBoxH, 2.2, 2.2, 'FD');

        doc.setFillColor(...COLORS.navy);
        doc.roundedRect(MARGIN_X, y, CONTENT_W, infoBoxHeadH, 2.2, 2.2, 'F');
        doc.rect(MARGIN_X, y + infoBoxHeadH - 3, CONTENT_W, 3, 'F');
        setPdfFont(doc, 'Poppins', 'bold', 9.6, COLORS.surface);
        doc.text('Sankalp Computer Academy — Official Information & Enquiry', MARGIN_X + 5, y + 7.6);

        const introRows = [
            ['Official Address', ACADEMY_PROFILE.location, ACADEMY_PROFILE.mapsUrl],
            ['Contact Numbers', `${ACADEMY_PROFILE.phoneRaw}  •  ${ACADEMY_PROFILE.additionalPhoneRaw}`, `tel:${ACADEMY_PROFILE.phoneRaw}`],
            ['Operating Hours', 'Monday – Saturday, 7:00 AM – 5:00 PM', null],
            ['Email & Website', `${ACADEMY_PROFILE.email}  •  ${ACADEMY_PROFILE.websiteShort}`, ACADEMY_PROFILE.website]
        ];
        let iy = y + infoBoxHeadH + 4.5;
        introRows.forEach(([label, val, url], rIdx) => {
            setPdfFont(doc, 'Poppins', 'bold', 7.8, COLORS.primary);
            doc.text(label, MARGIN_X + 5, iy + 3.2);
            setPdfFont(doc, 'Inter', 'bold', 8.1, COLORS.navy);
            doc.text(val, MARGIN_X + 37, iy + 3.2);
            if (url) {
                doc.link(MARGIN_X + 37, iy - 0.5, introTableW - 37, 6.2, { url });
            }
            if (rIdx < introRows.length - 1) {
                doc.setDrawColor(...COLORS.border);
                doc.setLineWidth(0.2);
                doc.line(MARGIN_X + 5, iy + 5.8, MARGIN_X + introTableW + 2, iy + 5.8);
            }
            iy += 8;
        });

        if (qrMatrix) {
            const qrBoxW = 28;
            const qrBoxX = PAGE_W - MARGIN_X - qrBoxW - 5;
            const qrBoxY = y + infoBoxHeadH + 3.2;
            doc.setFillColor(...COLORS.lightBg);
            doc.setDrawColor(...COLORS.border);
            doc.roundedRect(qrBoxX, qrBoxY, qrBoxW, qrBoxW + 6.8, 1.6, 1.6, 'FD');

            const qrSizeMm = 21.5;
            const modMm = qrSizeMm / qrMatrix.length;
            const qrX0 = qrBoxX + (qrBoxW - qrSizeMm) / 2;
            const qrY0 = qrBoxY + 2.3;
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
            setPdfFont(doc, 'Poppins', 'bold', 5.9, COLORS.primary);
            doc.text('Scan Official Website', qrBoxX + qrBoxW / 2, qrBoxY + qrBoxW + 4.5, { align: 'center' });
        }

        // =====================================================================
        // SECTION 2 (PAGE 3): COMPLETE COURSE LIST & FEE STRUCTURE (23 COURSES)
        // =====================================================================
        startInternalPage('Our Courses & Fee Structure');
        drawSectionHeader(
            'Section 02 • Complete Course Catalogue',
            'Our Courses & Fee Structure',
            `Official directory of all ${allCourses.length} active programs at Sankalp Computer Academy with official durations and course fees.`
        );

        const colSnoW = 16;
        const colNameW = 104;
        const colDurW = 32;
        const colFeeW = CONTENT_W - colSnoW - colNameW - colDurW;

        const drawCatalogTableHeader = () => {
            doc.setFillColor(...COLORS.navy);
            doc.roundedRect(MARGIN_X, y, CONTENT_W, 8.6, 1.5, 1.5, 'F');
            doc.rect(MARGIN_X, y + 5, CONTENT_W, 3.6, 'F');
            setPdfFont(doc, 'Poppins', 'bold', 7.8, COLORS.surface);
            doc.text('S.No.', MARGIN_X + colSnoW / 2, y + 5.7, { align: 'center' });
            doc.text('Course Name', MARGIN_X + colSnoW + 3, y + 5.7);
            doc.text('Duration', MARGIN_X + colSnoW + colNameW + colDurW / 2, y + 5.7, { align: 'center' });
            doc.text('Course Fee', PAGE_W - MARGIN_X - 4, y + 5.7, { align: 'right' });
            y += 8.6;
        };

        drawCatalogTableHeader();

        allCourses.forEach((course, idx) => {
            const serial = String(idx + 1);
            const courseName = course.shortTitle || course.title;
            const duration = course.duration || cfg.defaultDurationLabel || 'Flexible (Contact Academy)';
            const fee = (course.fee && cardsApi)
                ? cardsApi.formatFee(course.fee)
                : (cfg.defaultFeeLabel || 'Contact for Fee');

            setPdfFont(doc, 'Poppins', 'bold', 8.2, COLORS.navy);
            const nameLines = doc.splitTextToSize(courseName, colNameW - 6);
            const nameStep = lineHeightMm(8.2, 1.28);
            const rowH = Math.max(8, nameLines.length * nameStep + 3.2);

            if (ensureSpace(rowH)) {
                drawCatalogTableHeader();
            }

            doc.setFillColor(...(idx % 2 === 1 ? COLORS.lightBg : COLORS.surface));
            doc.setDrawColor(...COLORS.border);
            doc.setLineWidth(0.22);
            doc.rect(MARGIN_X, y, CONTENT_W, rowH, 'FD');

            // Subtle column dividers
            doc.line(MARGIN_X + colSnoW, y, MARGIN_X + colSnoW, y + rowH);
            doc.line(MARGIN_X + colSnoW + colNameW, y, MARGIN_X + colSnoW + colNameW, y + rowH);
            doc.line(MARGIN_X + colSnoW + colNameW + colDurW, y, MARGIN_X + colSnoW + colNameW + colDurW, y + rowH);

            const textY = y + 5.2;
            setPdfFont(doc, 'Poppins', 'bold', 8, COLORS.muted);
            doc.text(serial, MARGIN_X + colSnoW / 2, textY, { align: 'center' });

            setPdfFont(doc, 'Poppins', 'bold', 8.2, COLORS.navy);
            drawLinesExact(doc, nameLines, MARGIN_X + colSnoW + 3, textY, nameStep);

            setPdfFont(doc, 'Inter', 'normal', 8.1, COLORS.slate);
            doc.text(duration, MARGIN_X + colSnoW + colNameW + colDurW / 2, textY, { align: 'center' });

            setPdfFont(doc, 'Poppins', 'bold', 8.4, COLORS.primary);
            doc.text(fee, PAGE_W - MARGIN_X - 4, textY, { align: 'right' });

            y += rowH;
        });

        y += 5;
        ensureSpace(14);
        doc.setFillColor(...COLORS.primarySoft);
        doc.setDrawColor(...COLORS.primaryBorder);
        doc.roundedRect(MARGIN_X, y, CONTENT_W, 12, 1.8, 1.8, 'FD');
        setPdfFont(doc, 'Poppins', 'bold', 8.4, COLORS.navy);
        doc.text(
            `Total Official Active Courses: ${allCourses.length}   •   Complete module-wise syllabuses follow from Section 03 onward.`,
            PAGE_W / 2,
            y + 7.5,
            { align: 'center' }
        );

        // =====================================================================
        // SECTION 3: DETAILED SYLLABUS OF EVERY COURSE (01 TO 23)
        // =====================================================================
        allCourses.forEach((course, cIdx) => {
            const cNum = String(cIdx + 1).padStart(2, '0');
            const courseShort = course.shortTitle || course.title;
            startInternalPage(`${cNum}. ${courseShort}`);

            if (cIdx === 0) {
                drawSectionHeader(
                    'Section 03 • Detailed Course Syllabuses',
                    'Individual Course Syllabuses',
                    `Complete official module-wise curriculum, objectives, lab work, and learning outcomes for all ${allCourses.length} active courses.`
                );
            }

            const durationDisplay = course.duration || cfg.defaultDurationLabel || 'Flexible (Contact Academy)';
            const feeDisplay = (course.fee && cardsApi)
                ? cardsApi.formatFee(course.fee)
                : (cfg.defaultFeeLabel || 'Contact for Fee');
            const eligibilityDisplay = course.eligibility || cfg.defaultEligibility || '10th / 12th Pass';
            const modeDisplay = course.mode || cfg.defaultMode || 'Offline Classroom & Practical Lab';

            const enrichData = detailsApi
                ? detailsApi.getCourseEnrichment(course)
                : {
                    introduction: course.overview || '',
                    objectives: [],
                    practicalExercises: [],
                    projects: [],
                    learningOutcomes: []
                };
            const modules = detailsApi ? detailsApi.buildCourseModules(course) : [];
            const totalTopics = modules.reduce((sum, m) => sum + (Array.isArray(m.topics) ? m.topics.length : 0), 0);

            // Course Header Banner Card
            setPdfFont(doc, 'Poppins', 'bold', 13.5, COLORS.surface);
            const cleanCourseTitle = String(course.title || '').replace(/\u0000/g, '\\0');
            const titleLines = doc.splitTextToSize(cleanCourseTitle, CONTENT_W - 14);
            const titleStep = lineHeightMm(13.5, 1.22);

            const specRow1 = `Duration: ${durationDisplay}   |   Course Fee: ${feeDisplay}`;
            const specRow2 = `Eligibility: ${eligibilityDisplay}   |   Mode: ${modeDisplay}`;
            const specSingle = `${specRow1}   |   ${specRow2}`;
            setPdfFont(doc, 'Inter', 'bold', 7.8, COLORS.surface);
            const specStep = lineHeightMm(7.8, 1.35);
            const specMaxW = CONTENT_W - 17;
            const specLines = doc.getTextWidth(specSingle) <= specMaxW
                ? [specSingle]
                : [
                    ...doc.splitTextToSize(specRow1, specMaxW),
                    ...doc.splitTextToSize(specRow2, specMaxW)
                ];
            const specBoxH = Math.max(6.2, specLines.length * specStep + 2.8);
            const titleStartOffset = 12.5;
            const specBoxTopOffset = titleStartOffset + titleLines.length * titleStep + 1.2 - 3.2;
            const bannerH = specBoxTopOffset + specBoxH + 3.8;

            ensureSpace(bannerH + 14);
            doc.setFillColor(...COLORS.navy);
            doc.roundedRect(MARGIN_X, y, CONTENT_W, bannerH, 2.4, 2.4, 'F');
            doc.setFillColor(...COLORS.primary);
            doc.rect(MARGIN_X, y + 3, 2, bannerH - 6, 'F');

            let cy = y + 6.5;
            setPdfFont(doc, 'Poppins', 'bold', 7, COLORS.navyTag);
            doc.text(`COURSE ${cNum} OF ${allCourses.length}  •  ${String(course.category || '').toUpperCase()}`, MARGIN_X + 6.5, cy);
            cy += 6;

            setPdfFont(doc, 'Poppins', 'bold', 13.5, COLORS.surface);
            drawLinesExact(doc, titleLines, MARGIN_X + 6.5, cy, titleStep);

            // Wrapped Metadata Pills (Duration, Course Fee, Eligibility, Mode)
            const specBoxY = y + specBoxTopOffset;
            setPdfFont(doc, 'Inter', 'bold', 7.8, COLORS.surface);
            doc.setFillColor(30, 41, 59);
            doc.roundedRect(MARGIN_X + 6, specBoxY, CONTENT_W - 12, specBoxH, 1.2, 1.2, 'F');
            drawLinesExact(doc, specLines, MARGIN_X + 8.5, specBoxY + 4.1, specStep);

            y += bannerH + 5;

            // Course Overview
            drawSubHeading('Course Overview');
            const overviewBody = (enrichData.introduction && enrichData.introduction !== course.overview)
                ? `${course.overview}\n${enrichData.introduction}`
                : (course.overview || enrichData.introduction || '');
            if (overviewBody) {
                setPdfFont(doc, 'Inter', 'normal', 8.5, COLORS.slate);
                const ovStep = lineHeightMm(8.5, 1.38);
                const ovLines = doc.splitTextToSize(overviewBody, CONTENT_W);
                ensureSpace(ovLines.length * ovStep + 3);
                drawLinesExact(doc, ovLines, MARGIN_X, y, ovStep);
                y += ovLines.length * ovStep + 4;
            }

            // Course Objectives
            const objectives = Array.isArray(enrichData.objectives) ? enrichData.objectives : [];
            if (objectives.length > 0) {
                drawSubHeading('Course Objectives');
                drawCompactNumberedList(objectives, COLORS.primary);
            }

            // Complete Module-Wise Syllabus
            drawSubHeading(`Complete Syllabus (${modules.length} Module${modules.length === 1 ? '' : 's'} • ${totalTopics} Topics)`);
            modules.forEach((mod, mIdx) => {
                const modNum = String(mIdx + 1).padStart(2, '0');
                const cleanModTitle = String(mod.title || '')
                    .replace(/^Module\s+\d+\s*:?\s*/i, '')
                    .replace(/^\(([^)]+)\):\s*/, '$1: ');
                const topics = Array.isArray(mod.topics) ? mod.topics : [];
                const hasTopics = topics.length > 0;
                const topicLabel = hasTopics ? `${topics.length} Topic${topics.length === 1 ? '' : 's'}` : '';

                setPdfFont(doc, 'Poppins', 'bold', 8.8, COLORS.surface);
                const modTitleLines = doc.splitTextToSize(cleanModTitle, CONTENT_W - 50);
                const contTitleLines = doc.splitTextToSize(`${cleanModTitle} (continued)`, CONTENT_W - 50);
                const modHeadH = Math.max(7.6, Math.max(modTitleLines.length, contTitleLines.length) * lineHeightMm(8.8, 1.24) + 3.4);

                let minNeeded = modHeadH + (hasTopics ? 12 : 3);
                if (mod.summary) minNeeded += 7;
                ensureSpace(minNeeded);

                const drawModuleHeaderBar = (isContinued) => {
                    doc.setFillColor(...COLORS.navy);
                    doc.roundedRect(MARGIN_X, y, CONTENT_W, modHeadH, 1.4, 1.4, 'F');
                    doc.setFillColor(...COLORS.primary);
                    doc.roundedRect(MARGIN_X + 2.2, y + 1.5, 20.5, 4.6, 0.9, 0.9, 'F');
                    setPdfFont(doc, 'Poppins', 'bold', 6.8, COLORS.surface);
                    doc.text(`MODULE ${modNum}`, MARGIN_X + 12.45, y + 4.7, { align: 'center' });

                    setPdfFont(doc, 'Poppins', 'bold', 8.8, COLORS.surface);
                    const headingLabel = isContinued ? `${cleanModTitle} (continued)` : cleanModTitle;
                    const hLines = doc.splitTextToSize(headingLabel, CONTENT_W - 50);
                    drawLinesExact(doc, hLines, MARGIN_X + 25.5, y + 4.9, lineHeightMm(8.8, 1.24));

                    if (topicLabel) {
                        setPdfFont(doc, 'Inter', 'bold', 7.3, COLORS.navyTag);
                        doc.text(topicLabel, PAGE_W - MARGIN_X - 3, y + 4.9, { align: 'right' });
                    }
                    y += modHeadH;
                };

                drawModuleHeaderBar(false);

                if (mod.summary) {
                    setPdfFont(doc, 'Inter', 'normal', 8, COLORS.slate);
                    const sumLines = doc.splitTextToSize(mod.summary, CONTENT_W - 7);
                    const sumStep = lineHeightMm(8, 1.32);
                    const sumH = sumLines.length * sumStep + 3;
                    ensureSpace(sumH + 6, () => drawModuleHeaderBar(true));
                    doc.setFillColor(...COLORS.primarySoft);
                    doc.setDrawColor(...COLORS.border);
                    doc.rect(MARGIN_X, y, CONTENT_W, sumH, 'FD');
                    drawLinesExact(doc, sumLines, MARGIN_X + 3.5, y + 3.9, sumStep);
                    y += sumH;
                }

                topics.forEach((topic, tIdx) => {
                    setPdfFont(doc, 'Inter', 'normal', 8.3, COLORS.navy);
                    const tStep = lineHeightMm(8.3, 1.34);
                    const cleanTopicText = String(topic || '').replace(/\u0000/g, '\\0');
                    const tLines = doc.splitTextToSize(cleanTopicText, CONTENT_W - 14);
                    const tRowH = Math.max(5.6, tLines.length * tStep + 2.2);

                    ensureSpace(tRowH, () => drawModuleHeaderBar(true));

                    doc.setFillColor(...(tIdx % 2 === 1 ? COLORS.lightBg : COLORS.surface));
                    doc.setDrawColor(...COLORS.border);
                    doc.setLineWidth(0.18);
                    doc.rect(MARGIN_X, y, CONTENT_W, tRowH, 'FD');

                    setPdfFont(doc, 'Poppins', 'bold', 7.2, COLORS.primary);
                    doc.text(String(tIdx + 1).padStart(2, '0'), MARGIN_X + 4, y + 3.9);

                    setPdfFont(doc, 'Inter', 'normal', 8.3, COLORS.navy);
                    drawLinesExact(doc, tLines, MARGIN_X + 11, y + 3.9, tStep);
                    y += tRowH;
                });

                const bottomGap = hasTopics
                    ? 3.5
                    : (mIdx === modules.length - 1 ? 6.5 : 2.4);
                y += bottomGap;
            });

            // Practical Exercises & Projects (wherever available)
            const exercises = Array.isArray(enrichData.practicalExercises) ? enrichData.practicalExercises : [];
            const projects = Array.isArray(enrichData.projects) ? enrichData.projects : [];
            if (exercises.length > 0 || projects.length > 0) {
                drawSubHeading('Practical Exercises & Projects');
                if (exercises.length > 0) {
                    drawCompactNumberedList(exercises, COLORS.primary);
                }
                if (projects.length > 0) {
                    projects.forEach((proj, pIdx) => {
                        setPdfFont(doc, 'Inter', 'normal', 8.3, COLORS.slate);
                        const pStep = lineHeightMm(8.3, 1.36);
                        const pLines = doc.splitTextToSize(String(proj), CONTENT_W - 8);
                        const pH = pLines.length * pStep + 9.2;
                        ensureSpace(pH + 1.8);
                        doc.setFillColor(...COLORS.lightBg);
                        doc.setDrawColor(...COLORS.border);
                        doc.roundedRect(MARGIN_X, y, CONTENT_W, pH, 1.4, 1.4, 'FD');
                        setPdfFont(doc, 'Poppins', 'bold', 7.1, COLORS.primary);
                        doc.text(`PROJECT ${String(pIdx + 1).padStart(2, '0')}`, MARGIN_X + 4, y + 4.4);
                        setPdfFont(doc, 'Inter', 'normal', 8.3, COLORS.slate);
                        drawLinesExact(doc, pLines, MARGIN_X + 4, y + 8.6, pStep);
                        y += pH + 2;
                    });
                    y += 2;
                }
            }

            // Learning Outcomes (wherever available)
            const outcomes = Array.isArray(enrichData.learningOutcomes) ? enrichData.learningOutcomes : [];
            if (outcomes.length > 0) {
                drawSubHeading('Learning Outcomes');
                drawCompactNumberedList(outcomes, COLORS.secondaryDark);
            }
        });

        // =====================================================================
        // SECTION 4 (FINAL PAGE): DIRECTOR'S MESSAGE & CONTACT DIRECTORY
        // =====================================================================
        startInternalPage("Director's Message");
        drawSectionHeader(
            'Section 04 • Leadership & Closing Note',
            "Director's Message",
            'A note from our Founder & Director on practical learning, technical growth, and student empowerment at Sankalp Computer Academy.'
        );

        const dirMsgParas = [
            'Our mission is to bridge the gap between imagination and technology. Whether it is modern programming, artificial intelligence, or creative innovation, we are dedicated to equipping our students with practical knowledge and industry-relevant skills.',
            'We believe that practical learning, continuous improvement, and technical knowledge are essential for building a strong digital future.'
        ];

        const photoAreaW = 46;
        const msgStartX = MARGIN_X + photoAreaW + 10;
        const msgTextW = PAGE_W - MARGIN_X - msgStartX - 5;
        const dirMsgStep = lineHeightMm(8.8, 1.42);
        const wrappedDirParas = dirMsgParas.map((p) => doc.splitTextToSize(p, msgTextW));
        const dirParaBlockH = wrappedDirParas.reduce(
            (acc, lines, idx) => acc + lines.length * dirMsgStep + (idx < wrappedDirParas.length - 1 ? 3 : 0),
            0
        );
        const photoDrawH = directorAsset ? (photoAreaW / directorAsset.ratio) : 57.5;
        const cappedPhotoH = Math.min(58, photoDrawH);
        const cappedPhotoW = directorAsset ? (cappedPhotoH * directorAsset.ratio) : photoAreaW;
        const leftColTotalH = cappedPhotoH + 15;
        const rightColTotalH = 12 + dirParaBlockH + 18;
        const dirCardH = Math.max(leftColTotalH, rightColTotalH) + 10;

        ensureSpace(dirCardH + 8);
        doc.setFillColor(...COLORS.surface);
        doc.setDrawColor(...COLORS.border);
        doc.setLineWidth(0.35);
        doc.roundedRect(MARGIN_X, y, CONTENT_W, dirCardH, 2.4, 2.4, 'FD');
        doc.setFillColor(...COLORS.primary);
        doc.rect(MARGIN_X, y, CONTENT_W, 1.2, 'F');

        // Left: Official Director Photograph
        const photoFrameX = MARGIN_X + 5;
        const photoFrameY = y + 6;
        doc.setFillColor(...COLORS.lightBg);
        doc.setDrawColor(...COLORS.border);
        doc.roundedRect(photoFrameX - 0.6, photoFrameY - 0.6, cappedPhotoW + 1.2, cappedPhotoH + 1.2, 1.6, 1.6, 'FD');
        if (directorAsset) {
            doc.addImage(directorAsset.dataUrl, directorAsset.format, photoFrameX, photoFrameY, cappedPhotoW, cappedPhotoH, `sankalp-director-${directorAsset.format}`, 'FAST');
        } else {
            doc.setFillColor(...COLORS.navy);
            doc.rect(photoFrameX, photoFrameY, cappedPhotoW, cappedPhotoH, 'F');
            setPdfFont(doc, 'Poppins', 'bold', 10, COLORS.surface);
            doc.text('Suraj Sir', photoFrameX + cappedPhotoW / 2, photoFrameY + cappedPhotoH / 2, { align: 'center' });
        }

        const capY = photoFrameY + cappedPhotoH + 2;
        doc.setFillColor(...COLORS.navy);
        doc.roundedRect(photoFrameX - 0.6, capY, cappedPhotoW + 1.2, 10.5, 1.4, 1.4, 'F');
        setPdfFont(doc, 'Poppins', 'bold', 8.2, COLORS.surface);
        doc.text('Suraj Sir', photoFrameX + cappedPhotoW / 2, capY + 4.5, { align: 'center' });
        setPdfFont(doc, 'Inter', 'normal', 6.9, COLORS.navyTag);
        doc.text('Founder & Director', photoFrameX + cappedPhotoW / 2, capY + 8.4, { align: 'center' });

        // Right: Welcome Message & Signature
        let dy = y + 10.5;
        doc.setFillColor(...COLORS.primarySoft);
        doc.rect(msgStartX - 3.2, y + 6.5, 1, dirCardH - 13, 'F');

        setPdfFont(doc, 'Poppins', 'bold', 10.2, COLORS.primary);
        doc.text('"Welcome to Sankalp Computer Academy."', msgStartX, dy);
        dy += 7;

        setPdfFont(doc, 'Inter', 'normal', 8.8, COLORS.slate);
        wrappedDirParas.forEach((lines, idx) => {
            drawLinesExact(doc, lines, msgStartX, dy, dirMsgStep);
            dy += lines.length * dirMsgStep + (idx < wrappedDirParas.length - 1 ? 3 : 0);
        });
        dy += 3.5;

        doc.setDrawColor(...COLORS.border);
        doc.setLineWidth(0.25);
        doc.line(msgStartX, dy, MARGIN_X + CONTENT_W - 6, dy);
        dy += 5.2;

        setPdfFont(doc, 'Poppins', 'bold', 10, COLORS.navy);
        doc.text('Suraj Sir', msgStartX, dy);
        dy += 4.2;
        setPdfFont(doc, 'Poppins', 'bold', 8, COLORS.primary);
        doc.text('Founder & Director  |  Sankalp Computer Academy', msgStartX, dy);

        y += dirCardH + 8;

        // Final Academy Contact Directory & Logo Card + QR Code
        const finalContactRows = [
            ['Academy Name', ACADEMY_PROFILE.name, ACADEMY_PROFILE.website],
            ['Address', ACADEMY_PROFILE.location, ACADEMY_PROFILE.mapsUrl],
            ['Contact', `${ACADEMY_PROFILE.phoneRaw}  •  ${ACADEMY_PROFILE.additionalPhoneRaw}`, `tel:${ACADEMY_PROFILE.phoneRaw}`],
            ['WhatsApp', `${ACADEMY_PROFILE.phoneDisplay} (Direct Enquiry)`, `https://wa.me/${ACADEMY_PROFILE.whatsappNumber}`],
            ['Operating Hours', 'Monday – Saturday, 7:00 AM – 5:00 PM', null],
            ['Email & Website', `${ACADEMY_PROFILE.email}  •  ${ACADEMY_PROFILE.websiteShort}`, ACADEMY_PROFILE.website]
        ];

        const finalTableW = qrMatrix ? CONTENT_W - 44 : CONTENT_W - 8;
        let finalTableH = 0;
        const measuredFinalRows = finalContactRows.map(([k, v, url]) => {
            setPdfFont(doc, 'Inter', 'bold', 8.2, COLORS.navy);
            const vLines = doc.splitTextToSize(v, finalTableW - 33);
            const rh = Math.max(5.8, vLines.length * lineHeightMm(8.2, 1.32) + 2.2);
            finalTableH += rh;
            return { k, vLines, rh, url };
        });

        const finalHeadH = 14.5;
        const finalBodyH = Math.max(finalTableH + 8, qrMatrix ? 43 : 24);
        const finalTotalH = finalHeadH + finalBodyH;
        ensureSpace(finalTotalH + 16);

        doc.setFillColor(...COLORS.surface);
        doc.setDrawColor(...COLORS.border);
        doc.roundedRect(MARGIN_X, y, CONTENT_W, finalTotalH, 2.2, 2.2, 'FD');

        doc.setFillColor(...COLORS.navy);
        doc.roundedRect(MARGIN_X, y, CONTENT_W, finalHeadH, 2.2, 2.2, 'F');
        doc.rect(MARGIN_X, y + finalHeadH - 3, CONTENT_W, 3, 'F');

        setPdfFont(doc, 'Poppins', 'bold', 10.5, COLORS.surface);
        doc.text('Sankalp Computer Academy — Contact & Admission Desk', MARGIN_X + 5, y + 6.8);
        setPdfFont(doc, 'Inter', 'normal', 7.6, COLORS.navySubtle);
        doc.text(ACADEMY_PROFILE.location, MARGIN_X + 5, y + 11.6);

        const badgeLogo = headerLogoAsset || watermarkLogoAsset;
        if (badgeLogo) {
            const lh = 8;
            const lw = lh * badgeLogo.ratio;
            doc.setFillColor(...COLORS.surface);
            doc.roundedRect(PAGE_W - MARGIN_X - lw - 7, y + 2.4, lw + 4, lh + 1.8, 1.2, 1.2, 'F');
            doc.addImage(badgeLogo.dataUrl, badgeLogo.format, PAGE_W - MARGIN_X - lw - 5, y + 3.3, lw, lh, `sankalp-hdr-${badgeLogo.format}`, 'FAST');
        }

        let fy = y + finalHeadH + 4;
        measuredFinalRows.forEach((mr) => {
            doc.setDrawColor(...COLORS.border);
            doc.setLineWidth(0.2);
            setPdfFont(doc, 'Poppins', 'bold', 7.8, COLORS.primary);
            doc.text(mr.k, MARGIN_X + 5, fy + 3.8);

            setPdfFont(doc, 'Inter', 'bold', 8.2, COLORS.navy);
            drawLinesExact(doc, mr.vLines, MARGIN_X + 35, fy + 3.8, lineHeightMm(8.2, 1.32));
            if (mr.url) {
                doc.link(MARGIN_X + 35, fy, finalTableW - 35, mr.rh, { url: mr.url });
            }
            doc.line(MARGIN_X + 5, fy + mr.rh, MARGIN_X + finalTableW + 2, fy + mr.rh);
            fy += mr.rh;
        });

        if (qrMatrix) {
            const qrBoxW = 30;
            const qrBoxX = PAGE_W - MARGIN_X - qrBoxW - 5;
            const qrBoxY = y + finalHeadH + 4.5;
            doc.setFillColor(...COLORS.lightBg);
            doc.setDrawColor(...COLORS.border);
            doc.roundedRect(qrBoxX, qrBoxY, qrBoxW, qrBoxW + 7.5, 1.8, 1.8, 'FD');

            const qrSizeMm = 23;
            const modMm = qrSizeMm / qrMatrix.length;
            const qrX0 = qrBoxX + (qrBoxW - qrSizeMm) / 2;
            const qrY0 = qrBoxY + 2.8;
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

            setPdfFont(doc, 'Poppins', 'bold', 6.2, COLORS.primary);
            doc.text('Scan Official Website', qrBoxX + qrBoxW / 2, qrBoxY + qrBoxW + 5, { align: 'center' });
        }

        y += finalTotalH + 6;
        ensureSpace(13);
        doc.setFillColor(...COLORS.secondarySoft);
        doc.setDrawColor(...COLORS.primaryBorder);
        doc.roundedRect(MARGIN_X, y, CONTENT_W, 12.5, 1.8, 1.8, 'FD');
        setPdfFont(doc, 'Poppins', 'bold', 9.2, COLORS.navy);
        doc.text(`${ACADEMY_PROFILE.tagline}   •   Sankalp Computer Academy`, PAGE_W / 2, y + 7.7, { align: 'center' });

        // =====================================================================
        // FINAL PASS — HEADERS & CONSISTENT PAGE X OF Y FOOTERS ACROSS ALL PAGES
        // =====================================================================
        const totalPages = doc.getNumberOfPages();
        const internalLogo = headerLogoAsset || watermarkLogoAsset;

        // Page 1 Cover Bottom Footer
        doc.setPage(1);
        doc.setDrawColor(...COLORS.border);
        doc.setLineWidth(0.3);
        doc.line(MARGIN_X, 281, PAGE_W - MARGIN_X, 281);
        setPdfFont(doc, 'Inter', 'normal', 7, COLORS.muted);
        doc.textWithLink(ACADEMY_PROFILE.websiteShort, MARGIN_X, 285.5, { url: ACADEMY_PROFILE.website });
        doc.text(`${ACADEMY_PROFILE.location}  |  ${ACADEMY_PROFILE.phoneRaw} • ${ACADEMY_PROFILE.additionalPhoneRaw}`, PAGE_W / 2, 285.5, { align: 'center' });
        setPdfFont(doc, 'Poppins', 'bold', 7.2, COLORS.primary);
        doc.text(`Page 1 of ${totalPages}`, PAGE_W - MARGIN_X, 285.5, { align: 'right' });

        for (let p = 2; p <= totalPages; p++) {
            doc.setPage(p);

            doc.setFillColor(...COLORS.primary);
            doc.rect(MARGIN_X, 9.5, CONTENT_W, 0.5, 'F');

            if (internalLogo) {
                const headLogoH = 7.2;
                const headLogoW = headLogoH * internalLogo.ratio;
                doc.addImage(internalLogo.dataUrl, internalLogo.format, MARGIN_X, 11.5, headLogoW, headLogoH, `sankalp-hdr-${internalLogo.format}`, 'FAST');
                doc.setDrawColor(...COLORS.border);
                doc.setLineWidth(0.3);
                doc.line(MARGIN_X + headLogoW + 3, 12.2, MARGIN_X + headLogoW + 3, 18.2);
                setPdfFont(doc, 'Poppins', 'bold', 7.2, COLORS.navy);
                doc.text('COMPLETE COURSES BROCHURE', MARGIN_X + headLogoW + 5.8, 16.1);
            } else {
                setPdfFont(doc, 'Poppins', 'bold', 7.8, COLORS.navy);
                doc.text('SANKALP COMPUTER ACADEMY', MARGIN_X, 16.1);
            }

            setPdfFont(doc, 'Poppins', 'bold', 7.6, COLORS.primary);
            doc.text(pageHeaderTags[p] || 'Course Catalogue', PAGE_W - MARGIN_X, 16.1, { align: 'right' });

            doc.setDrawColor(...COLORS.border);
            doc.setLineWidth(0.25);
            doc.line(MARGIN_X, 20.5, PAGE_W - MARGIN_X, 20.5);

            doc.line(MARGIN_X, 281, PAGE_W - MARGIN_X, 281);
            setPdfFont(doc, 'Inter', 'normal', 7, COLORS.muted);
            doc.textWithLink(ACADEMY_PROFILE.websiteShort, MARGIN_X, 285.5, { url: ACADEMY_PROFILE.website });
            doc.text(`${ACADEMY_PROFILE.location}  |  ${ACADEMY_PROFILE.phoneRaw} • ${ACADEMY_PROFILE.additionalPhoneRaw}`, PAGE_W / 2, 285.5, { align: 'center' });
            setPdfFont(doc, 'Poppins', 'bold', 7.2, COLORS.primary);
            doc.text(`Page ${p} of ${totalPages}`, PAGE_W - MARGIN_X, 285.5, { align: 'right' });
        }

        return {
            blob: doc.output('blob'),
            pageCount: totalPages,
            courseCount: allCourses.length,
            incompleteCourses
        };
    }

    async function downloadCompleteCoursesBrochure() {
        if (activeMasterDownloadPromise) {
            return activeMasterDownloadPromise;
        }

        const shared = getSharedTools();
        const { ACADEMY_PROFILE, showToastMessage, triggerBlobDownload } = shared;

        setMasterButtonBusy(true);
        showToastMessage('Preparing complete 23-course brochure PDF...', false);

        activeMasterDownloadPromise = (async () => {
            try {
                // Allow browser to paint loading button & toast before generating multi-page PDF
                await new Promise((resolve) => setTimeout(resolve, 40));
                const result = await generateCompleteCoursesPdfBlob();
                if (!result || !result.blob || result.blob.size === 0) {
                    throw new Error('Generated brochure PDF was empty.');
                }
                triggerBlobDownload(result.blob, MASTER_BROCHURE_FILENAME);
                const sizeKb = Math.round(result.blob.size / 1024);
                const warnSuffix = result.incompleteCourses.length > 0
                    ? ` (Note: Missing syllabus modules for: ${result.incompleteCourses.join(', ')})`
                    : '';
                showToastMessage(
                    `Downloaded "${MASTER_BROCHURE_FILENAME}" (${result.pageCount} pages, ${sizeKb} KB).${warnSuffix}`,
                    false
                );
                return {
                    filename: MASTER_BROCHURE_FILENAME,
                    size: result.blob.size,
                    pageCount: result.pageCount,
                    courseCount: result.courseCount,
                    incompleteCourses: result.incompleteCourses
                };
            } catch (err) {
                console.error('[AcademyCompleteCoursesBrochure] PDF generation failed:', err);
                showToastMessage(
                    `Unable to generate Complete Courses Brochure PDF automatically. Please retry or contact us (${ACADEMY_PROFILE.phoneDisplay}).`,
                    true
                );
                return null;
            } finally {
                setMasterButtonBusy(false);
                activeMasterDownloadPromise = null;
            }
        })();

        return activeMasterDownloadPromise;
    }

    global.AcademyCompleteCoursesBrochure = {
        FILENAME: MASTER_BROCHURE_FILENAME,
        generateCompleteCoursesPdfBlob,
        downloadCompleteCoursesBrochure
    };
})(window);
