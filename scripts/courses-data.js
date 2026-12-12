/**
 * Sankalp Computer Academy — Official Course Catalog & Configuration Store
 * Website: https://www.sankalpacademy.online/
 *
 * Single source of truth for all 13 course categories and 30 official courses.
 * Fee, duration, and certificate fields can be configured per course here once verified.
 */
(function (global) {
    const COURSE_CONFIG = {
        academyName: 'Sankalp Computer Academy',
        websiteUrl: 'https://www.sankalpacademy.online/',
        whatsappNumber: '918808800266',
        primaryContact: '8808800266',
        additionalContact: '8808807636',
        additionalWhatsappNumber: '918808807636',
        location: 'Hyderganj Market, Ayodhya, Uttar Pradesh',
        timings: 'Mon – Sat, 8:00 AM – 8:00 PM',
        defaultDurationLabel: 'Flexible (Contact Academy)',
        defaultFeeLabel: 'Contact for Fee',
        defaultEligibility: '10th / 12th Pass (Verify at Academy)',
        defaultMode: 'Offline Classroom & Practical Lab',
        defaultTrainingType: 'Instructor-Led & Practical Lab Practice',
        defaultCertificateNote: 'Completion certificate details available at the academy',
        defaultCertificateLabel: 'Certificate: Confirm at Academy'
    };

    const COURSE_CATEGORIES = [
        {
            code: '01',
            id: 'computer-applications',
            slug: 'computer-applications-certification',
            name: 'Computer Applications & Certification Courses',
            shortName: 'Computer Applications & Certification',
            description: 'Foundational to advanced diploma and certification tracks covering office automation, operating systems, accounting basics, web tools, and IT literacy.'
        },
        {
            code: '02',
            id: 'accounting-financial',
            slug: 'accounting-financial-management',
            name: 'Accounting & Financial Management',
            shortName: 'Accounting & Financial',
            description: 'Practical computerized accounting, Tally Prime workflows, GST/TDS compliance concepts, and business financial reporting.'
        },
        {
            code: '03',
            id: 'cad-technical',
            slug: 'cad-technical-designing',
            name: 'CAD & Technical Designing',
            shortName: 'CAD & Technical Designing',
            description: 'Precision 2D computer-aided drafting and technical 3D modeling using AutoCAD.'
        },
        {
            code: '04',
            id: 'programming-development',
            slug: 'programming-software-development',
            name: 'Programming & Software Development',
            shortName: 'Programming & Development',
            description: 'Structured logic building and software programming across Python, C, C++, C#, and core programming principles.'
        },
        {
            code: '05',
            id: 'web-designing',
            slug: 'web-designing-front-end-development',
            name: 'Web Designing & Front-End Development',
            shortName: 'Web & Front-End Design',
            description: 'Responsive website design and interactive front-end engineering using HTML5, CSS3, frameworks, JavaScript, and Photoshop.'
        },
        {
            code: '06',
            id: 'digital-marketing',
            slug: 'digital-marketing-online-promotion',
            name: 'Digital Marketing & Online Promotion',
            shortName: 'Digital Marketing',
            description: 'Practical online promotion spanning SEO, social media marketing, Google Ads, content marketing, email campaigns, and web analytics.'
        },
        {
            code: '07',
            id: 'graphic-designing',
            slug: 'graphic-designing-creative-media',
            name: 'Graphic Designing & Creative Media',
            shortName: 'Graphic Designing',
            description: 'Creative visual communication, brand identity, and advertising layouts with Adobe Suite, CorelDRAW, and AI graphic workflows.'
        },
        {
            code: '08',
            id: 'desktop-publishing',
            slug: 'desktop-publishing-dtp',
            name: 'Desktop Publishing (DTP)',
            shortName: 'Desktop Publishing (DTP)',
            description: 'Commercial print media, multi-page typography, book/magazine/newspaper formatting, and pre-press page layout design.'
        },
        {
            code: '09',
            id: 'video-editing',
            slug: 'video-editing-post-production',
            name: 'Video Editing & Post-Production',
            shortName: 'Video Editing',
            description: 'Non-linear editing, visual effects, Fusion node compositing, and professional color grading across Premiere Pro, DaVinci Resolve, and After Effects.'
        },
        {
            code: '10',
            id: 'audio-editing',
            slug: 'audio-editing-sound-design',
            name: 'Audio Editing & Sound Design',
            shortName: 'Audio & Sound Design',
            description: 'Clean studio vocal recording, multitrack mixing, noise restoration, and mastering using Adobe Audition and Audacity.'
        },
        {
            code: '11',
            id: '2d-animation',
            slug: '2d-animation-motion-graphics',
            name: '2D Animation & Motion Graphics',
            shortName: '2D Animation & Motion',
            description: 'Frame-by-frame character animation, rigged motion graphics, animated logos, and kinetic typography using Adobe Animate and Toon Boom Harmony.'
        },
        {
            code: '12',
            id: '3d-animation',
            slug: '3d-animation-modelling-visualization',
            name: '3D Animation, Modelling & Visualization',
            shortName: '3D Animation & Modeling',
            description: '3D modeling, UV texturing, lighting, rendering, character rigging, and architectural visualization with Blender, Maya, Cinema 4D, and Sweet Home 3D.'
        },
        {
            code: '13',
            id: 'ai-digital-tools',
            slug: 'artificial-intelligence-ai-tools',
            name: 'Artificial Intelligence & AI-Powered Digital Tools',
            shortName: 'Artificial Intelligence (AI)',
            description: 'Applied AI literacy and modern generative AI toolkits for design, visual media creation, writing workflows, and marketing productivity.'
        }
    ];

    /**
     * Primary 7 filter pills for Courses Listing Page, mapped across all 30 courses.
     */
    const COURSE_FILTER_GROUPS = [
        {
            id: 'all',
            label: 'All Courses',
            courseIds: null
        },
        {
            id: 'fundamentals',
            label: 'Computer Fundamentals',
            courseIds: ['adca', 'adca-plus', 'dca', 'dca-plus', 'ccc', 'o-level']
        },
        {
            id: 'accounting',
            label: 'Accounting & Office',
            courseIds: ['dfa', 'adfa', 'tally-prime', 'advanced-computerized-accounting', 'financial-accounting-taxation', 'adca', 'dca']
        },
        {
            id: 'programming',
            label: 'Programming & Development',
            courseIds: ['programming-languages', 'python-programming', 'c-programming', 'cpp-programming', 'csharp-programming', 'web-designing-frontend-development', 'o-level']
        },
        {
            id: 'design',
            label: 'Design & Multimedia',
            courseIds: ['autocad', 'graphic-designing', 'desktop-publishing-dtp', 'video-editing-post-production', 'audio-editing-sound-design', '2d-animation-motion-graphics', '3d-animation-visualization', 'ai-powered-graphic-design', 'ai-tools-video-image-creation']
        },
        {
            id: 'ai',
            label: 'AI & Modern Technology',
            courseIds: ['ai-fundamentals', 'ai-powered-graphic-design', 'ai-tools-video-image-creation', 'ai-assisted-content-creation', 'ai-tools-digital-marketing', 'digital-marketing']
        },
        {
            id: 'certification',
            label: 'Certification Courses',
            courseIds: ['adca', 'adca-plus', 'dca', 'dca-plus', 'o-level', 'ccc', 'dfa', 'adfa']
        }
    ];

    /**
     * Backward-compatible aliases so existing links (footer, cards, external bookmarks)
     * resolve seamlessly to canonical 30-course slugs.
     */
    const COURSE_ID_ALIASES = {
        'python': 'python-programming',
        'web-development': 'web-designing-frontend-development',
        'wordpress': 'web-designing-frontend-development',
        'dtp': 'desktop-publishing-dtp',
        'video-editing-basic': 'video-editing-post-production',
        'video-editing-advance': 'video-editing-post-production',
        'animation-motion-graphics': '2d-animation-motion-graphics',
        'ai-generative': 'ai-fundamentals',
        'advance-excel': 'advanced-computerized-accounting'
    };

    const coursesData = [
        // =====================================================================
        // CATEGORY 01: Computer Applications & Certification Courses (1-8)
        // =====================================================================
        {
            number: 1,
            id: 'adca',
            slug: 'adca',
            title: 'ADCA – Advanced Diploma in Computer Applications',
            shortTitle: 'ADCA',
            categoryId: 'computer-applications',
            category: 'Computer Applications & Certification Courses',
            duration: '12 Months',
            fee: '6500₹',
            mode: 'Offline Classroom & Practical Lab',
            trainingType: 'Instructor-Led & Practical Lab Practice',
            eligibility: '10th / 12th Pass',
            certificateLabel: 'Academy Assessment Included',
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'A comprehensive 12-month computer program covering computer fundamentals, Windows OS, full Microsoft Office automation, bilingual typing, Tally Prime accounting, DTP basics, HTML/CSS web fundamentals, and everyday internet operations.',
            tools: ['Windows OS', 'MS Word', 'MS Excel', 'MS PowerPoint', 'MS Access', 'Tally Prime', 'Photoshop', 'CorelDRAW', 'HTML & CSS', 'Hindi & English Typing'],
            seo: {
                pageTitle: 'ADCA Course Syllabus & Details | Sankalp Computer Academy',
                metaDescription: 'Explore the complete ADCA (Advanced Diploma in Computer Applications) curriculum at Sankalp Computer Academy: MS Office, Tally Prime, DTP basics, HTML/CSS, and lab projects.',
                keywords: 'ADCA course syllabus, Advanced Diploma in Computer Applications, computer course Hyderganj Ayodhya, MS Office Tally ADCA'
            }
        },
        {
            number: 2,
            id: 'adca-plus',
            slug: 'adca-plus',
            title: 'ADCA Plus – Advanced Diploma in Computer Applications Plus',
            shortTitle: 'ADCA Plus',
            categoryId: 'computer-applications',
            category: 'Computer Applications & Certification Courses',
            duration: '15 Months',
            fee: '8500₹',
            mode: 'Offline Classroom & Practical Lab',
            trainingType: 'Extended Multi-Domain Practical Program',
            eligibility: '10th / 12th Pass',
            certificateLabel: 'Academy Assessment Included',
            isPopular: true,
            image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Our extended flagship diploma built for deeper multi-domain proficiency across Office automation, advanced Tally Prime GST accounting, complete print graphics (Photoshop, CorelDRAW, InDesign), front-end web development with JavaScript frameworks, Python coding foundations, cyber security, and AI literacy.',
            tools: ['MS Office Suite', 'Hindi Typing', 'Tally Prime GST', 'Photoshop', 'CorelDRAW', 'Adobe InDesign', 'HTML5 & CSS3', 'JavaScript & Angular Concepts', 'Python Basics', 'Cyber Security & AI Basics'],
            seo: {
                pageTitle: 'ADCA Plus Course Syllabus & Details | Sankalp Computer Academy',
                metaDescription: 'Full ADCA Plus syllabus at Sankalp Computer Academy: extended training in Office Automation, Tally Prime GST, Graphic Publishing, Web Development, Python, and AI fundamentals.',
                keywords: 'ADCA Plus syllabus, ADCA vs ADCA Plus, multi-skill computer course Ayodhya, coding graphic accounting diploma'
            }
        },
        {
            number: 3,
            id: 'dca',
            slug: 'dca',
            title: 'DCA – Diploma in Computer Applications',
            shortTitle: 'DCA',
            categoryId: 'computer-applications',
            category: 'Computer Applications & Certification Courses',
            duration: '06 Months',
            fee: '3500₹',
            mode: 'Offline Classroom & Practical Lab',
            trainingType: 'Foundational Practical Lab Training',
            eligibility: '10th Pass / Beginners',
            certificateLabel: 'Academy Assessment Included',
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'A focused 6-month foundational diploma designed to help beginners master essential computer operations, Windows file management, Microsoft Office productivity (Word, Excel, PowerPoint, Access), and safe internet usage.',
            tools: ['Computer Hardware Basics', 'Windows OS', 'Notepad & WordPad', 'MS Paint & DOS', 'MS Word', 'MS Excel', 'MS PowerPoint', 'MS Access', 'Internet & Email'],
            seo: {
                pageTitle: 'DCA Course Syllabus & Details | Sankalp Computer Academy',
                metaDescription: 'Learn computer fundamentals, Windows OS, MS Word, Excel, PowerPoint, Access, and internet applications in the DCA course at Sankalp Computer Academy.',
                keywords: 'DCA course syllabus, Diploma in Computer Applications, 6 month computer course Hyderganj, basic computer course'
            }
        },
        {
            number: 4,
            id: 'dca-plus',
            slug: 'dca-plus',
            title: 'DCA Plus – Diploma in Computer Applications Plus',
            shortTitle: 'DCA Plus',
            categoryId: 'computer-applications',
            category: 'Computer Applications & Certification Courses',
            duration: null,
            fee: null,
            mode: 'Offline Classroom & Practical Lab',
            trainingType: 'Enhanced Office & Everyday Digital Tools',
            eligibility: '10th Pass (Configurable)',
            certificateLabel: null,
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'An upgraded diploma track extending core DCA skills with faster English & Hindi typing workflows, advanced spreadsheet formulas and office reporting, basic image editing & print layout essentials, e-Governance portals, and Tally accounting orientation.',
            tools: ['Windows 10/11', 'MS Word & Mail Merge', 'Excel Formulas & Charts', 'PowerPoint Design', 'English & Hindi Typing', 'Tally Orientation', 'Photoshop Basics', 'Digital e-Governance Services'],
            seo: {
                pageTitle: 'DCA Plus Course Syllabus & Details | Sankalp Computer Academy',
                metaDescription: 'Explore the DCA Plus curriculum combining DCA fundamentals with bilingual typing, Excel reporting, Tally orientation, basic graphics, and digital governance tools.',
                keywords: 'DCA Plus course syllabus, DCA vs DCA Plus, office automation typing Tally basics, computer course Ayodhya'
            }
        },
        {
            number: 5,
            id: 'o-level',
            slug: 'o-level',
            title: 'O Level – NIELIT O Level Certification Course',
            shortTitle: 'O Level',
            categoryId: 'computer-applications',
            category: 'Computer Applications & Certification Courses',
            duration: '1 Year',
            fee: '15000₹',
            mode: 'Offline Classroom & Coding Lab',
            trainingType: 'NIELIT R5 Curriculum Preparation',
            eligibility: '12th Pass (as per NIELIT norms)',
            certificateLabel: 'NIELIT R5 Curriculum Alignment (Verify Registration)',
            isPopular: true,
            image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Comprehensive preparation aligned with the official NIELIT O Level Revision 5 (R5.1) syllabus covering M1-R5 IT Tools & Network Basics, M2-R5 Web Designing & Publishing, M3-R5 Python Programming, M4-R5 Internet of Things (IoT), PR1-R5 Practical, and PJ1-R5 Project guidance.',
            tools: ['LibreOffice Writer/Calc/Impress (M1-R5)', 'HTML5, CSS3, W3.CSS & JavaScript (M2-R5)', 'Python & NumPy (M3-R5)', 'Arduino / IoT Sensors Concepts (M4-R5)', 'PR1-R5 Practical Lab', 'PJ1-R5 Project'],
            seo: {
                pageTitle: 'NIELIT O Level Syllabus (M1-R5 to M4-R5) | Sankalp Computer Academy',
                metaDescription: 'Detailed O Level course modules aligned to the official NIELIT R5 curriculum: M1-R5 IT Tools, M2-R5 Web Design, M3-R5 Python, M4-R5 IoT, practicals, and project.',
                keywords: 'NIELIT O Level syllabus, M1-R5 M2-R5 M3-R5 M4-R5, O Level computer course Hyderganj Ayodhya, PR1-R5 PJ1-R5'
            }
        },
        {
            number: 6,
            id: 'ccc',
            slug: 'ccc',
            title: 'CCC – Course on Computer Concepts',
            shortTitle: 'CCC',
            categoryId: 'computer-applications',
            category: 'Computer Applications & Certification Courses',
            duration: '03 Months',
            fee: '2500₹',
            mode: 'Offline Classroom & Practical Lab',
            trainingType: 'NIELIT CCC Curriculum Preparation',
            eligibility: 'Open to All Learners',
            certificateLabel: 'NIELIT CCC Curriculum Alignment (Verify Exam Details)',
            isPopular: true,
            image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Structured practical and theory preparation aligned with the 9-chapter official NIELIT Course on Computer Concepts (CCC) curriculum: computer literacy, GUI operating systems, LibreOffice Writer/Calc/Impress, Internet & Email, Digital Financial Tools, e-Governance, Cyber Security, and FutureSkills.',
            tools: ['Computer Basics', 'GUI Operating System', 'LibreOffice Writer', 'LibreOffice Calc', 'LibreOffice Impress', 'Internet & WWW', 'Email & e-Governance', 'UPI / AEPS Digital Banking', 'Cyber Security & FutureSkills'],
            seo: {
                pageTitle: 'CCC Course Syllabus (Course on Computer Concepts) | Sankalp Computer Academy',
                metaDescription: 'Complete 9-unit CCC syllabus matching NIELIT Course on Computer Concepts: LibreOffice Writer, Calc, Impress, Internet, Digital Banking, e-Governance, and FutureSkills.',
                keywords: 'CCC syllabus, Course on Computer Concepts, NIELIT CCC preparation Ayodhya, LibreOffice Writer Calc Impress'
            }
        },
        {
            number: 7,
            id: 'dfa',
            slug: 'dfa',
            title: 'DFA – Diploma in Financial Accounting',
            shortTitle: 'DFA',
            categoryId: 'computer-applications',
            category: 'Computer Applications & Certification Courses',
            duration: '06 Months',
            fee: '4500₹',
            mode: 'Offline Classroom & Accounting Lab',
            trainingType: 'Office & Essential Accounting Practice',
            eligibility: '10th / 12th Pass',
            certificateLabel: 'Academy Assessment Included',
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'A focused 6-month accounting diploma teaching core computer operations, MS Office tools (Word, Excel, PowerPoint), manual-to-digital accounting rules, ledger creation, voucher entries, inventory tracking, GST billing basics, and Day Book reports in Tally Prime.',
            tools: ['Windows OS', 'MS Word', 'MS Excel', 'MS PowerPoint', 'Tally Prime Ledgers & Vouchers', 'Basic GST Invoicing', 'Inventory & Trial Balance'],
            seo: {
                pageTitle: 'DFA Course Syllabus (Financial Accounting) | Sankalp Computer Academy',
                metaDescription: 'Explore the DFA (Diploma in Financial Accounting) syllabus at Sankalp Computer Academy covering MS Office, core accounting principles, and Tally Prime billing & vouchers.',
                keywords: 'DFA syllabus, Diploma in Financial Accounting, Tally Prime diploma course Ayodhya, GST billing basics'
            }
        },
        {
            number: 8,
            id: 'adfa',
            slug: 'adfa',
            title: 'ADFA – Advanced Diploma in Financial Accounting',
            shortTitle: 'ADFA',
            categoryId: 'computer-applications',
            category: 'Computer Applications & Certification Courses',
            duration: '12 Months',
            fee: '8500₹',
            mode: 'Offline Classroom & Accounting Lab',
            trainingType: 'Advanced Accounting & Business Tech Program',
            eligibility: '12th Pass / Commerce & Career Learners',
            certificateLabel: 'Academy Assessment Included',
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'An advanced 12-month diploma expanding beyond DFA into complete Tally Prime taxation (GST, TDS, TCS, Payroll, Cost Centres, Bank Reconciliation), Advance Excel financial analysis, Cyber Security hygiene, web basics (HTML/CSS/JS), and introductory Python automation concepts.',
            tools: ['MS Office & Advance Excel', 'Tally Prime GST / TDS / TCS / Payroll', 'Bank Reconciliation & Final Accounts', 'Cyber Security Basics', 'HTML, CSS & JavaScript', 'Python Introduction'],
            seo: {
                pageTitle: 'ADFA Course Syllabus & Modules | Sankalp Computer Academy',
                metaDescription: 'See the full ADFA (Advanced Diploma in Financial Accounting) syllabus: Tally Prime GST/TDS/Payroll, Advance Excel reporting, cyber security, web tools, and Python basics.',
                keywords: 'ADFA syllabus, Advanced Diploma in Financial Accounting, DFA vs ADFA, Tally GST TDS payroll course'
            }
        },

        // =====================================================================
        // CATEGORY 02: Accounting & Financial Management (9-11)
        // =====================================================================
        {
            number: 9,
            id: 'tally-prime',
            slug: 'tally-prime',
            title: 'Tally Prime – Computerized Accounting & GST',
            shortTitle: 'Tally Prime',
            categoryId: 'accounting-financial',
            category: 'Accounting & Financial Management',
            duration: '03 Months',
            fee: '3500₹',
            mode: 'Offline Classroom & Practical Lab',
            trainingType: 'Specialized Accounting Software Lab',
            eligibility: '10th / 12th Pass or Commerce Learners',
            certificateLabel: 'Academy Assessment Included',
            isPopular: true,
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Intensive hands-on mastery of Tally Prime covering company creation, Golden Rules of Accounting, double-entry vouchers, batch & godown inventory, E-Way Bill / GST billing, TDS, TCS, Payroll, and bank reconciliation statements.',
            tools: ['Tally Prime', 'Ledgers & Chart of Accounts', 'Inventory & Stock Valuation', 'GST Invoicing & GSTR Reports', 'TDS & TCS', 'Payroll & Attendance', 'Bank Reconciliation'],
            seo: {
                pageTitle: 'Tally Prime & GST Course Syllabus | Sankalp Computer Academy',
                metaDescription: 'Master Tally Prime with GST, inventory management, TDS, TCS, payroll, and banking reports in this practical computerized accounting course.',
                keywords: 'Tally Prime course syllabus, GST accounting training Ayodhya, Tally Prime vouchers inventory payroll'
            }
        },
        {
            number: 10,
            id: 'advanced-computerized-accounting',
            slug: 'advanced-computerized-accounting',
            title: 'Advanced Computerized Accounting',
            shortTitle: 'Adv. Computerized Accounting',
            categoryId: 'accounting-financial',
            category: 'Accounting & Financial Management',
            duration: null,
            fee: null,
            mode: 'Offline Classroom & Practical Lab',
            trainingType: 'MIS, Automation & Multi-Entity Accounting Lab',
            eligibility: 'Basic Computer & Accounting Knowledge (Configurable)',
            certificateLabel: null,
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Designed for learners stepping beyond basic bookkeeping into multi-branch accounting, automated MIS dashboards with Advance Excel (Pivot Tables, XLOOKUP, reconciliation sheets), Tally cost centers, credit control, TDS/GST audit checks, and security backup workflows.',
            tools: ['Advance MS Excel', 'VLOOKUP / XLOOKUP / Pivot Tables', 'Tally Prime Multi-Godown & Cost Centres', 'Automated Invoice & MIS Dashboards', 'GST & Input Tax Reconciliation', 'Data Security & Audit Trail'],
            seo: {
                pageTitle: 'Advanced Computerized Accounting Syllabus | Sankalp Computer Academy',
                metaDescription: 'Complete syllabus for Advanced Computerized Accounting: Excel MIS financial dashboards, Tally cost centres, multi-branch stock analysis, and GST reconciliation.',
                keywords: 'Advanced Computerized Accounting syllabus, Excel MIS accounting course, Tally cost centres reporting'
            }
        },
        {
            number: 11,
            id: 'financial-accounting-taxation',
            slug: 'financial-accounting-taxation',
            title: 'Financial Accounting & Taxation',
            shortTitle: 'Financial Accounting & Taxation',
            categoryId: 'accounting-financial',
            category: 'Accounting & Financial Management',
            duration: null,
            fee: null,
            mode: 'Offline Classroom & Practical Lab',
            trainingType: 'Conceptual Accounting & Statutory Compliance Lab',
            eligibility: '12th Pass / Commerce & Business Learners (Configurable)',
            certificateLabel: null,
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Focused training uniting core Financial Accounting (Trial Balance, Trading & P&L, Balance Sheet adjustments, Depreciation) with practical Indian taxation workflows including GST concepts, GSTR return preparation concepts, Income Tax heads, TDS deductions, and statutory record maintenance.',
            tools: ['Manual & Digital Financial Statements', 'Adjustment Entries & Depreciation', 'CGST / SGST / IGST Framework', 'GSTR-1 & GSTR-3B Data Prep', 'Income Tax Heads Basics', 'TDS Sections & Challan Records', 'Tally & Excel Tax Sheets'],
            seo: {
                pageTitle: 'Financial Accounting & Taxation Syllabus | Sankalp Computer Academy',
                metaDescription: 'Explore the Financial Accounting & Taxation curriculum covering Final Accounts, GST conceptual returns, TDS computation basics, and practical tax recordkeeping.',
                keywords: 'Financial Accounting and Taxation course, GST return preparation concepts, TDS Income Tax basics accounting'
            }
        },

        // =====================================================================
        // CATEGORY 03: CAD & Technical Designing (12)
        // =====================================================================
        {
            number: 12,
            id: 'autocad',
            slug: 'autocad',
            title: 'AutoCAD – Computer-Aided Design and Drafting',
            shortTitle: 'AutoCAD',
            categoryId: 'cad-technical',
            category: 'CAD & Technical Designing',
            duration: null,
            fee: null,
            mode: 'Offline Classroom & CAD Workstation Lab',
            trainingType: '2D Drafting & 3D Technical Modeling Lab',
            eligibility: '10th / 12th / ITI / Diploma / Engineering Students (Configurable)',
            certificateLabel: null,
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Practical drafting and design course teaching technical 2D engineering and architectural floor plans in AutoCAD: coordinate systems, draw/modify toolsets, layer standards, blocks, hatches, dimensioning, isometric views, basic 3D solid modeling, and scale plotting.',
            tools: ['AutoCAD Interface & Coordinate Systems', '2D Draw & Modify Commands', 'Layers, Properties & Linetypes', 'Blocks, Wblocks & Attributes', 'Text, Hatch & Dimension Styles', 'Architectural & Mechanical Plans', '3D Solids & Surfaces', 'Viewport Scaling & PDF Plotting'],
            seo: {
                pageTitle: 'AutoCAD Course Syllabus (2D & 3D Drafting) | Sankalp Computer Academy',
                metaDescription: 'Learn precision 2D drafting, architectural floor plans, layer management, isometric drawings, 3D modeling basics, and plotting in AutoCAD.',
                keywords: 'AutoCAD course syllabus, 2D 3D CAD drafting Hyderganj, floor plan engineering drawing AutoCAD'
            }
        },

        // =====================================================================
        // CATEGORY 04: Programming & Software Development (13-17)
        // =====================================================================
        {
            number: 13,
            id: 'programming-languages',
            slug: 'programming-languages',
            title: 'Programming Languages',
            shortTitle: 'Programming Languages',
            categoryId: 'programming-development',
            category: 'Programming & Software Development',
            duration: null,
            fee: null,
            mode: 'Offline Classroom & Coding Lab',
            trainingType: 'Multi-Language Logic & Paradigm Foundation',
            eligibility: '10th / 12th Pass or Coding Beginners (Configurable)',
            certificateLabel: null,
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'A foundational multi-language orientation track helping students master algorithmic logic, pseudocode, flowcharts, memory & compilation concepts, procedural vs OOP paradigms, and core syntax comparisons across C, C++, Python, JavaScript, and C#.',
            tools: ['Algorithms & Flowcharts', 'Compilers vs Interpreters', 'Variables, Loops & Control Logic', 'Functions & Modular Design', 'Procedural vs OOP Comparison', 'C, C++, Python & C# Overview', 'Debugging & Git Basics'],
            seo: {
                pageTitle: 'Programming Languages Foundation Syllabus | Sankalp Computer Academy',
                metaDescription: 'Build strong software development fundamentals across algorithms, flowcharts, procedural vs object-oriented programming, and core multi-language syntax.',
                keywords: 'Programming Languages course, coding fundamentals Hyderganj, algorithms flowcharts C Python Java'
            }
        },
        {
            number: 14,
            id: 'python-programming',
            slug: 'python-programming',
            title: 'Python Programming',
            shortTitle: 'Python Programming',
            categoryId: 'programming-development',
            category: 'Programming & Software Development',
            duration: '03 Months',
            fee: '3500₹',
            mode: 'Offline Classroom & Coding Lab',
            trainingType: 'Hands-on Coding & Problem Solving Lab',
            eligibility: '10th / 12th Pass / Beginners',
            certificateLabel: 'Academy Assessment Included',
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Structured training in Python programming from first algorithms and clean syntax through lists, tuples, dictionaries, functions, file I/O, exception handling, object-oriented Python, standard libraries, and introductory NumPy array handling.',
            tools: ['Python 3 & VS Code / IDLE', 'Control Flow & Loops', 'Strings, Lists, Tuples & Dicts', 'Functions & Recursion', 'File Handling (TXT/CSV/JSON)', 'OOP in Python', 'Error Handling & Modules', 'NumPy Basics'],
            seo: {
                pageTitle: 'Python Programming Course Syllabus | Sankalp Computer Academy',
                metaDescription: 'Complete Python Programming syllabus at Sankalp Computer Academy: syntax, data structures, functions, OOP, file handling, NumPy basics, and real coding projects.',
                keywords: 'Python Programming syllabus, learn Python Ayodhya, Python coding course beginners'
            }
        },
        {
            number: 15,
            id: 'c-programming',
            slug: 'c-programming',
            title: 'C Programming',
            shortTitle: 'C Programming',
            categoryId: 'programming-development',
            category: 'Programming & Software Development',
            duration: null,
            fee: null,
            mode: 'Offline Classroom & Coding Lab',
            trainingType: 'Systems Logic & Memory Foundations Lab',
            eligibility: '10th / 12th / BCA / Polytechnic Students (Configurable)',
            certificateLabel: null,
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Master low-level procedural programming with C: data types, operators, branching, loops, 1D/2D arrays, string handling, user functions, recursion, pointers, dynamic memory allocation (malloc/calloc/free), structures, unions, and binary/text file handling.',
            tools: ['GCC / Code::Blocks / VS Code', 'Variables, Types & Bitwise Operators', 'Decision & Loop Constructs', 'Arrays & String Functions', 'Functions & Call by Reference', 'Pointers & Memory Addresses', 'malloc / calloc / Dynamic Memory', 'Structs, Unions & File I/O'],
            seo: {
                pageTitle: 'C Programming Language Syllabus | Sankalp Computer Academy',
                metaDescription: 'Detailed C Programming curriculum covering syntax, arrays, strings, recursion, pointers, dynamic memory allocation, structures, unions, and file management.',
                keywords: 'C Programming syllabus, learn C language Ayodhya, pointers structures file handling C'
            }
        },
        {
            number: 16,
            id: 'cpp-programming',
            slug: 'cpp-programming',
            title: 'C++ Programming',
            shortTitle: 'C++ Programming',
            categoryId: 'programming-development',
            category: 'Programming & Software Development',
            duration: null,
            fee: null,
            mode: 'Offline Classroom & Coding Lab',
            trainingType: 'Object-Oriented Programming & STL Lab',
            eligibility: '12th / BCA / B.Tech or Basic C Awareness (Configurable)',
            certificateLabel: null,
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Learn modern object-oriented software development in C++: references, function overloading, classes, constructors/destructors, inheritance hierarchies, runtime polymorphism & virtual functions, templates, exception safety, STL containers, and file streams.',
            tools: ['Modern C++ (G++)', 'Classes, Objects & Encapsulation', 'Constructors & Destructors', 'Inheritance & Polymorphism', 'Operator Overloading & Friend Functions', 'Templates & Generic Functions', 'STL Vectors, Maps & Iterators', 'fstream File Operations'],
            seo: {
                pageTitle: 'C++ Programming Course Syllabus (OOP & STL) | Sankalp Computer Academy',
                metaDescription: 'Explore C++ Programming modules covering Object-Oriented Programming, classes, inheritance, polymorphism, templates, STL containers, and console projects.',
                keywords: 'C++ Programming syllabus, OOP C++ course, STL templates inheritance C++ training'
            }
        },
        {
            number: 17,
            id: 'csharp-programming',
            slug: 'csharp-programming',
            title: 'C# (C-Sharp) Programming',
            shortTitle: 'C# Programming',
            categoryId: 'programming-development',
            category: 'Programming & Software Development',
            duration: null,
            fee: null,
            mode: 'Offline Classroom & Coding Lab',
            trainingType: 'Modern OOP & .NET Application Lab',
            eligibility: '12th / Coding Learners (Configurable)',
            certificateLabel: null,
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Comprehensive introduction to C# and the .NET ecosystem covering strong typing, OOP classes & interfaces, properties, generic collections, delegates, events, lambda expressions, LINQ queries, exception handling, and structured console/desktop app foundations.',
            tools: ['C# & .NET SDK', 'Visual Studio / VS Code', 'Properties, Interfaces & Inheritance', 'Generics (List, Dictionary)', 'Delegates, Events & Lambdas', 'LINQ Data Querying', 'Try-Catch & File I/O', 'Desktop/WinForms App Basics'],
            seo: {
                pageTitle: 'C# (C-Sharp) Programming Syllabus | Sankalp Computer Academy',
                metaDescription: 'Learn C# and .NET programming fundamentals, interfaces, generics, LINQ queries, delegates, exception handling, and structured application labs.',
                keywords: 'C# programming syllabus, C-Sharp .NET course, LINQ OOP C# training Ayodhya'
            }
        },

        // =====================================================================
        // CATEGORY 05: Web Designing & Front-End Development (18)
        // =====================================================================
        {
            number: 18,
            id: 'web-designing-frontend-development',
            slug: 'web-designing-frontend-development',
            title: 'Web Designing & Front-End Development',
            shortTitle: 'Web Designing & Front-End',
            categoryId: 'web-designing',
            category: 'Web Designing & Front-End Development',
            duration: null,
            fee: null,
            mode: 'Offline Classroom & Web Lab',
            trainingType: 'Responsive UI & Interactive Web Coding Lab',
            eligibility: '10th / 12th Pass (Configurable)',
            certificateLabel: null,
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'End-to-end front-end web engineering teaching semantic HTML5 markup, modern CSS3 layout systems (Flexbox, Grid, animations), CSS Frameworks (W3CSS, Bootstrap, Tailwind CSS), JavaScript DOM programming & popular JS libraries, and Adobe Photoshop UI/banner slicing for the web.',
            tools: ['HTML5 Semantic Web', 'CSS3 Flexbox & Grid', 'W3.CSS', 'Bootstrap', 'Tailwind CSS', 'JavaScript ES6 & DOM', 'JavaScript Libraries (jQuery/Icon/Slider)', 'Adobe Photoshop for Web UI'],
            seo: {
                pageTitle: 'Web Designing & Front-End Development Syllabus | Sankalp Computer Academy',
                metaDescription: 'Complete front-end syllabus: HTML5, CSS3, W3CSS, Bootstrap, Tailwind CSS, JavaScript & JS libraries, Adobe Photoshop web assets, and responsive website projects.',
                keywords: 'Web Designing syllabus, HTML5 CSS3 Bootstrap Tailwind CSS, JavaScript front-end course Hyderganj'
            }
        },

        // =====================================================================
        // CATEGORY 06: Digital Marketing & Online Promotion (19)
        // =====================================================================
        {
            number: 19,
            id: 'digital-marketing',
            slug: 'digital-marketing',
            title: 'Digital Marketing',
            shortTitle: 'Digital Marketing',
            categoryId: 'digital-marketing',
            category: 'Digital Marketing & Online Promotion',
            duration: null,
            fee: null,
            mode: 'Offline Classroom & Campaign Lab',
            trainingType: 'Applied Digital Strategy & Analytics Lab',
            eligibility: '12th Pass / Entrepreneurs / Graduates (Configurable)',
            certificateLabel: null,
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Complete practical training across Search Engine Optimization (SEO), Social Media Marketing (SMM), Search Engine Marketing (SEM), Google Ads & Online Advertising, Content Marketing, Email Marketing automation, and Web Analytics performance tracking.',
            tools: ['SEO On-Page & Off-Page', 'Keyword Research', 'SMM (Instagram/Facebook/YouTube/LinkedIn)', 'Search Engine Marketing (SEM)', 'Google Ads Campaign Setup', 'Content Marketing Strategy', 'Email Campaigns & Lists', 'Google Analytics & Search Console Concepts'],
            seo: {
                pageTitle: 'Digital Marketing Course Syllabus (SEO, SMM, Ads) | Sankalp Computer Academy',
                metaDescription: 'Master Digital Marketing: Search Engine Optimization (SEO), Social Media Marketing (SMM), Google Ads (SEM), Content & Email Marketing, and Web Analytics.',
                keywords: 'Digital Marketing syllabus, SEO SMM SEM Google Ads course, web analytics content marketing Ayodhya'
            }
        },

        // =====================================================================
        // CATEGORY 07: Graphic Designing & Creative Media (20)
        // =====================================================================
        {
            number: 20,
            id: 'graphic-designing',
            slug: 'graphic-designing',
            title: 'Graphic Designing',
            shortTitle: 'Graphic Designing',
            categoryId: 'graphic-designing',
            category: 'Graphic Designing & Creative Media',
            duration: '06 Months',
            fee: '8500₹',
            mode: 'Offline Classroom & Design Studio Lab',
            trainingType: 'Industry Creative Software & Branding Lab',
            eligibility: '10th / 12th Pass / Creative Learners',
            certificateLabel: 'Academy Assessment Included',
            isPopular: true,
            image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Hands-on creative media training uniting design principles with Adobe Photoshop, Adobe Illustrator, Adobe InDesign, CorelDRAW, AI-powered graphic design tools, Logo Design & Brand Identity creation, and creative commercial advertising communication.',
            tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Adobe InDesign', 'CorelDRAW', 'AI-Powered Graphic Tools', 'Logo & Brand Identity', 'Typography & Color Theory', 'Ad Campaign & Packaging Design'],
            seo: {
                pageTitle: 'Graphic Designing Course Syllabus (Photoshop, Illustrator, CorelDRAW) | Sankalp Academy',
                metaDescription: 'Explore Graphic Designing modules: Adobe Photoshop, Illustrator, InDesign, CorelDRAW, AI design workflows, logo branding, and advertising communication.',
                keywords: 'Graphic Designing syllabus, Photoshop Illustrator CorelDRAW InDesign course, logo design training Ayodhya'
            }
        },

        // =====================================================================
        // CATEGORY 08: Desktop Publishing (DTP) (21)
        // =====================================================================
        {
            number: 21,
            id: 'desktop-publishing-dtp',
            slug: 'desktop-publishing-dtp',
            title: 'Desktop Publishing & Page Layout Design',
            shortTitle: 'Desktop Publishing (DTP)',
            categoryId: 'desktop-publishing',
            category: 'Desktop Publishing (DTP)',
            duration: null,
            fee: null,
            mode: 'Offline Classroom & Print Lab',
            trainingType: 'Commercial Page Layout & Pre-Press Lab',
            eligibility: '10th Pass / Print & Publishing Learners (Configurable)',
            certificateLabel: null,
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Dedicated print production training across CorelDRAW, Adobe PageMaker, Adobe InDesign, multi-column Book, Magazine & Newspaper layout design, bilingual fonts, bleed/trim pre-press setup, and commercial print media preparation.',
            tools: ['CorelDRAW Vector & Print', 'Adobe PageMaker Layouts', 'Adobe InDesign Master Pages', 'Book & Typesetting Grids', 'Magazine & Newspaper Design', 'CMYK Color, Bleed & Pre-Press', 'Flex, Poster, Card & Brochure Print'],
            seo: {
                pageTitle: 'Desktop Publishing (DTP) Syllabus (CorelDRAW, PageMaker, InDesign) | Sankalp Academy',
                metaDescription: 'Learn commercial print media and page layout design using CorelDRAW, Adobe PageMaker, and Adobe InDesign for books, magazines, newspapers, and offset printing.',
                keywords: 'Desktop Publishing DTP syllabus, CorelDRAW PageMaker InDesign course, newspaper magazine print media'
            }
        },

        // =====================================================================
        // CATEGORY 09: Video Editing & Post-Production (22)
        // =====================================================================
        {
            number: 22,
            id: 'video-editing-post-production',
            slug: 'video-editing-post-production',
            title: 'Video Editing & Post-Production',
            shortTitle: 'Video Editing & Post-Production',
            categoryId: 'video-editing',
            category: 'Video Editing & Post-Production',
            duration: null,
            fee: null,
            mode: 'Offline Classroom & Post-Production Lab',
            trainingType: 'Multi-Software Editing, VFX & Grading Lab',
            eligibility: '10th / 12th / Content Creators (Configurable)',
            certificateLabel: null,
            isPopular: true,
            image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Complete post-production workflow covering non-linear editing in Adobe Premiere Pro and DaVinci Resolve, motion effects and compositing in Adobe After Effects and DaVinci Resolve Fusion, video transitions, special effects, and cinematic colour correction & colour grading.',
            tools: ['Adobe Premiere Pro', 'DaVinci Resolve Edit Page', 'Adobe After Effects', 'DaVinci Resolve Fusion', 'Transitions & Keyframing', 'Visual Effects & Chroma Key', 'Lumetri & Resolve Colour Grading', 'Broadcast & Social Exports'],
            seo: {
                pageTitle: 'Video Editing & Post-Production Syllabus (Premiere Pro, Resolve, After Effects)',
                metaDescription: 'Full syllabus for Video Editing & Post-Production: Adobe Premiere Pro, DaVinci Resolve, After Effects, Resolve Fusion, VFX transitions, and cinematic colour grading.',
                keywords: 'Video Editing syllabus, Premiere Pro DaVinci Resolve After Effects Fusion course, colour grading post-production'
            }
        },

        // =====================================================================
        // CATEGORY 10: Audio Editing & Sound Design (23)
        // =====================================================================
        {
            number: 23,
            id: 'audio-editing-sound-design',
            slug: 'audio-editing-sound-design',
            title: 'Audio Editing & Sound Design',
            shortTitle: 'Audio & Sound Design',
            categoryId: 'audio-editing',
            category: 'Audio Editing & Sound Design',
            duration: null,
            fee: null,
            mode: 'Offline Classroom & Audio Lab',
            trainingType: 'Recording, Restoration & Multitrack Mixing Lab',
            eligibility: '10th Pass / Podcasters, Video & Media Creators (Configurable)',
            certificateLabel: null,
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1524253482453-3fed8d2fe12b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Practical audio production course focusing on studio/voiceover recording, waveform editing in Adobe Audition and Audacity, multitrack music & dialogue mixing, adaptive noise reduction, EQ, compression, and final loudness normalization.',
            tools: ['Adobe Audition', 'Audacity', 'Mic Setup & Vocal Recording', 'Waveform & Spectral Editing', 'Multitrack Mixing & Ducking', 'Adaptive Noise Reduction & De-Essing', 'EQ, Reverb & Compression', 'Podcast & Video Audio Mastering'],
            seo: {
                pageTitle: 'Audio Editing & Sound Design Syllabus (Audition & Audacity) | Sankalp Academy',
                metaDescription: 'Learn audio recording, multitrack mixing, noise reduction, vocal clarity enhancement, and podcast sound mastering using Adobe Audition and Audacity.',
                keywords: 'Audio Editing Sound Design syllabus, Adobe Audition Audacity course, voiceover noise reduction mixing'
            }
        },

        // =====================================================================
        // CATEGORY 11: 2D Animation & Motion Graphics (24)
        // =====================================================================
        {
            number: 24,
            id: '2d-animation-motion-graphics',
            slug: '2d-animation-motion-graphics',
            title: '2D Animation & Motion Graphics',
            shortTitle: '2D Animation & Motion',
            categoryId: '2d-animation',
            category: '2D Animation & Motion Graphics',
            duration: null,
            fee: null,
            mode: 'Offline Classroom & Animation Lab',
            trainingType: 'Character Animation & Motion Design Lab',
            eligibility: '10th / 12th Pass / Visual Storytellers (Configurable)',
            certificateLabel: null,
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Master classical animation principles alongside modern vector and cut-out animation pipelines using Adobe Animate and Toon Boom Harmony: character turnarounds, lip-sync, bone rigging, 2D explainer motion graphics, animated brand logos, and kinetic typography.',
            tools: ['Adobe Animate', 'Toon Boom Harmony', '12 Principles of Animation', 'Character Rigging & Lip Sync', 'Frame-by-Frame & Tweening', '2D Explainer Motion Graphics', 'Animated Logo Stings', 'Kinetic Typography & Exports'],
            seo: {
                pageTitle: '2D Animation & Motion Graphics Syllabus (Animate & Toon Boom) | Sankalp Academy',
                metaDescription: 'Complete 2D Animation syllabus featuring Adobe Animate, Toon Boom Harmony, 2D character animation pipelines, explainer motion graphics, animated logos, and kinetic type.',
                keywords: '2D Animation Motion Graphics syllabus, Adobe Animate Toon Boom Harmony course, 2D character animation Ayodhya'
            }
        },

        // =====================================================================
        // CATEGORY 12: 3D Animation, Modelling & Visualization (25)
        // =====================================================================
        {
            number: 25,
            id: '3d-animation-visualization',
            slug: '3d-animation-visualization',
            title: '3D Animation & Visualization',
            shortTitle: '3D Animation & Visualization',
            categoryId: '3d-animation',
            category: '3D Animation, Modelling & Visualization',
            duration: null,
            fee: null,
            mode: 'Offline Classroom & 3D Studio Lab',
            trainingType: '3D Modeling, Rendering & ArchViz Pipeline Lab',
            eligibility: '12th Pass / Creative & Architectural Learners (Configurable)',
            certificateLabel: null,
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'In-depth 3D pipeline covering modeling, UV unwrapping & PBR texturing, studio lighting & photoreal rendering, keyframed character animation, and architectural/product visualization across Blender, Autodesk Maya, Maxon Cinema 4D, and Sweet Home 3D.',
            tools: ['Blender (3D Modeling & Cycles/Eevee)', 'Autodesk Maya', 'Maxon Cinema 4D', 'Sweet Home 3D Interior Plans', 'Hard-Surface & Organic Modeling', 'UV Unwrapping & PBR Materials', '3D Lighting & Camera Rendering', 'Character Rigging & ArchViz Walkthroughs'],
            seo: {
                pageTitle: '3D Animation & Visualization Syllabus (Blender, Maya, Cinema 4D, Sweet Home 3D)',
                metaDescription: 'Detailed 3D Animation & Visualization curriculum: Blender, Autodesk Maya, Maxon Cinema 4D, Sweet Home 3D, 3D modeling, texturing, lighting, character animation, and ArchViz.',
                keywords: '3D Animation Visualization syllabus, Blender Maya Cinema 4D Sweet Home 3D course, architectural 3D rendering'
            }
        },

        // =====================================================================
        // CATEGORY 13: Artificial Intelligence & AI-Powered Digital Tools (26-30)
        // =====================================================================
        {
            number: 26,
            id: 'ai-fundamentals',
            slug: 'ai-fundamentals',
            title: 'Artificial Intelligence (AI) Fundamentals',
            shortTitle: 'AI Fundamentals',
            categoryId: 'ai-digital-tools',
            category: 'Artificial Intelligence & AI-Powered Digital Tools',
            duration: null,
            fee: null,
            mode: 'Offline Classroom & AI Lab',
            trainingType: 'Foundational AI Literacy & Practical Workflow Lab',
            eligibility: '10th / 12th / Students & Professionals (Configurable)',
            certificateLabel: null,
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Clear foundational understanding of Artificial Intelligence, Machine Learning vs Deep Learning concepts, Generative AI & Large Language Models, structured prompt engineering, everyday workplace AI productivity, data privacy, and responsible AI practices.',
            tools: ['AI & Machine Learning Concepts', 'Generative AI & LLMs', 'Structured Prompt Engineering', 'Document & Spreadsheet AI Assistance', 'Research & Presentation Automation', 'Fact-Checking & Verification', 'AI Privacy, Bias & Ethics'],
            seo: {
                pageTitle: 'Artificial Intelligence (AI) Fundamentals Syllabus | Sankalp Computer Academy',
                metaDescription: 'Learn AI Fundamentals, machine learning concepts, large language models, structured prompt engineering, ethical AI safety, and productivity automation.',
                keywords: 'Artificial Intelligence Fundamentals course, AI literacy prompt engineering syllabus Ayodhya'
            }
        },
        {
            number: 27,
            id: 'ai-powered-graphic-design',
            slug: 'ai-powered-graphic-design',
            title: 'AI-Powered Graphic Design',
            shortTitle: 'AI-Powered Graphic Design',
            categoryId: 'ai-digital-tools',
            category: 'Artificial Intelligence & AI-Powered Digital Tools',
            duration: null,
            fee: null,
            mode: 'Offline Classroom & Creative AI Lab',
            trainingType: 'Generative Art & Commercial Design Integration Lab',
            eligibility: 'Basic Computer or Design Interest (Configurable)',
            certificateLabel: null,
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Bridges creative design judgment with modern AI image tools: visual prompt crafting, brand moodboards, generative fill & background replacement in Photoshop/Canva/Adobe Firefly workflows, vector upscaling, poster ideation, and ethical print-ready cleanup.',
            tools: ['Visual Style Prompting', 'Generative Fill & Outpainting', 'Background Removal & Retouching', 'AI Moodboards & Mockups', 'Typography & Layout Pairing', 'Vector Cleanup & High-Res Export', 'Photoshop / Canva / Vector Workflow'],
            seo: {
                pageTitle: 'AI-Powered Graphic Design Course Syllabus | Sankalp Computer Academy',
                metaDescription: 'Explore AI-Powered Graphic Design: visual prompting, generative fill, mockup generation, brand asset adaptation, and professional finishing for print & social media.',
                keywords: 'AI-Powered Graphic Design syllabus, generative fill visual prompting poster design course'
            }
        },
        {
            number: 28,
            id: 'ai-tools-video-image-creation',
            slug: 'ai-tools-video-image-creation',
            title: 'AI Tools for Video & Image Creation',
            shortTitle: 'AI Video & Image Creation',
            categoryId: 'ai-digital-tools',
            category: 'Artificial Intelligence & AI-Powered Digital Tools',
            duration: null,
            fee: null,
            mode: 'Offline Classroom & Media AI Lab',
            trainingType: 'Generative Visuals, Video & Audio Sync Lab',
            eligibility: 'Basic Computer Knowledge / Creators (Configurable)',
            certificateLabel: null,
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Practical workflow course covering text-to-image storyboarding, consistent character framing, image-to-video motion synthesis, AI voiceover generation, auto-captioning, video upscaling, and combining AI clips inside standard non-linear video editors.',
            tools: ['Storyboarding & Scene Prompts', 'Text-to-Image Asset Generation', 'Image-to-Video Motion', 'AI Voiceovers & Cloning Ethics', 'Auto-Captions & Subtitles', 'Resolution Upscaling & Cleanups', 'Timeline Assembly & Short Reels'],
            seo: {
                pageTitle: 'AI Tools for Video & Image Creation Syllabus | Sankalp Computer Academy',
                metaDescription: 'Master AI Tools for Video & Image Creation: AI storyboards, text-to-image, image-to-video workflows, AI voiceovers, auto-subtitles, and reel production.',
                keywords: 'AI video image creation course, text to video AI voiceover auto captions syllabus'
            }
        },
        {
            number: 29,
            id: 'ai-assisted-content-creation',
            slug: 'ai-assisted-content-creation',
            title: 'AI-Assisted Content Creation',
            shortTitle: 'AI Content Creation',
            categoryId: 'ai-digital-tools',
            category: 'Artificial Intelligence & AI-Powered Digital Tools',
            duration: null,
            fee: null,
            mode: 'Offline Classroom & Digital Studio Lab',
            trainingType: 'Editorial Writing, Scripts & Presentation AI Lab',
            eligibility: '10th / 12th / Students, Educators & Writers (Configurable)',
            certificateLabel: null,
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1616469829581-73993eb86b02?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Practical training on accelerating clear, human-edited content creation with AI: blog outlines, regional/English copywriting adaptation, YouTube video scripts, newsletter drafting, presentation slide structuring, plagiarism checking, and editorial quality control.',
            tools: ['Audience Tone & Persona Prompts', 'Long-Form Article & Blog Structuring', 'Video & Reel Scriptwriting', 'Social Post Calendars', 'Slide Deck Storyboarding', 'Human Editing & Fact Verification', 'Originality & Anti-Hallucination Checks'],
            seo: {
                pageTitle: 'AI-Assisted Content Creation Syllabus | Sankalp Computer Academy',
                metaDescription: 'Learn AI-Assisted Content Creation for blogs, YouTube scripts, presentations, newsletters, editorial tone adaptation, and accurate human fact-checking.',
                keywords: 'AI-Assisted Content Creation course, AI copywriting scriptwriting blog workflows syllabus'
            }
        },
        {
            number: 30,
            id: 'ai-tools-digital-marketing',
            slug: 'ai-tools-digital-marketing',
            title: 'AI Tools for Digital Marketing',
            shortTitle: 'AI for Digital Marketing',
            categoryId: 'ai-digital-tools',
            category: 'Artificial Intelligence & AI-Powered Digital Tools',
            duration: null,
            fee: null,
            mode: 'Offline Classroom & Marketing AI Lab',
            trainingType: 'AI-Driven Campaigns, SEO & Conversion Lab',
            eligibility: 'Basic Computer & Marketing Interest (Configurable)',
            certificateLabel: null,
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Applied marketing workflows combining digital promotion fundamentals with modern AI tools: AI customer persona discovery, SEO keyword clustering, high-converting ad copy A/B variants, automated social calendars, email personalization, and analytics summary interpretation.',
            tools: ['AI Buyer Persona Mapping', 'SEO Keyword Clustering & Meta Tags', 'Ad Copy & Hook Variations', 'Landing Page UX Prompts', 'Social Scheduling & Captions', 'Email Sequence Personalization', 'Campaign Reporting Summaries'],
            seo: {
                pageTitle: 'AI Tools for Digital Marketing Syllabus | Sankalp Computer Academy',
                metaDescription: 'Integrate AI into Digital Marketing: AI keyword clustering, buyer personas, ad copy variants, social calendars, email personalization, and analytics reporting.',
                keywords: 'AI Tools for Digital Marketing course, AI SEO copywriting social marketing syllabus'
            }
        }
    ];

    function resolveCourseId(rawId) {
        if (!rawId) return '';
        const key = String(rawId).trim().toLowerCase();
        return COURSE_ID_ALIASES[key] || key;
    }

    function findCourseById(rawId) {
        const canonicalId = resolveCourseId(rawId);
        return coursesData.find(c => c.id === canonicalId) || null;
    }

    function getCategoryById(categoryId) {
        return COURSE_CATEGORIES.find(cat => cat.id === categoryId) || null;
    }

    function getFilterGroupById(groupId) {
        return COURSE_FILTER_GROUPS.find(g => g.id === groupId) || null;
    }

    function matchesFilterGroup(course, groupId) {
        if (!groupId || groupId === 'all') return true;
        const group = getFilterGroupById(groupId);
        if (!group || !Array.isArray(group.courseIds)) return course.categoryId === groupId;
        return group.courseIds.includes(course.id);
    }

    global.COURSE_CONFIG = COURSE_CONFIG;
    global.COURSE_CATEGORIES = COURSE_CATEGORIES;
    global.COURSE_FILTER_GROUPS = COURSE_FILTER_GROUPS;
    global.COURSE_ID_ALIASES = COURSE_ID_ALIASES;
    global.coursesData = coursesData;
    global.findCourseById = findCourseById;
    global.resolveCourseId = resolveCourseId;
    global.getCategoryById = getCategoryById;
    global.getFilterGroupById = getFilterGroupById;
    global.matchesFilterGroup = matchesFilterGroup;
})(window);
