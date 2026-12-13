/**
 * Sankalp Computer Academy — Official Course Catalog & Configuration Store
 * Website: https://www.sankalpacademy.online/
 *
 * Single source of truth for all 13 course categories and 23 official active courses.
 */
(function (global) {
    const COURSE_CONFIG = {
        academyName: 'Sankalp Computer Academy',
        websiteUrl: 'https://www.sankalpacademy.online/',
        whatsappNumber: '918808800266',
        primaryContact: '8808800266',
        additionalContact: '8808807636',
        location: 'Dhobina Chauraha, Fulauna Road, Hyderganj, Ayodhya, Uttar Pradesh, India.',
        timings: 'Monday – Saturday: 7:00 AM – 5:00 PM | Sunday: Closed',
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
            description: 'Practical computerized accounting, Tally Prime workflows, GST compliance concepts, and business financial reporting.'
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
            shortName: 'Web Designing & Front-End Development',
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
            shortName: 'Video Editing & Post-Production',
            description: 'Non-linear editing, visual effects, Fusion node compositing, and professional color grading across Premiere Pro, DaVinci Resolve, and After Effects.'
        },
        {
            code: '10',
            id: 'audio-editing',
            slug: 'audio-editing-sound-design',
            name: 'Audio Editing & Sound Design',
            shortName: 'Audio Editing & Sound Design',
            description: 'Clean studio vocal recording, multitrack mixing, noise restoration, and mastering using Adobe Audition and Audacity.'
        },
        {
            code: '11',
            id: '2d-animation',
            slug: '2d-animation-motion-graphics',
            name: '2D Animation & Motion Graphics',
            shortName: '2D Animation & Motion Graphics',
            description: 'Frame-by-frame character animation, rigged motion graphics, animated logos, and kinetic typography using Adobe Animate and Toon Boom Harmony.'
        },
        {
            code: '12',
            id: '3d-animation',
            slug: '3d-animation-modelling-visualization',
            name: '3D Animation, Modelling & Visualization',
            shortName: '3D Animation & Visualization',
            description: '3D modeling, UV texturing, lighting, rendering, character rigging, and architectural visualization with Blender, Maya, Cinema 4D, and Sweet Home 3D.'
        },
        {
            code: '13',
            id: 'ai-digital-tools',
            slug: 'artificial-intelligence-ai-tools',
            name: 'Artificial Intelligence & AI-Powered Digital Tools',
            shortName: 'Artificial Intelligence (AI)',
            description: 'Unified applied AI curriculum covering AI Fundamentals, AI-Powered Graphic Design, AI Video & Image Tools, AI Content Creation, and AI Digital Marketing.'
        }
    ];

    /**
     * Primary 7 filter pills for Courses Listing Page, mapped cleanly across the 23 active courses.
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
            courseIds: ['dfa', 'tally-prime', 'adca', 'adca-plus', 'dca', 'dca-plus']
        },
        {
            id: 'programming',
            label: 'Programming & Development',
            courseIds: ['programming-languages', 'python-programming', 'c-programming', 'cpp-programming', 'csharp-programming', 'web-designing-frontend-development', 'o-level']
        },
        {
            id: 'design',
            label: 'Design & Multimedia',
            courseIds: ['autocad', 'graphic-designing', 'desktop-publishing-dtp', 'video-editing-post-production', 'audio-editing-sound-design', '2d-animation-motion-graphics', '3d-animation-visualization']
        },
        {
            id: 'ai',
            label: 'AI & Modern Technology',
            courseIds: ['artificial-intelligence', 'digital-marketing', 'web-designing-frontend-development']
        },
        {
            id: 'certification',
            label: 'Certification Courses',
            courseIds: ['adca', 'adca-plus', 'dca', 'dca-plus', 'o-level', 'ccc', 'dfa']
        }
    ];

    /**
     * Legacy / removed course slugs tracked for explicit discontinued notices on course-details.html.
     */
    const DELETED_COURSE_IDS = {
        'adfa': 'ADFA – Advanced Diploma in Financial Accounting',
        'advanced-computerized-accounting': 'Advanced Computerized Accounting',
        'financial-accounting-taxation': 'Financial Accounting & Taxation',
        'advance-excel': 'Advanced Computerized Accounting'
    };

    /**
     * Backward-compatible aliases mapping legacy slugs (including the 5 merged AI tracks)
     * seamlessly to canonical 23-course slugs.
     */
    const COURSE_ID_ALIASES = {
        'python': 'python-programming',
        'web-development': 'web-designing-frontend-development',
        'wordpress': 'web-designing-frontend-development',
        'dtp': 'desktop-publishing-dtp',
        'video-editing-basic': 'video-editing-post-production',
        'video-editing-advance': 'video-editing-post-production',
        'animation-motion-graphics': '2d-animation-motion-graphics',
        'ai': 'artificial-intelligence',
        'ai-generative': 'artificial-intelligence',
        'ai-fundamentals': 'artificial-intelligence',
        'ai-powered-graphic-design': 'artificial-intelligence',
        'ai-tools-video-image-creation': 'artificial-intelligence',
        'ai-assisted-content-creation': 'artificial-intelligence',
        'ai-tools-digital-marketing': 'artificial-intelligence'
    };

    const coursesData = [
        // =====================================================================
        // 1-7: Computer Applications & Certification Courses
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
            fee: '6000₹',
            mode: 'Offline Classroom & Practical Lab',
            trainingType: 'Instructor-Led & Practical Lab Practice',
            eligibility: '10th / 12th Pass',
            certificateLabel: 'Academy Assessment Included',
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'A comprehensive 12-month computer program covering computer fundamentals, Windows OS, full Microsoft Office automation, bilingual typing, Tally Prime accounting, DTP basics, HTML/CSS web fundamentals, and everyday internet operations.',
            tools: ['Windows OS', 'MS Word', 'MS Excel', 'MS PowerPoint', 'MS Access', 'Tally Prime', 'Photoshop', 'CorelDRAW', 'HTML & CSS', 'Hindi & English Typing'],
            seo: {
                pageTitle: 'ADCA Course Syllabus & Fee (₹6,000) | Sankalp Computer Academy',
                metaDescription: 'Explore the complete 12-month ADCA (Advanced Diploma in Computer Applications) curriculum at Sankalp Computer Academy (Fee ₹6,000): MS Office, Tally Prime, DTP basics, HTML/CSS, and lab projects.',
                keywords: 'ADCA course syllabus, ADCA fee Hyderganj Ayodhya, Advanced Diploma in Computer Applications, MS Office Tally ADCA'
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
            duration: '12 Months',
            fee: '8500₹',
            mode: 'Offline Classroom & Practical Lab',
            trainingType: 'Extended Multi-Domain Practical Program',
            eligibility: '10th / 12th Pass',
            certificateLabel: 'Academy Assessment Included',
            isPopular: true,
            image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Our flagship 12-month multi-domain diploma built for deeper proficiency across Office automation, advanced Tally Prime GST accounting, complete print graphics (Photoshop, CorelDRAW, InDesign), front-end web development with JavaScript frameworks, Python coding foundations, cyber security, and AI literacy.',
            tools: ['MS Office Suite', 'Hindi Typing', 'Tally Prime GST', 'Photoshop', 'CorelDRAW', 'Adobe InDesign', 'HTML5 & CSS3', 'JavaScript & Angular Concepts', 'Python Basics', 'Cyber Security & AI Basics'],
            seo: {
                pageTitle: 'ADCA Plus Course Syllabus & Fee (₹8,500) | Sankalp Computer Academy',
                metaDescription: 'Full 12-month ADCA Plus syllabus at Sankalp Computer Academy (Fee ₹8,500): Office Automation, Tally Prime GST, Graphic Publishing, Web Development, Python, and AI fundamentals.',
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
            duration: '6 Months',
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
                pageTitle: 'DCA Course Syllabus & Fee (₹3,500) | Sankalp Computer Academy',
                metaDescription: 'Learn computer fundamentals, Windows OS, MS Word, Excel, PowerPoint, Access, and internet applications in the 6-month DCA course (Fee ₹3,500) at Sankalp Computer Academy.',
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
            duration: '6 Months',
            fee: '4500₹',
            mode: 'Offline Classroom & Practical Lab',
            trainingType: 'Enhanced Office & Everyday Digital Tools',
            eligibility: '10th Pass',
            certificateLabel: null,
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'An upgraded 6-month diploma track extending core DCA skills with faster English & Hindi typing workflows, advanced spreadsheet formulas and office reporting, basic image editing & print layout essentials, e-Governance portals, and Tally accounting orientation.',
            tools: ['Windows 10/11', 'MS Word & Mail Merge', 'Excel Formulas & Charts', 'PowerPoint Design', 'English & Hindi Typing', 'Tally Orientation', 'Photoshop Basics', 'Digital e-Governance Services'],
            seo: {
                pageTitle: 'DCA Plus Course Syllabus & Fee (₹4,500) | Sankalp Computer Academy',
                metaDescription: 'Explore the 6-month DCA Plus curriculum (Fee ₹4,500) combining DCA fundamentals with bilingual typing, Excel reporting, Tally orientation, basic graphics, and digital governance tools.',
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
            duration: '12 Months',
            fee: '17500₹',
            mode: 'Offline Classroom & Coding Lab',
            trainingType: 'NIELIT R5 Curriculum Preparation',
            eligibility: '12th Pass (as per NIELIT norms)',
            certificateLabel: 'NIELIT R5 Curriculum Alignment (Verify Registration)',
            isPopular: true,
            image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Comprehensive 12-month preparation aligned with the official NIELIT O Level Revision 5 (R5.1) syllabus covering M1-R5 IT Tools & Network Basics, M2-R5 Web Designing & Publishing, M3-R5 Python Programming, M4-R5 Internet of Things (IoT), PR1-R5 Practical, and PJ1-R5 Project guidance.',
            tools: ['LibreOffice Writer/Calc/Impress (M1-R5)', 'HTML5, CSS3, W3.CSS & JavaScript (M2-R5)', 'Python & NumPy (M3-R5)', 'Arduino / IoT Sensors Concepts (M4-R5)', 'PR1-R5 Practical Lab', 'PJ1-R5 Project'],
            seo: {
                pageTitle: 'NIELIT O Level Syllabus & Fee (₹17,500) | Sankalp Computer Academy',
                metaDescription: 'Detailed 12-month O Level course modules (Fee ₹17,500) aligned to the official NIELIT R5 curriculum: M1-R5 IT Tools, M2-R5 Web Design, M3-R5 Python, M4-R5 IoT, practicals, and project.',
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
            duration: '3 Months',
            fee: '3500₹',
            mode: 'Offline Classroom & Practical Lab',
            trainingType: 'NIELIT CCC Curriculum Preparation',
            eligibility: 'Open to All Learners',
            certificateLabel: 'NIELIT CCC Curriculum Alignment (Verify Exam Details)',
            isPopular: true,
            image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Structured 3-month practical and theory preparation aligned with the 9-chapter official NIELIT Course on Computer Concepts (CCC) curriculum: computer literacy, GUI operating systems, LibreOffice Writer/Calc/Impress, Internet & Email, Digital Financial Tools, e-Governance, Cyber Security, and FutureSkills.',
            tools: ['Computer Basics', 'GUI Operating System', 'LibreOffice Writer', 'LibreOffice Calc', 'LibreOffice Impress', 'Internet & WWW', 'Email & e-Governance', 'UPI / AEPS Digital Banking', 'Cyber Security & FutureSkills'],
            seo: {
                pageTitle: 'CCC Course Syllabus & Fee (₹3,500) | Sankalp Computer Academy',
                metaDescription: 'Complete 3-month, 9-unit CCC syllabus (Fee ₹3,500) matching NIELIT Course on Computer Concepts: LibreOffice Writer, Calc, Impress, Internet, Digital Banking, e-Governance, and FutureSkills.',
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
            duration: '6 Months',
            fee: '5500₹',
            mode: 'Offline Classroom & Accounting Lab',
            trainingType: 'Office & Essential Accounting Practice',
            eligibility: '10th / 12th Pass',
            certificateLabel: 'Academy Assessment Included',
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'A focused 6-month accounting diploma teaching core computer operations, MS Office tools (Word, Excel, PowerPoint), manual-to-digital accounting rules, ledger creation, voucher entries, inventory tracking, GST billing basics, and Day Book reports in Tally Prime.',
            tools: ['Windows OS', 'MS Word', 'MS Excel', 'MS PowerPoint', 'Tally Prime Ledgers & Vouchers', 'Basic GST Invoicing', 'Inventory & Trial Balance'],
            seo: {
                pageTitle: 'DFA Course Syllabus & Fee (₹5,500) | Sankalp Computer Academy',
                metaDescription: 'Explore the 6-month DFA (Diploma in Financial Accounting) syllabus (Fee ₹5,500) at Sankalp Computer Academy covering MS Office, core accounting principles, and Tally Prime billing & vouchers.',
                keywords: 'DFA syllabus, Diploma in Financial Accounting, Tally Prime diploma course Ayodhya, GST billing basics'
            }
        },

        // =====================================================================
        // 8: Accounting & Financial Management
        // =====================================================================
        {
            number: 8,
            id: 'tally-prime',
            slug: 'tally-prime',
            title: 'Tally Prime – Computerized Accounting & GST',
            shortTitle: 'Tally Prime',
            categoryId: 'accounting-financial',
            category: 'Accounting & Financial Management',
            duration: '3 Months',
            fee: '3500₹',
            mode: 'Offline Classroom & Practical Lab',
            trainingType: 'Specialized Accounting Software Lab',
            eligibility: '10th / 12th Pass or Commerce Learners',
            certificateLabel: 'Academy Assessment Included',
            isPopular: true,
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Intensive 3-month hands-on mastery of Tally Prime covering company creation, Golden Rules of Accounting, double-entry vouchers, batch & godown inventory, E-Way Bill / GST billing, TDS, TCS, Payroll, and bank reconciliation statements.',
            tools: ['Tally Prime', 'Ledgers & Chart of Accounts', 'Inventory & Stock Valuation', 'GST Invoicing & GSTR Reports', 'TDS & TCS', 'Payroll & Attendance', 'Bank Reconciliation'],
            seo: {
                pageTitle: 'Tally Prime & GST Course Syllabus & Fee (₹3,500) | Sankalp Computer Academy',
                metaDescription: 'Master Tally Prime with GST, inventory management, TDS, TCS, payroll, and banking reports in this 3-month computerized accounting course (Fee ₹3,500).',
                keywords: 'Tally Prime course syllabus, GST accounting training Ayodhya, Tally Prime vouchers inventory payroll'
            }
        },

        // =====================================================================
        // 9: CAD & Technical Designing
        // =====================================================================
        {
            number: 9,
            id: 'autocad',
            slug: 'autocad',
            title: 'AutoCAD – Computer-Aided Design and Drafting',
            shortTitle: 'AutoCAD',
            categoryId: 'cad-technical',
            category: 'CAD & Technical Designing',
            duration: '3 Months',
            fee: '15000₹',
            mode: 'Offline Classroom & CAD Workstation Lab',
            trainingType: '2D Drafting & 3D Technical Modeling Lab',
            eligibility: '10th / 12th / ITI / Diploma / Engineering Students',
            certificateLabel: null,
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Practical 3-month drafting and design course teaching technical 2D engineering and architectural floor plans in AutoCAD: coordinate systems, draw/modify toolsets, layer standards, blocks, hatches, dimensioning, isometric views, basic 3D solid modeling, and scale plotting.',
            tools: ['AutoCAD Interface & Coordinate Systems', '2D Draw & Modify Commands', 'Layers, Properties & Linetypes', 'Blocks, Wblocks & Attributes', 'Text, Hatch & Dimension Styles', 'Architectural & Mechanical Plans', '3D Solids & Surfaces', 'Viewport Scaling & PDF Plotting'],
            seo: {
                pageTitle: 'AutoCAD Course Syllabus & Fee (₹15,000) | Sankalp Computer Academy',
                metaDescription: 'Learn precision 2D drafting, architectural floor plans, layer management, isometric drawings, 3D modeling basics, and plotting in AutoCAD (3 Months, Fee ₹15,000).',
                keywords: 'AutoCAD course syllabus, 2D 3D CAD drafting Hyderganj, floor plan engineering drawing AutoCAD'
            }
        },

        // =====================================================================
        // 10-14: Programming & Software Development
        // =====================================================================
        {
            number: 10,
            id: 'programming-languages',
            slug: 'programming-languages',
            title: 'Programming Languages',
            shortTitle: 'Programming Languages',
            categoryId: 'programming-development',
            category: 'Programming & Software Development',
            duration: '6 Months',
            fee: '9500₹',
            mode: 'Offline Classroom & Coding Lab',
            trainingType: 'Multi-Language Logic & Paradigm Foundation',
            eligibility: '10th / 12th Pass or Coding Beginners',
            certificateLabel: null,
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'A foundational 6-month multi-language track helping students master algorithmic logic, pseudocode, flowcharts, memory & compilation concepts, procedural vs OOP paradigms, and core syntax across C, C++, Python, JavaScript, and C#.',
            tools: ['Algorithms & Flowcharts', 'Compilers vs Interpreters', 'Variables, Loops & Control Logic', 'Functions & Modular Design', 'Procedural vs OOP Comparison', 'C, C++, Python & C# Overview', 'Debugging & Git Basics'],
            seo: {
                pageTitle: 'Programming Languages Syllabus & Fee (₹9,500) | Sankalp Computer Academy',
                metaDescription: 'Build strong software development fundamentals across algorithms, flowcharts, procedural vs object-oriented programming, and core multi-language syntax (6 Months, Fee ₹9,500).',
                keywords: 'Programming Languages course, coding fundamentals Hyderganj, algorithms flowcharts C Python C++ C#'
            }
        },
        {
            number: 11,
            id: 'python-programming',
            slug: 'python-programming',
            title: 'Python Programming',
            shortTitle: 'Python Programming',
            categoryId: 'programming-development',
            category: 'Programming & Software Development',
            duration: '3 Months',
            fee: '3500₹',
            mode: 'Offline Classroom & Coding Lab',
            trainingType: 'Hands-on Coding & Problem Solving Lab',
            eligibility: '10th / 12th Pass / Beginners',
            certificateLabel: 'Academy Assessment Included',
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Structured 3-month training in Python programming from first algorithms and clean syntax through lists, tuples, dictionaries, functions, file I/O, exception handling, object-oriented Python, standard libraries, and introductory NumPy array handling.',
            tools: ['Python 3 & VS Code / IDLE', 'Control Flow & Loops', 'Strings, Lists, Tuples & Dicts', 'Functions & Recursion', 'File Handling (TXT/CSV/JSON)', 'OOP in Python', 'Error Handling & Modules', 'NumPy Basics'],
            seo: {
                pageTitle: 'Python Programming Course Syllabus & Fee (₹3,500) | Sankalp Computer Academy',
                metaDescription: 'Complete 3-month Python Programming syllabus (Fee ₹3,500) at Sankalp Computer Academy: syntax, data structures, functions, OOP, file handling, NumPy basics, and real coding projects.',
                keywords: 'Python Programming syllabus, learn Python Ayodhya, Python coding course beginners'
            }
        },
        {
            number: 12,
            id: 'c-programming',
            slug: 'c-programming',
            title: 'C Programming',
            shortTitle: 'C Programming',
            categoryId: 'programming-development',
            category: 'Programming & Software Development',
            duration: '3 Months',
            fee: '3500₹',
            mode: 'Offline Classroom & Coding Lab',
            trainingType: 'Systems Logic & Memory Foundations Lab',
            eligibility: '10th / 12th / BCA / Polytechnic Students',
            certificateLabel: null,
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Master low-level procedural programming in 3 months with C: data types, operators, branching, loops, 1D/2D arrays, string handling, user functions, recursion, pointers, dynamic memory allocation (malloc/calloc/free), structures, unions, and binary/text file handling.',
            tools: ['GCC / Code::Blocks / VS Code', 'Variables, Types & Bitwise Operators', 'Decision & Loop Constructs', 'Arrays & String Functions', 'Functions & Call by Reference', 'Pointers & Memory Addresses', 'malloc / calloc / Dynamic Memory', 'Structs, Unions & File I/O'],
            seo: {
                pageTitle: 'C Programming Syllabus & Fee (₹3,500) | Sankalp Computer Academy',
                metaDescription: 'Detailed 3-month C Programming curriculum (Fee ₹3,500) covering syntax, arrays, strings, recursion, pointers, dynamic memory allocation, structures, unions, and file management.',
                keywords: 'C Programming syllabus, learn C language Ayodhya, pointers structures file handling C'
            }
        },
        {
            number: 13,
            id: 'cpp-programming',
            slug: 'cpp-programming',
            title: 'C++ Programming',
            shortTitle: 'C++ Programming',
            categoryId: 'programming-development',
            category: 'Programming & Software Development',
            duration: '3 Months',
            fee: '6500₹',
            mode: 'Offline Classroom & Coding Lab',
            trainingType: 'Object-Oriented Programming & STL Lab',
            eligibility: '12th / BCA / B.Tech or Basic C Awareness',
            certificateLabel: null,
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Learn modern object-oriented software development in 3 months with C++: references, function overloading, classes, constructors/destructors, inheritance hierarchies, runtime polymorphism & virtual functions, templates, exception safety, STL containers, and file streams.',
            tools: ['Modern C++ (G++)', 'Classes, Objects & Encapsulation', 'Constructors & Destructors', 'Inheritance & Polymorphism', 'Operator Overloading & Friend Functions', 'Templates & Generic Functions', 'STL Vectors, Maps & Iterators', 'fstream File Operations'],
            seo: {
                pageTitle: 'C++ Programming Syllabus & Fee (₹6,500) | Sankalp Computer Academy',
                metaDescription: 'Explore 3-month C++ Programming modules (Fee ₹6,500) covering Object-Oriented Programming, classes, inheritance, polymorphism, templates, STL containers, and console projects.',
                keywords: 'C++ Programming syllabus, OOP C++ course, STL templates inheritance C++ training'
            }
        },
        {
            number: 14,
            id: 'csharp-programming',
            slug: 'csharp-programming',
            title: 'C# Programming',
            shortTitle: 'C# Programming',
            categoryId: 'programming-development',
            category: 'Programming & Software Development',
            duration: '3 Months',
            fee: '6500₹',
            mode: 'Offline Classroom & Coding Lab',
            trainingType: 'Modern OOP & .NET Application Lab',
            eligibility: '12th / Coding Learners',
            certificateLabel: null,
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Comprehensive 3-month introduction to C# (C-Sharp) and the .NET ecosystem covering strong typing, OOP classes & interfaces, properties, generic collections, delegates, events, lambda expressions, LINQ queries, exception handling, and structured console/desktop app foundations.',
            tools: ['C# & .NET SDK', 'Visual Studio / VS Code', 'Properties, Interfaces & Inheritance', 'Generics (List, Dictionary)', 'Delegates, Events & Lambdas', 'LINQ Data Querying', 'Try-Catch & File I/O', 'Desktop/WinForms App Basics'],
            seo: {
                pageTitle: 'C# Programming Syllabus & Fee (₹6,500) | Sankalp Computer Academy',
                metaDescription: 'Learn C# and .NET programming fundamentals in 3 months (Fee ₹6,500): interfaces, generics, LINQ queries, delegates, exception handling, and structured application labs.',
                keywords: 'C# programming syllabus, C-Sharp .NET course, LINQ OOP C# training Ayodhya'
            }
        },

        // =====================================================================
        // 15: Web Designing & Front-End Development
        // =====================================================================
        {
            number: 15,
            id: 'web-designing-frontend-development',
            slug: 'web-designing-frontend-development',
            title: 'Web Designing & Front-End Development',
            shortTitle: 'Web Designing & Front-End Development',
            categoryId: 'web-designing',
            category: 'Web Designing & Front-End Development',
            duration: '6 Months',
            fee: '6500₹',
            mode: 'Offline Classroom & Web Lab',
            trainingType: 'Responsive UI & Interactive Web Coding Lab',
            eligibility: '10th / 12th Pass',
            certificateLabel: null,
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'End-to-end 6-month front-end web engineering teaching semantic HTML5 markup, modern CSS3 layout systems (Flexbox, Grid, animations), CSS Frameworks (W3CSS, Bootstrap, Tailwind CSS), JavaScript DOM programming & popular JS libraries, and Adobe Photoshop UI/banner slicing for the web.',
            tools: ['HTML5 Semantic Web', 'CSS3 Flexbox & Grid', 'W3.CSS', 'Bootstrap', 'Tailwind CSS', 'JavaScript ES6 & DOM', 'JavaScript Libraries (jQuery/Icon/Slider)', 'Adobe Photoshop for Web UI'],
            seo: {
                pageTitle: 'Web Designing & Front-End Development Syllabus & Fee (₹6,500) | Sankalp Academy',
                metaDescription: 'Complete 6-month front-end syllabus (Fee ₹6,500): HTML5, CSS3, W3CSS, Bootstrap, Tailwind CSS, JavaScript & JS libraries, Adobe Photoshop web assets, and responsive website projects.',
                keywords: 'Web Designing syllabus, HTML5 CSS3 Bootstrap Tailwind CSS, JavaScript front-end course Hyderganj'
            }
        },

        // =====================================================================
        // 16: Digital Marketing
        // =====================================================================
        {
            number: 16,
            id: 'digital-marketing',
            slug: 'digital-marketing',
            title: 'Digital Marketing',
            shortTitle: 'Digital Marketing',
            categoryId: 'digital-marketing',
            category: 'Digital Marketing & Online Promotion',
            duration: '6 Months',
            fee: '5500₹',
            mode: 'Offline Classroom & Campaign Lab',
            trainingType: 'Applied Digital Strategy & Analytics Lab',
            eligibility: '12th Pass / Entrepreneurs / Graduates',
            certificateLabel: null,
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Complete 6-month practical training across Search Engine Optimization (SEO), Social Media Marketing (SMM), Search Engine Marketing (SEM), Google Ads & Online Advertising, Content Marketing, Email Marketing automation, and Web Analytics performance tracking.',
            tools: ['SEO On-Page & Off-Page', 'Keyword Research', 'SMM (Instagram/Facebook/YouTube/LinkedIn)', 'Search Engine Marketing (SEM)', 'Google Ads Campaign Setup', 'Content Marketing Strategy', 'Email Campaigns & Lists', 'Google Analytics & Search Console Concepts'],
            seo: {
                pageTitle: 'Digital Marketing Syllabus & Fee (₹5,500) | Sankalp Computer Academy',
                metaDescription: 'Master Digital Marketing in 6 months (Fee ₹5,500): Search Engine Optimization (SEO), Social Media Marketing (SMM), Google Ads (SEM), Content & Email Marketing, and Web Analytics.',
                keywords: 'Digital Marketing syllabus, SEO SMM SEM Google Ads course, web analytics content marketing Ayodhya'
            }
        },

        // =====================================================================
        // 17: Graphic Designing
        // =====================================================================
        {
            number: 17,
            id: 'graphic-designing',
            slug: 'graphic-designing',
            title: 'Graphic Designing',
            shortTitle: 'Graphic Designing',
            categoryId: 'graphic-designing',
            category: 'Graphic Designing & Creative Media',
            duration: '6 Months',
            fee: '5500₹',
            mode: 'Offline Classroom & Design Studio Lab',
            trainingType: 'Industry Creative Software & Branding Lab',
            eligibility: '10th / 12th Pass / Creative Learners',
            certificateLabel: 'Academy Assessment Included',
            isPopular: true,
            image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Hands-on 6-month creative media training uniting design principles with Adobe Photoshop, Adobe Illustrator, Adobe InDesign, CorelDRAW, AI-powered graphic design tools, Logo Design & Brand Identity creation, and creative commercial advertising communication.',
            tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Adobe InDesign', 'CorelDRAW', 'AI-Powered Graphic Tools', 'Logo & Brand Identity', 'Typography & Color Theory', 'Ad Campaign & Packaging Design'],
            seo: {
                pageTitle: 'Graphic Designing Course Syllabus & Fee (₹5,500) | Sankalp Computer Academy',
                metaDescription: 'Explore 6-month Graphic Designing modules (Fee ₹5,500): Adobe Photoshop, Illustrator, InDesign, CorelDRAW, AI design workflows, logo branding, and advertising communication.',
                keywords: 'Graphic Designing syllabus, Photoshop Illustrator CorelDRAW InDesign course, logo design training Ayodhya'
            }
        },

        // =====================================================================
        // 18: Desktop Publishing (DTP)
        // =====================================================================
        {
            number: 18,
            id: 'desktop-publishing-dtp',
            slug: 'desktop-publishing-dtp',
            title: 'Desktop Publishing (DTP)',
            shortTitle: 'Desktop Publishing (DTP)',
            categoryId: 'desktop-publishing',
            category: 'Desktop Publishing (DTP)',
            duration: '3 Months',
            fee: '3500₹',
            mode: 'Offline Classroom & Print Lab',
            trainingType: 'Commercial Page Layout & Pre-Press Lab',
            eligibility: '10th Pass / Print & Publishing Learners',
            certificateLabel: null,
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Dedicated 3-month print production training across CorelDRAW, Adobe PageMaker, Adobe InDesign, multi-column Book, Magazine & Newspaper layout design, bilingual fonts, bleed/trim pre-press setup, and commercial print media preparation.',
            tools: ['CorelDRAW Vector & Print', 'Adobe PageMaker Layouts', 'Adobe InDesign Master Pages', 'Book & Typesetting Grids', 'Magazine & Newspaper Design', 'CMYK Color, Bleed & Pre-Press', 'Flex, Poster, Card & Brochure Print'],
            seo: {
                pageTitle: 'Desktop Publishing (DTP) Syllabus & Fee (₹3,500) | Sankalp Academy',
                metaDescription: 'Learn commercial print media and page layout design in 3 months (Fee ₹3,500) using CorelDRAW, Adobe PageMaker, and Adobe InDesign for books, magazines, newspapers, and offset printing.',
                keywords: 'Desktop Publishing DTP syllabus, CorelDRAW PageMaker InDesign course, newspaper magazine print media'
            }
        },

        // =====================================================================
        // 19: Video Editing & Post-Production
        // =====================================================================
        {
            number: 19,
            id: 'video-editing-post-production',
            slug: 'video-editing-post-production',
            title: 'Video Editing & Post-Production',
            shortTitle: 'Video Editing & Post-Production',
            categoryId: 'video-editing',
            category: 'Video Editing & Post-Production',
            duration: '6 Months',
            fee: '6500₹',
            mode: 'Offline Classroom & Post-Production Lab',
            trainingType: 'Multi-Software Editing, VFX & Grading Lab',
            eligibility: '10th / 12th / Content Creators',
            certificateLabel: null,
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Complete 6-month post-production workflow covering non-linear editing in Adobe Premiere Pro and DaVinci Resolve, motion effects and compositing in Adobe After Effects and DaVinci Resolve Fusion, video transitions, special effects, and cinematic colour correction & colour grading.',
            tools: ['Adobe Premiere Pro', 'DaVinci Resolve Edit Page', 'Adobe After Effects', 'DaVinci Resolve Fusion', 'Transitions & Keyframing', 'Visual Effects & Chroma Key', 'Lumetri & Resolve Colour Grading', 'Broadcast & Social Exports'],
            seo: {
                pageTitle: 'Video Editing & Post-Production Syllabus & Fee (₹6,500) | Sankalp Academy',
                metaDescription: 'Full 6-month syllabus for Video Editing & Post-Production (Fee ₹6,500): Adobe Premiere Pro, DaVinci Resolve, After Effects, Resolve Fusion, VFX transitions, and cinematic colour grading.',
                keywords: 'Video Editing syllabus, Premiere Pro DaVinci Resolve After Effects Fusion course, colour grading post-production'
            }
        },

        // =====================================================================
        // 20: Audio Editing & Sound Design
        // =====================================================================
        {
            number: 20,
            id: 'audio-editing-sound-design',
            slug: 'audio-editing-sound-design',
            title: 'Audio Editing & Sound Design',
            shortTitle: 'Audio Editing & Sound Design',
            categoryId: 'audio-editing',
            category: 'Audio Editing & Sound Design',
            duration: '3 Months',
            fee: '3500₹',
            mode: 'Offline Classroom & Audio Lab',
            trainingType: 'Recording, Restoration & Multitrack Mixing Lab',
            eligibility: '10th Pass / Podcasters, Video & Media Creators',
            certificateLabel: null,
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1524253482453-3fed8d2fe12b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Practical 3-month audio production course focusing on studio/voiceover recording, waveform editing in Adobe Audition and Audacity, multitrack music & dialogue mixing, adaptive noise reduction, EQ, compression, and final loudness normalization.',
            tools: ['Adobe Audition', 'Audacity', 'Mic Setup & Vocal Recording', 'Waveform & Spectral Editing', 'Multitrack Mixing & Ducking', 'Adaptive Noise Reduction & De-Essing', 'EQ, Reverb & Compression', 'Podcast & Video Audio Mastering'],
            seo: {
                pageTitle: 'Audio Editing & Sound Design Syllabus & Fee (₹3,500) | Sankalp Academy',
                metaDescription: 'Learn audio recording, multitrack mixing, noise reduction, vocal clarity enhancement, and podcast sound mastering in 3 months (Fee ₹3,500) using Adobe Audition and Audacity.',
                keywords: 'Audio Editing Sound Design syllabus, Adobe Audition Audacity course, voiceover noise reduction mixing'
            }
        },

        // =====================================================================
        // 21: 2D Animation & Motion Graphics
        // =====================================================================
        {
            number: 21,
            id: '2d-animation-motion-graphics',
            slug: '2d-animation-motion-graphics',
            title: '2D Animation & Motion Graphics',
            shortTitle: '2D Animation & Motion Graphics',
            categoryId: '2d-animation',
            category: '2D Animation & Motion Graphics',
            duration: '16 Months',
            fee: '35000₹',
            mode: 'Offline Classroom & Animation Lab',
            trainingType: 'Character Animation & Motion Design Lab',
            eligibility: '10th / 12th Pass / Visual Storytellers',
            certificateLabel: null,
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Master classical animation principles in 16 months alongside modern vector and cut-out animation pipelines using Adobe Animate and Toon Boom Harmony: character turnarounds, lip-sync, bone rigging, 2D explainer motion graphics, animated brand logos, and kinetic typography.',
            tools: ['Adobe Animate', 'Toon Boom Harmony', '12 Principles of Animation', 'Character Rigging & Lip Sync', 'Frame-by-Frame & Tweening', '2D Explainer Motion Graphics', 'Animated Logo Stings', 'Kinetic Typography & Exports'],
            seo: {
                pageTitle: '2D Animation & Motion Graphics Syllabus & Fee (₹35,000) | Sankalp Academy',
                metaDescription: 'Complete 16-month 2D Animation syllabus (Fee ₹35,000) featuring Adobe Animate, Toon Boom Harmony, 2D character animation pipelines, explainer motion graphics, animated logos, and kinetic type.',
                keywords: '2D Animation Motion Graphics syllabus, Adobe Animate Toon Boom Harmony course, 2D character animation Ayodhya'
            }
        },

        // =====================================================================
        // 22: 3D Animation & Visualization
        // =====================================================================
        {
            number: 22,
            id: '3d-animation-visualization',
            slug: '3d-animation-visualization',
            title: '3D Animation & Visualization',
            shortTitle: '3D Animation & Visualization',
            categoryId: '3d-animation',
            category: '3D Animation, Modelling & Visualization',
            duration: '24 Months',
            fee: '65000₹',
            mode: 'Offline Classroom & 3D Studio Lab',
            trainingType: '3D Modeling, Rendering & ArchViz Pipeline Lab',
            eligibility: '12th Pass / Creative & Architectural Learners',
            certificateLabel: null,
            isPopular: false,
            image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'Comprehensive 24-month 3D studio pipeline covering modeling, UV unwrapping & PBR texturing, studio lighting & photoreal rendering, keyframed character animation, and architectural/product visualization across Blender, Autodesk Maya, Maxon Cinema 4D, and Sweet Home 3D.',
            tools: ['Blender (3D Modeling & Cycles/Eevee)', 'Autodesk Maya', 'Maxon Cinema 4D', 'Sweet Home 3D Interior Plans', 'Hard-Surface & Organic Modeling', 'UV Unwrapping & PBR Materials', '3D Lighting & Camera Rendering', 'Character Rigging & ArchViz Walkthroughs'],
            seo: {
                pageTitle: '3D Animation & Visualization Syllabus & Fee (₹65,000) | Sankalp Academy',
                metaDescription: 'Detailed 24-month 3D Animation & Visualization curriculum (Fee ₹65,000): Blender, Autodesk Maya, Maxon Cinema 4D, Sweet Home 3D, 3D modeling, texturing, lighting, character animation, and ArchViz.',
                keywords: '3D Animation Visualization syllabus, Blender Maya Cinema 4D Sweet Home 3D course, architectural 3D rendering'
            }
        },

        // =====================================================================
        // 23: Artificial Intelligence (AI)
        // =====================================================================
        {
            number: 23,
            id: 'artificial-intelligence',
            slug: 'artificial-intelligence',
            title: 'Artificial Intelligence (AI)',
            shortTitle: 'Artificial Intelligence (AI)',
            categoryId: 'ai-digital-tools',
            category: 'Artificial Intelligence & AI-Powered Digital Tools',
            duration: '1 Month',
            fee: '2500₹',
            mode: 'Offline Classroom & Practical AI Lab',
            trainingType: 'Unified AI Literacy, Creative & Productivity Lab',
            eligibility: '10th / 12th / Students, Creators & Professionals',
            certificateLabel: null,
            isPopular: true,
            image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            overview: 'A focused 1-month unified Artificial Intelligence program covering all five core applied AI disciplines: AI Fundamentals, AI-Powered Graphic Design, AI Tools for Video & Image Creation, AI-Assisted Content Creation, and AI Tools for Digital Marketing—with practical prompting, fact verification, and safe privacy habits.',
            tools: ['AI & LLM Fundamentals', 'Structured Prompt Engineering', 'Photoshop Generative Fill & Visual AI', 'Text-to-Image & Image-to-Video Tools', 'AI Voiceovers & Smart Captions', 'Outline-First AI Writing & Human Polish', 'AI SEO Clustering & Ad Copywriting'],
            seo: {
                pageTitle: 'Artificial Intelligence (AI) Course Syllabus & Fee (₹2,500) | Sankalp Academy',
                metaDescription: 'Join the 1-month Artificial Intelligence (AI) course (Fee ₹2,500) at Sankalp Computer Academy covering AI Fundamentals, AI Graphic Design, AI Video & Image Creation, AI Content Creation, and AI Digital Marketing.',
                keywords: 'Artificial Intelligence AI course Hyderganj, AI Fundamentals Graphic Design Video Content Digital Marketing syllabus'
            }
        }
    ];

    function resolveCourseId(rawId) {
        if (!rawId) return '';
        const key = String(rawId).trim().toLowerCase();
        return COURSE_ID_ALIASES[key] || key;
    }

    function isDeletedCourseId(rawId) {
        if (!rawId) return false;
        const key = String(rawId).trim().toLowerCase();
        return Object.prototype.hasOwnProperty.call(DELETED_COURSE_IDS, key);
    }

    function getDeletedCourseLabel(rawId) {
        if (!rawId) return '';
        const key = String(rawId).trim().toLowerCase();
        return DELETED_COURSE_IDS[key] || '';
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
    global.DELETED_COURSE_IDS = DELETED_COURSE_IDS;
    global.COURSE_ID_ALIASES = COURSE_ID_ALIASES;
    global.coursesData = coursesData;
    global.isDeletedCourseId = isDeletedCourseId;
    global.getDeletedCourseLabel = getDeletedCourseLabel;
    global.findCourseById = findCourseById;
    global.resolveCourseId = resolveCourseId;
    global.getCategoryById = getCategoryById;
    global.getFilterGroupById = getFilterGroupById;
    global.matchesFilterGroup = matchesFilterGroup;
})(window);
