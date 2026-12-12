/**
 * Sankalp Computer Academy — Detailed Curriculum & Syllabus Registry (Part 1: Courses 1–10)
 * Categories 01 (Computer Applications & Certification) & Category 02 (Accounting 9–10)
 */
(function (global) {
    const registry = global.COURSE_SYLLABUSES = global.COURSE_SYLLABUSES || {};

    Object.assign(registry, {
        // =====================================================================
        // 01. ADCA – Advanced Diploma in Computer Applications
        // =====================================================================
        'adca': {
            introduction: 'The Advanced Diploma in Computer Applications (ADCA) is a comprehensive 12-month career preparation program designed for students seeking complete everyday office mastery alongside foundational financial accounting, desktop graphic creation, and starter web publishing skills.',
            objectives: [
                'Establish thorough command over computer hardware concepts, number systems, and Windows file workflows.',
                'Automate documentation, structured tabular calculations, and business presentations using Microsoft Office.',
                'Develop fluent bilingual English and Hindi keyboard speed for administrative and data roles.',
                'Handle core company bookkeeping, voucher entries, and GST billing workflows in Tally Prime.',
                'Introduce essential visual print layout tools (Photoshop, CorelDRAW basics) and static HTML/CSS page coding.'
            ],
            whatStudentsWillLearn: [
                'Computer architecture, storage units, binary/decimal number basics, and system utilities',
                'Windows OS navigation, Control Panel configuration, and structured directory organization',
                'Professional letters, tables, mail merge, formulas, charts, slides, and Access tables',
                'Bilingual Hindi & English typing drills focused on accuracy and speed building',
                'Practical Tally Prime voucher entries, inventory tracking, and basic GST invoices',
                'Core image retouching, vector shape design, HTML5 page structure, and internet tools'
            ],
            prerequisites: '10th or 12th pass from any stream; no prior computer knowledge required.',
            modules: [
                {
                    title: 'Module 01: Computer Fundamentals & Architecture',
                    summary: 'Essential computing principles, hardware identification, memory hierarchy, and number systems.',
                    topics: [
                        'Introduction to Computers & Characteristics',
                        'Generations & Classification of Computers',
                        'Hardware Components, CPU Architecture & Motherboard Basics',
                        'Input and Output Devices & Peripherals',
                        'Primary, Secondary & Cache Computer Memory',
                        'Software Categories (System, Application & Utility)',
                        'Number Systems Overview (Binary, Decimal, Octal, Hexadecimal)',
                        'Basic DOS Commands & Command Prompt Orientation'
                    ]
                },
                {
                    title: 'Module 02: Operating System & Windows Management',
                    summary: 'Practical desktop operations, system customization, file security, and everyday accessories.',
                    topics: [
                        'Introduction to Operating Systems & GUI Environment',
                        'Windows Desktop, Taskbar & File Explorer Mastery',
                        'File & Folder Creation, Compression & Permissions',
                        'Control Panel, Settings & Peripheral Driver Setup',
                        'Windows Accessories: Notepad, WordPad & MS Paint',
                        'Disk Cleanup, Antivirus Hygiene & System Troubleshooting Basics'
                    ]
                },
                {
                    title: 'Module 03: Microsoft Word & Bilingual Typing',
                    summary: 'Professional business documentation paired with English and Hindi typing proficiency.',
                    topics: [
                        'Document Creation, Editing & Workspace Views',
                        'Character, Paragraph & Style Sheet Formatting',
                        'Structured Tables, Shapes, SmartArt & Charts',
                        'Page Margins, Orientation, Headers, Footers & Watermarks',
                        'Mail Merge for Bulk Letters, Envelopes & Labels',
                        'English Touch Typing & Hindi Typing (Kruti Dev / Mangal Orientation)'
                    ]
                },
                {
                    title: 'Module 04: Microsoft Excel, PowerPoint & Access',
                    summary: 'Data calculations, visual slide decks, and introductory relational databases.',
                    topics: [
                        'Excel Workbooks, Cell Referencing & Data Formatting',
                        'Formulas & Functions (SUM, AVERAGE, IF, COUNT, VLOOKUP Basics)',
                        'Data Sorting, Filtering, Conditional Formatting & Charts',
                        'PowerPoint Slide Layouts, Animations, Transitions & Presenter View',
                        'MS Access Database Concepts: Tables, Primary Keys, Forms & Simple Queries'
                    ]
                },
                {
                    title: 'Module 05: Financial Accounting Basics with Tally Prime',
                    summary: 'Core digital accounting workflows for office accounts executives.',
                    topics: [
                        'Accounting Concepts, Golden Rules & Double-Entry Principles',
                        'Company Creation, Groups & Ledger Configuration',
                        'Day-to-Day Vouchers (Contra, Payment, Receipt, Sales, Purchase)',
                        'Basic Inventory Units, Stock Items & Stock Summary',
                        'GST Billing Foundations & Standard Financial Reports'
                    ]
                },
                {
                    title: 'Module 06: DTP Basics, HTML/CSS & Internet Applications',
                    summary: 'Introductory print graphics, starter web coding, and safe online operations.',
                    topics: [
                        'Internet Browsers, Search Techniques & Professional Email Etiquette',
                        'Online Forms, PDF Conversion & Cloud Storage Basics',
                        'Adobe Photoshop Essential Selection, Crop & Retouch Tools',
                        'CorelDRAW Basic Vector Shapes, Logos & Poster Framing',
                        'HTML Document Tags, Headings, Lists, Links & CSS Inline/External Styling'
                    ]
                }
            ],
            practicalExercises: [
                'Assemble a structured folder hierarchy, compress project directories, and configure printer/display preferences.',
                'Prepare a multi-page formatted office circular and generate 25 personalized letters via MS Word Mail Merge.',
                'Build a monthly attendance and salary calculation workbook using Excel IF, SUM, and bar charts.',
                'Post 15 real business transactions including purchase, sales, and bank payments in Tally Prime.',
                'Design a single-page academy flyer in CorelDRAW and code a 3-section personal profile webpage using HTML & CSS.'
            ],
            projects: [
                'Office Operations Portfolio: Official letterhead, bulk mail-merge invite pack, and automated Excel ledger sheet.',
                'Retail Billing Setup: Complete Tally Prime store company setup with GST tax invoice output.',
                'Web & Print Starter Kit: Custom business visiting card plus linked static HTML/CSS showcase page.'
            ],
            skills: [
                'MS Office Suite Productivity (Word, Excel, PowerPoint, Access)',
                'English & Hindi Typing Readiness',
                'Tally Prime Voucher & GST Billing Execution',
                'Introductory Photoshop & CorelDRAW Layout',
                'Basic HTML & CSS Web Structure',
                'Windows Administration & Online Services'
            ],
            careerOpportunities: [
                'Computer Operator',
                'Office & Administrative Assistant',
                'Data Entry Executive',
                'Junior Accounts & Tally Operator',
                'Front-Desk & Documentation Coordinator'
            ],
            assessment: 'Conducted in semester intervals across Theory Examinations, Hands-on Computer Lab Practicals, and Final Project Submission under academy supervision.',
            learningOutcomes: [
                'Operate Windows systems confidently, manage files securely, and resolve routine software errors.',
                'Create publication-ready office documents, dynamic spreadsheets, and clear executive slide decks.',
                'Record accurate daily accounting vouchers and generate GST invoices using Tally Prime.',
                'Produce foundational vector flyers and clean static HTML/CSS web pages.'
            ],
            relatedIds: ['adca-plus', 'dca', 'tally-prime']
        },

        // =====================================================================
        // 02. ADCA Plus – Advanced Diploma in Computer Applications Plus
        // =====================================================================
        'adca-plus': {
            introduction: 'ADCA Plus extends far beyond the standard ADCA track with 15 months of multi-domain depth: combining complete office automation and Advance Excel analytics with deep Tally Prime GST accounting, full three-tool print & publishing mastery (Photoshop, CorelDRAW, InDesign), front-end web engineering with CSS Frameworks and JavaScript/Angular concepts, introductory Python, Cyber Security, and AI tools.',
            objectives: [
                'Master high-efficiency office automation, multi-sheet Excel dashboards, and bilingual typing accuracy.',
                'Execute complete commercial accounting, GST/TDS compliance, payroll, and banking reconciliations in Tally Prime.',
                'Build multi-page editorial publications and visual branding suites using Photoshop, CorelDRAW, and Adobe InDesign.',
                'Engineer responsive, interactive web interfaces using HTML5, CSS3, CSS Frameworks, JavaScript, and frontend component concepts.',
                'Introduce Python programming logic alongside Cyber Security awareness and Artificial Intelligence tools.'
            ],
            whatStudentsWillLearn: [
                'Advanced system setup, OS installation awareness, DFS concepts, and troubleshooting',
                'Full MS Office productivity plus lookup functions, pivot tables, and Access relational forms',
                'Commercial Tally Prime GST, TDS, payroll, inventory valuation, and financial auditing checks',
                'Three-software studio workflow across Adobe Photoshop, CorelDRAW, and Adobe InDesign',
                'Modern frontend web stack: HTML5, CSS3, responsive frameworks, JavaScript ES6, and Angular basics',
                'Python coding introduction, FutureSkills, Cyber Security defense, and generative AI productivity'
            ],
            prerequisites: '10th or 12th pass learners aiming for versatile multi-disciplinary technical capability.',
            modules: [
                {
                    title: 'Module 01: System Foundations, OS & PC Troubleshooting',
                    summary: 'Deeper operating system architecture, installation fundamentals, and hardware troubleshooting.',
                    topics: [
                        'Computer Architecture, Boot Process & BIOS/UEFI Overview',
                        'Windows Environment, User Accounts & File Permissions',
                        'DFS Concepts, Drive Partitioning & Backup Practices',
                        'Application Installation, Driver Updates & Basic PC Troubleshooting',
                        'DOS Utilities, File Compression & System Optimization'
                    ]
                },
                {
                    title: 'Module 02: Advanced Office Suite & Bilingual Typing',
                    summary: 'Production-level Word, Excel analytics, Access queries, PowerPoint, and Hindi/English typing.',
                    topics: [
                        'MS Word: Long-Document TOC, Styles, Templates & Mail Merge Automation',
                        'MS Excel: Nested Logical Functions, VLOOKUP, Pivot Tables & Executive Dashboards',
                        'MS PowerPoint: Master Slides, Multimedia Embedding & Storyboarding',
                        'MS Access: Multi-Table Relationships, Queries, Forms & Printable Reports',
                        'Structured English & Hindi Typing Speed Building'
                    ]
                },
                {
                    title: 'Module 03: Commercial Accounting & GST in Tally Prime',
                    summary: 'Full accounting lifecycle from ledger setup to taxation, payroll, and reconciliations.',
                    topics: [
                        'Double-Entry Accounting Architecture & Chart of Accounts',
                        'Purchase/Sales Orders, Debit/Credit Notes & Cost Centres',
                        'Complete Inventory, Batches, Godowns & Expiry Tracking',
                        'GST Billing, Return Reports (GSTR-1/3B Concepts) & E-Invoicing Prep',
                        'TDS, TCS, Payroll Salary Sheets & Bank Reconciliation Statements (BRS)'
                    ]
                },
                {
                    title: 'Module 04: Graphic Design & Desktop Publishing Studio',
                    summary: 'Integrated commercial artwork and multi-page layout using three industry-grade tools.',
                    topics: [
                        'Design Theory: Grid Systems, Color Psychology (RGB/CMYK) & Typography',
                        'Adobe Photoshop: Masking, Layers, Color Retouching & Web/Print Exports',
                        'CorelDRAW: Precision Logos, Banners, Flex Layouts & Packaging Die-Lines',
                        'Adobe InDesign: Master Pages, Character/Paragraph Styles, Books & Brochures',
                        'Pre-Press PDF Output & Print Resolution Checks'
                    ]
                },
                {
                    title: 'Module 05: Responsive Web Design, JavaScript & Angular Concepts',
                    summary: 'Building multi-device websites from static markup to interactive frontend architecture.',
                    topics: [
                        'Semantic HTML5 Forms, Tables & Multimedia Elements',
                        'CSS3 Selectors, Box Model, Flexbox, Grid & Responsive Media Queries',
                        'Rapid Prototyping with CSS Frameworks (Bootstrap / W3CSS Concepts)',
                        'JavaScript Fundamentals: Variables, Functions, Events & DOM Manipulation',
                        'Single-Page App Foundations & Data Binding Overview in Angular'
                    ]
                },
                {
                    title: 'Module 06: Python Foundations, Cyber Security & AI Literacy',
                    summary: 'Future-ready programming basics alongside safe digital practices and AI tools.',
                    topics: [
                        'Introduction to Python: Syntax, Variables, Conditionals & Loops',
                        'Writing Simple Functions & Working with Python Lists/Text Files',
                        'FutureSkills Overview & Cloud Collaboration Tools',
                        'Cyber Security Threats: Phishing, Malware, Two-Factor Auth & Data Hygiene',
                        'Introduction to Artificial Intelligence & Responsible Prompting Workflows'
                    ]
                }
            ],
            practicalExercises: [
                'Set up a multi-department company in Tally Prime with GST slabs, payroll employees, and monthly BRS audit.',
                'Build an interactive Excel KPI sales summary sheet connected via VLOOKUP and Pivot Charts.',
                'Design a 4-page multi-column institute prospectus in Adobe InDesign using Photoshop and CorelDRAW assets.',
                'Code a mobile-responsive multi-page portfolio featuring CSS Grid layouts and JavaScript DOM form validation.',
                'Write and execute starter Python command-line utility scripts for bill calculation and CSV summarization.'
            ],
            projects: [
                'Integrated Business Suite: Synchronized Tally Prime GST accounts + Excel MIS executive report.',
                'Brand Identity & Print Package: Vector brand logo, tri-fold brochure, and social campaign graphics.',
                'Interactive Front-End Website: Multi-section responsive institute/business portal using HTML5, CSS3 & JavaScript.'
            ],
            skills: [
                'Full Microsoft Office & Excel Analytics',
                'Complete Tally Prime GST, TDS & Payroll',
                'Photoshop, CorelDRAW & InDesign Multi-Tool Fluency',
                'HTML5, CSS3, Bootstrap, JavaScript & Angular Concepts',
                'Python Coding Foundations & Problem Solving',
                'PC Troubleshooting, Cyber Security & AI Readiness'
            ],
            careerOpportunities: [
                'Multi-Skill Computer & Office Executive',
                'Senior Tally GST & Accounts Coordinator',
                'Junior Web Designer & Front-End Trainee',
                'Graphic & DTP Publishing Designer',
                'IT Lab & Technical Operations Assistant'
            ],
            assessment: 'Evaluated through periodic Theory Assessments, Practical Lab Evaluations across Office, Accounting, Design & Coding, and Multi-Domain Capstone Project Reviews.',
            learningOutcomes: [
                'Handle multi-functional office IT responsibilities combining accounting, MIS spreadsheets, and bilingual documentation.',
                'Produce commercial print brochures and brand artwork using Photoshop, CorelDRAW, and InDesign.',
                'Design and script responsive modern websites cleanly from scratch.',
                'Apply starter Python programming logic, cyber hygiene, and AI tools safely in workplace tasks.'
            ],
            relatedIds: ['o-level', 'adca', 'web-designing-frontend-development']
        },

        // =====================================================================
        // 03. DCA – Diploma in Computer Applications
        // =====================================================================
        'dca': {
            introduction: 'The Diploma in Computer Applications (DCA) is a focused 6-month foundational program built for complete beginners and students who want confident everyday mastery of Windows systems, Microsoft Office productivity, basic relational databases, and safe internet workflows.',
            objectives: [
                'Eliminate beginner hesitation with clear hands-on familiarity of hardware parts and operating systems.',
                'Create clean letters, resumes, notices, and reports using Microsoft Word.',
                'Perform everyday calculations, totals, charts, and tables in Microsoft Excel.',
                'Prepare structured slide presentations in MS PowerPoint and basic tables in MS Access.',
                'Navigate web browsers, email services, and essential online utilities securely.'
            ],
            whatStudentsWillLearn: [
                'Essential hardware components, input/output devices, and memory units',
                'Windows desktop navigation, Recycle Bin, file copying, searching, and basic DOS',
                'Text creation with Notepad, WordPad, MS Paint drawing, and Windows tools',
                'Clean formatting, borders, bullets, tables, and printing in MS Word',
                'Spreadsheet formulas, sorting, basic graphs, and print scaling in MS Excel',
                'Presentation slides, MS Access data entry forms, email sending, and safe browsing'
            ],
            prerequisites: '10th pass or school students starting their computer journey.',
            modules: [
                {
                    title: 'Module 01: Computer Basics & Peripheral Familiarization',
                    summary: 'Understanding how personal computers work from hardware to software.',
                    topics: [
                        'What Is a Computer? Strengths, Speed & Limitations',
                        'Monitor, Keyboard, Mouse, Printer & Scanner Handling',
                        'CPU, RAM, Hard Disk, SSD & Pen Drive Storage Concepts',
                        'System Software vs Application Software Overview',
                        'Basic Ergonomics, Proper Boot & Safe Shutdown Sequence'
                    ]
                },
                {
                    title: 'Module 02: Windows OS, Basic Utilities & DOS Intro',
                    summary: 'Confident file management and starter desktop accessories.',
                    topics: [
                        'Windows Start Menu, Taskbar, Icons & Desktop Settings',
                        'Creating, Renaming, Copying, Moving & Deleting Folders',
                        'Using Notepad, WordPad & MS Paint for Quick Practice',
                        'Storage Drives, File Extensions & File Search',
                        'Introductory DOS Commands (DIR, MD, CD, CLS, COPY)'
                    ]
                },
                {
                    title: 'Module 03: Microsoft Word Document Processing',
                    summary: 'Drafting and formatting everyday academic, personal, and office documents.',
                    topics: [
                        'Typing & Cursor Navigation Shortcuts',
                        'Fonts, Colors, Alignment, Bullets & Line Spacing',
                        'Inserting Tables, Pictures, Page Numbers & Borders',
                        'Find & Replace, Spell Check & Grammar Tools',
                        'Page Setup, Paper Sizes (A4/Letter) & Clean Print Preview'
                    ]
                },
                {
                    title: 'Module 04: Microsoft Excel, PowerPoint & Access Basics',
                    summary: 'Practical numbers, simple presentations, and structured records.',
                    topics: [
                        'Excel Rows, Columns, Cell Addresses & Number Formats',
                        'Starter Functions: SUM, AVERAGE, MIN, MAX & COUNT',
                        'Creating Simple Column & Pie Charts in Excel',
                        'PowerPoint: Slide Layouts, Themes, Transitions & Slideshow Run',
                        'MS Access Overview: Building a Simple Student Record Table'
                    ]
                },
                {
                    title: 'Module 05: Internet, Email & Digital Citizenship',
                    summary: 'Productive web usage, email communication, and fundamental online safety.',
                    topics: [
                        'Web Browsers, Tabs, Bookmarks & Effective Keyword Search',
                        'Creating & Managing Email Accounts with File Attachments',
                        'Downloading Documents & Basic PDF Viewing/Printing',
                        'Creating Strong Passwords & Avoiding Suspicious Links'
                    ]
                }
            ],
            practicalExercises: [
                'Draw a labeled diagram in MS Paint and type a clean formatted notice inside WordPad.',
                'Create a multi-section personal resume and class timetable table inside MS Word.',
                'Prepare a student marks sheet in Excel calculating totals, averages, and pass/fail summaries.',
                'Design a 6-slide presentation on a local topic using consistent PowerPoint layouts.',
                'Compose a formal email with an attached Word/PDF file while following safe internet practices.'
            ],
            projects: [
                'Office Document Starter Kit: Formatted application letter, bio-data sheet, and printable fee receipt template.',
                'Class Marks & Chart Report: Automated Excel marks register paired with visual summary chart.'
            ],
            skills: [
                'Windows File & Folder Management',
                'MS Word Typing & Document Formatting',
                'MS Excel Basic Calculations & Charts',
                'MS PowerPoint Slideshow Creation',
                'MS Access Data Record Entry',
                'Internet Research & Email Etiquette'
            ],
            careerOpportunities: [
                'Computer Operator (Entry Level)',
                'Data Entry Clerk',
                'Office Support Assistant',
                'Front-Desk Reception Assistant'
            ],
            assessment: 'Includes Theory Examination, Computer Lab Practical Test across MS Office tools, and Project Exercise Submission.',
            learningOutcomes: [
                'Independently boot, configure, organize files, and operate a Windows desktop cleanly.',
                'Draft clean printable documents and calculate structured tables using MS Word and Excel.',
                'Build clear slide decks and submit standard online forms/emails accurately.'
            ],
            relatedIds: ['dca-plus', 'adca', 'ccc']
        },

        // =====================================================================
        // 04. DCA Plus – Diploma in Computer Applications Plus
        // =====================================================================
        'dca-plus': {
            introduction: 'DCA Plus bridges the gap between foundational DCA literacy and full-length 1-year ADCA programs—expanding upon core Windows and MS Office mastery with structured bilingual English & Hindi typing, intermediate Excel reporting, Mail Merge automation, introductory Photoshop layout edits, Tally accounting orientation, and everyday e-Governance portals.',
            objectives: [
                'Strengthen core Windows, Internet, and MS Office proficiency beyond basic usage.',
                'Build measurable speed and accuracy in both English and Hindi typing for office/exam readiness.',
                'Master intermediate Word Mail Merge and Excel lookup/conditional reporting tools.',
                'Gain starter practical exposure to Adobe Photoshop photo/ID adjustments and print layout.',
                'Introduce essential Tally Prime voucher entries and government digital portal workflows.'
            ],
            whatStudentsWillLearn: [
                'Advanced folder organization, shortcut workflows, and Windows 10/11 productivity utilities',
                'MS Word multi-page indexing, headers/footers, and Mail Merge automation',
                'MS Excel IF conditions, VLOOKUP basics, Data Validation, and dashboard charts',
                'Systematic English & Hindi touch typing practice sessions',
                'Basic Adobe Photoshop cropping, passport photo sizing, and background cleanup',
                'Introductory Tally Prime orientation alongside e-Governance and cyber hygiene'
            ],
            prerequisites: '10th pass or learners upgrading beyond beginner computer literacy.',
            modules: [
                {
                    title: 'Module 01: Core System Productivity & Windows 10/11',
                    summary: 'Going beyond beginner desktop steps into fast, organized office operation.',
                    topics: [
                        'Computer System Components, Ports & Peripheral Connectivity',
                        'Fast File Management, Keyboard Shortcuts & Clipboard History',
                        'Printer Spooling, Scanning Basics & PDF Printing Tools',
                        'Antivirus Scans, USB Safety & Basic System Maintenance'
                    ]
                },
                {
                    title: 'Module 02: Advanced Documentation & Bilingual Typing',
                    summary: 'Practical Word automation and steady English/Hindi keyboard speed.',
                    topics: [
                        'MS Word: Custom Margins, Columns, Headers, Footers & Watermarks',
                        'Multi-Level Lists, Complex Tables & Tab Stops',
                        'Automated Mail Merge for Bulk Certificates & Address Labels',
                        'English Touch Typing Rhythm & Error Reduction',
                        'Hindi Typing Orientation (Kruti Dev / Inscript / Mangal Workflows)'
                    ]
                },
                {
                    title: 'Module 03: Intermediate Spreadsheets & Presentations',
                    summary: 'Real office reporting with Excel lookups, filters, and crisp PowerPoint slides.',
                    topics: [
                        'MS Excel: Absolute vs Relative Cell Referencing ($A$1)',
                        'Conditional Logic (IF, AND, OR) & Counting Functions (COUNTIF, SUMIF)',
                        'VLOOKUP Basics, Data Validation Lists & Conditional Formatting',
                        'Multi-Series Charts, Page Break Previews & Export to PDF',
                        'PowerPoint: Custom Slide Masters, SmartArt & Compact Visual Decks'
                    ]
                },
                {
                    title: 'Module 04: Image Essentials & Introductory Graphics',
                    summary: 'Handling practical passport photos, document scans, and starter print flyers.',
                    topics: [
                        'Image Resolutions, DPI, Cropping & Format Conversion (JPG/PNG/PDF)',
                        'Adobe Photoshop Basic Selections, Passport Photo Sheet Creation',
                        'Brightness/Contrast Adjustments & Clean Document Scanning Edits',
                        'Simple Poster & Invitation Card Formatting Principles'
                    ]
                },
                {
                    title: 'Module 05: Accounting Orientation & e-Governance Workflows',
                    summary: 'Starter familiarity with Tally Prime and modern citizen digital services.',
                    topics: [
                        'Accounting Overview: Cash Book, Ledgers & Receipt/Payment Concepts',
                        'Tally Prime Navigation: Company Creation & Basic Voucher Entry Demo',
                        'Online Portal Workflows: Email Attachments, Cloud Drive Sharing & Google Forms',
                        'e-Governance Services Overview, Digital Signatures & Online Safety'
                    ]
                }
            ],
            practicalExercises: [
                'Type a bilingual English/Hindi office notice accurately within timed accuracy targets.',
                'Build an Excel student fee tracker using SUMIF, IF status tags, and Data Validation dropdowns.',
                'Process a passport-size photo grid (4x6 layout) and resize digital application documents in Photoshop.',
                'Execute Mail Merge inside MS Word to produce 20 individualized admit cards from an Excel table.',
                'Configure a sample company and record 10 cash receipt/payment entries in Tally Prime.'
            ],
            projects: [
                'Automated School/Coaching Office Pack: Excel fee register linked to Word Mail-Merged fee slips.',
                'Digital Documentation Kit: Scanned photo compression, PDF merging, and bilingual circular portfolio.'
            ],
            skills: [
                'Advanced MS Word Formatting & Mail Merge',
                'Intermediate MS Excel Reporting & Lookup Functions',
                'English & Hindi Office Typing Readiness',
                'Document Image Sizing & Passport Layout in Photoshop',
                'Basic Accounting Orientation in Tally Prime',
                'e-Governance & Online Portal Execution'
            ],
            careerOpportunities: [
                'Computer & Office Assistant',
                'CSC / Digital Documentation Operator',
                'Bilingual Data Entry Operator',
                'Back-Office Reporting Coordinator'
            ],
            assessment: 'Conducted via Theory Exam, Bilingual Typing Evaluation, MS Office Practical Test, and Portfolio Check.',
            learningOutcomes: [
                'Complete daily office reporting, form typing, and document processing significantly faster than basic DCA trainees.',
                'Automate repetitive mailings and build reliable formula-driven Excel trackers.',
                'Prepare print-safe scanned photos and handle basic Tally bookkeeping orientation confidently.'
            ],
            relatedIds: ['dca', 'adca', 'ccc']
        },

        // =====================================================================
        // 05. O Level – NIELIT O Level Certification Course
        // =====================================================================
        'o-level': {
            introduction: 'Structured preparation aligned directly with the updated NIELIT O Level (Revision 5.1) curriculum. Students train thoroughly across all four theory & lab papers—IT Tools (M1-R5), Web Designing & Publishing (M2-R5), Python Programming (M3-R5), and Internet of Things (M4-R5)—plus PR1-R5 Practical and PJ1-R5 Project preparation. Note: Examination registration and official certification follow NIELIT norms; confirm current center registration and exam filing procedures directly at the academy.',
            objectives: [
                'Build complete conceptual and practical readiness aligned to the NIELIT O Level R5 syllabus.',
                'Master LibreOffice productivity, networking concepts, and digital governance tools (M1-R5).',
                'Design responsive semantic web interfaces with HTML5, CSS3, W3.CSS, JavaScript, and AngularJS (M2-R5).',
                'Develop algorithmic problem-solving skills in Python and NumPy (M3-R5).',
                'Understand IoT architecture, sensors, actuators, and microcontroller logic with C concepts (M4-R5).',
                'Prepare confidently for PR1-R5 Practical examination and complete PJ1-R5 Project documentation.'
            ],
            whatStudentsWillLearn: [
                'M1-R5: Computer & OS fundamentals, LibreOffice Writer, Calc, Impress, Digital Financial Tools, e-Governance & Cyber Security',
                'M2-R5: Web Architecture, HTML5, CSS3, W3.CSS Framework, JavaScript, AngularJS basics & Photo Editor tools',
                'M3-R5: Algorithms, Flowcharts, Python Data Types, Control Structures, Functions, File I/O, Recursion & NumPy',
                'M4-R5: IoT Ecosystem, Sensors, Microcontrollers, Arduino Programming Logic, Protocols & Smart Applications',
                'PR1-R5 Lab Simulation: Timed practical coding and office application problem solving across M1–M4',
                'PJ1-R5 Project Execution: Guided project build, documentation formatting, and viva preparation'
            ],
            prerequisites: '10+2 (12th Pass) or equivalent qualification as applicable per NIELIT eligibility guidelines.',
            modules: [
                {
                    title: 'Module 01 (M1-R5): Information Technology Tools & Network Basics',
                    summary: 'Core computing systems, LibreOffice suite mastery, networking, and digital financial tools.',
                    topics: [
                        'Introduction to Computer, Hardware/Software & IT Gadgets',
                        'Operating Systems for Desktop & Mobile (Windows, Linux/Ubuntu Basics)',
                        'Word Processing with LibreOffice Writer (Formatting, Tables, Mail Merge)',
                        'Spreadsheet Analysis with LibreOffice Calc (Formulas, Functions, Charts)',
                        'Presentations using LibreOffice Impress',
                        'Introduction to Internet, LAN/WAN Topologies, Email & e-Governance',
                        'Digital Financial Tools (UPI, AEPS, POS) & Cyber Security / FutureSkills Overview'
                    ]
                },
                {
                    title: 'Module 02 (M2-R5): Web Designing & Publishing',
                    summary: 'Complete markup, styling, CSS frameworks, client-side scripting, and web graphics.',
                    topics: [
                        'Web Fundamentals: Client-Server Architecture, HTTP, Frontend vs Backend',
                        'HTML5 Structure, Semantic Tags, Forms, Audio/Video & Iframes',
                        'CSS3 Selectors, Box Model, Positioning, Flexbox & Layout Styling',
                        'W3.CSS Responsive Grid, Cards, Navigation & Utility Classes',
                        'JavaScript Programming: Variables, Conditions, Loops, Functions & DOM Events',
                        'AngularJS Concepts: Expressions, Directives, Controllers & Data Binding',
                        'Web Photo Editor Tools & Website Publishing Concepts'
                    ]
                },
                {
                    title: 'Module 03 (M3-R5): Programming & Problem Solving through Python',
                    summary: 'Structured programming principles, algorithms, Python libraries, and file handling.',
                    topics: [
                        'Algorithm Design, Pseudocode & Flowchart Symbol Conventions',
                        'Introduction to Python, Operators, Expressions & Input/Output',
                        'Conditional Execution & Loop Iteration (if-elif-else, for, while)',
                        'Sequence Data Types: Strings, Lists, Tuples, Sets & Dictionaries',
                        'User-Defined Functions, Recursion, Lambda & Scope Rules',
                        'File Processing (Reading, Writing & Appending Text/CSV Files)',
                        'Modules, Built-in Packages & NumPy Array Computation Basics'
                    ]
                },
                {
                    title: 'Module 04 (M4-R5): Internet of Things (IoT)',
                    summary: 'Connected embedded systems, sensors, protocols, and Arduino C logic.',
                    topics: [
                        'Introduction to IoT Architecture, Characteristics & Physical/Logical Design',
                        'Sensors, Actuators, Smart Devices & Microcontroller Fundamentals',
                        'IoT Communication Models & Protocols (HTTP, MQTT, CoAP Overview)',
                        'Introduction to Embedded C & Arduino Programming Structure',
                        'Interfacing LEDs, Switches, Temperature/Ultrasonic Sensors (Conceptual & Lab)',
                        'Security, Cloud Integration, Personality Development & IoT Case Studies'
                    ]
                },
                {
                    title: 'Module 05 (PR1-R5 & PJ1-R5): Practical Lab & Project Preparation',
                    summary: 'Exam-focused lab exercises and complete capstone project creation.',
                    topics: [
                        'M1-R5 Practicals: Document Merge, Calc Formulas & Impress Decks',
                        'M2-R5 Practicals: Responsive HTML5/CSS/JS Validation Tasks',
                        'M3-R5 Practicals: Coding Functions, File Processing & Pattern Scripts in Python',
                        'M4-R5 Practicals: Arduino Pin Logic & Sensor Simulation Exercises',
                        'PJ1-R5 Project Selection, Implementation & Technical Report Preparation'
                    ]
                }
            ],
            practicalExercises: [
                'Create a mail-merged circular in LibreOffice Writer and multi-function sales analysis sheet in LibreOffice Calc.',
                'Build a responsive registration webpage using HTML5, W3.CSS grid columns, and JavaScript input validation.',
                'Write Python scripts solving prime series, palindrome checks, dictionary frequency counting, and file backups.',
                'Simulate sensor-driven threshold alerts (such as smart street lighting or temperature monitoring) using Arduino C logic.',
                'Complete mock PR1-R5 lab sets under structured time tracking.'
            ],
            projects: [
                'M2-R5 Web Portal Project: Multi-page responsive informational website built using HTML5, CSS3, W3.CSS & JavaScript.',
                'PJ1-R5 Capstone Project: Applied Python or Web/IoT utility application accompanied by complete technical synopsis and code walkthrough.'
            ],
            skills: [
                'LibreOffice Productivity (Writer, Calc, Impress)',
                'HTML5, CSS3, W3.CSS, JavaScript & AngularJS',
                'Structured Python Programming & NumPy Basics',
                'IoT Hardware Concepts & Arduino C Logic',
                'Networking, Cyber Security & Digital Services',
                'Technical Project Documentation'
            ],
            careerOpportunities: [
                'IT Support & Office Assistant',
                'Junior Web Designer',
                'Python Coding Trainee',
                'Computer Lab & Technical Operations Assistant',
                'Data Processing & Technical Documentation Staff'
            ],
            assessment: 'Training prepares students for internal academy mock practicals and follows the NIELIT M1-R5 to M4-R5, PR1-R5 Practical, and PJ1-R5 Project syllabus blueprint. External examination scheduling and certification awards are governed strictly by NIELIT norms.',
            learningOutcomes: [
                'Demonstrate practical mastery across office tools, web technologies, Python scripting, and IoT concepts.',
                'Design multi-page responsive web UIs with client-side JavaScript validation.',
                'Solve structured programming challenges cleanly using Python sequences, functions, and files.',
                'Present a documented technical project aligned to PJ1-R5 standards.'
            ],
            relatedIds: ['adca-plus', 'ccc', 'python-programming']
        },

        // =====================================================================
        // 06. CCC – Course on Computer Concepts
        // =====================================================================
        'ccc': {
            introduction: 'Designed strictly around the official 9-chapter Course on Computer Concepts (CCC) syllabus blueprint to build foundational IT literacy, LibreOffice office fluency, safe internet navigation, digital financial transactions, e-Governance access, and FutureSkills/Cyber Security awareness. Note: Sankalp Computer Academy provides structured training aligned with CCC syllabus topics; examination enrollment and certificate issuance are subject to applicable NIELIT rules.',
            objectives: [
                'Familiarize beginners with hardware components, file formats, and GUI operating systems.',
                'Train students thoroughly in LibreOffice Writer, Calc, and Impress per the official curriculum.',
                'Develop practical competence with internet browsers, email etiquette, and online government portals.',
                'Teach safe usage of digital financial tools (UPI, AEPS, Cards, e-Wallets) and fraud prevention.',
                'Introduce essential Cyber Security precautions and FutureSkills technologies.'
            ],
            whatStudentsWillLearn: [
                'Computer basics, hardware/software concepts, and Windows/Linux GUI navigation',
                'LibreOffice Writer document formatting, tables, headers, and Mail Merge',
                'LibreOffice Calc spreadsheet formulas, functions, sorting, and chart generation',
                'LibreOffice Impress slide master, themes, animations, and PDF handouts',
                'Networking, WWW, email protocols, social platforms, and e-Governance portals',
                'Digital payment modes (UPI, USSD, NEFT/RTGS/IMPS), Cyber Security & FutureSkills intro'
            ],
            prerequisites: 'Open to students and learners from any academic background.',
            modules: [
                {
                    title: 'Module 01: Introduction to Computer & Operating System (Ch. 1–2)',
                    summary: 'Computer evolution, hardware devices, IT gadgets, and GUI OS management.',
                    topics: [
                        'Evolution of Computers, IT Gadgets & Applications',
                        'Hardware Components: CPU, Input/Output Devices & Computer Memory',
                        'Software Categories, Open Source vs Proprietary & Mobile Apps',
                        'Operating System Basics (Windows & Linux Desktop Overview)',
                        'Taskbar, Desktop Customization, File/Folder Management & File Extensions'
                    ]
                },
                {
                    title: 'Module 02: Word Processing – LibreOffice Writer (Ch. 3)',
                    summary: 'Document creation, formatting, tables, and automated Mail Merge.',
                    topics: [
                        'Word Processing Basics, Menus, Toolbars & Shortcuts',
                        'Creating, Saving, Protecting & Printing Documents',
                        'Text Styling, Paragraph Formatting, Borders & Page Setup',
                        'Tables Insertion, Cell Splitting/Merging & Header/Footer Setup',
                        'Mail Merge Wizard, Spell Check & Exporting to PDF'
                    ]
                },
                {
                    title: 'Module 03: Spreadsheet – LibreOffice Calc (Ch. 4)',
                    summary: 'Formulas, built-in functions, sorting, and data visualization.',
                    topics: [
                        'Spreadsheet Elements, Cell Referencing & AutoFill',
                        'Basic Arithmetic & Built-in Functions (SUM, AVERAGE, COUNT, MAX, MIN, IF)',
                        'Cell Formatting, Number/Date Styles & Freeze Panes',
                        'Sorting, AutoFilter & Data Validation Intro',
                        'Creating Bar, Column, Line & Pie Charts'
                    ]
                },
                {
                    title: 'Module 04: Presentation – LibreOffice Impress (Ch. 5)',
                    summary: 'Creating engaging slide presentations with graphics and transitions.',
                    topics: [
                        'Creating Presentations from Templates & Blank Layouts',
                        'Adding Text, Shapes, Images, Audio & Video Objects',
                        'Working with Master Slides, Headers & Slide Numbers',
                        'Applying Slide Transitions & Object Animations',
                        'Running Slideshows, Slide Timings & Printing Handouts'
                    ]
                },
                {
                    title: 'Module 05: Internet, Email, e-Governance, Digital Finance & FutureSkills (Ch. 6–9)',
                    summary: 'Web connectivity, digital transactions, online public services, and emerging tech.',
                    topics: [
                        'LAN/MAN/WAN, Internet Concepts, URLs, IP/MAC Basics & Browsers',
                        'Search Engines, Effective Queries, Email Creation, CC/BCC & Netiquette',
                        'e-Governance Services Overview (UMANG, DigiLocker, Passport/PAN Portals)',
                        'Digital Financial Tools: UPI, AEPS, OTP, QR Codes, NEFT, RTGS & IMPS',
                        'Cyber Security Threats (Phishing, Viruses, Social Engineering) & Password Hygiene',
                        'Overview of FutureSkills: IoT, Cloud Computing, Big Data, AI, RPA & Blockchain'
                    ]
                }
            ],
            practicalExercises: [
                'Configure system settings, organize practice directories, and inspect file types in OS.',
                'Draft an official application and execute Mail Merge in LibreOffice Writer.',
                'Build a household monthly expense calculator in LibreOffice Calc using SUM, MAX, and charts.',
                'Prepare a 5-slide awareness deck on Digital Hygiene in LibreOffice Impress.',
                'Practice drafting formal emails with CC/BCC, clear subjects, and safe attachment verification.'
            ],
            projects: [
                'Digital Literacy Workbook: Formatted Writer notice, Calc budget table, and Impress summary presentation.',
                'e-Governance & Safety Guide: Student checklist demonstrating DigiLocker, UPI safety rules, and phishing checks.'
            ],
            skills: [
                'LibreOffice Writer Document Production',
                'LibreOffice Calc Spreadsheet Calculations',
                'LibreOffice Impress Slide Decks',
                'Email Communication & Web Search',
                'Digital Payments & e-Governance Awareness',
                'Cyber Hygiene & FutureSkills Literacy'
            ],
            careerOpportunities: [
                'Office & Clerical Support Preparation',
                'Data Entry & Computer Operator Trainee',
                'Digital Citizen Center Assistant',
                'General Workplace Computer Literacy'
            ],
            assessment: 'Structured chapter-wise MCQ practice quizzes, LibreOffice computer lab practical tasks, and readiness evaluation aligned with CCC syllabus guidelines.',
            learningOutcomes: [
                'Use LibreOffice Writer, Calc, and Impress efficiently for standard paperwork and calculations.',
                'Communicate formally over email and navigate e-Governance platforms safely.',
                'Execute digital financial transactions responsibly while guarding against online scams.'
            ],
            relatedIds: ['dca', 'o-level', 'dca-plus']
        },

        // =====================================================================
        // 07. DFA – Diploma in Financial Accounting
        // =====================================================================
        'dfa': {
            introduction: 'The Diploma in Financial Accounting (DFA) is a focused 6-month practical program tailored for learners wanting strong day-to-day computer operations paired directly with commercial bookkeeping, ledger maintenance, inventory management, and GST invoicing inside Tally Prime.',
            objectives: [
                'Build dependable Windows, MS Word, Excel, and PowerPoint skills for office financial records.',
                'Explain core accounting rules, journal entries, and double-entry bookkeeping clearly.',
                'Configure businesses, ledgers, groups, and stock units in Tally Prime.',
                'Record sales, purchases, cash, and bank vouchers including basic GST invoice output.',
                'Review Day Books, Trial Balances, Profit & Loss accounts, and Balance Sheets accurately.'
            ],
            whatStudentsWillLearn: [
                'Computer basics, Windows file handling, and internet banking awareness',
                'MS Word invoice letters, MS Excel bookkeeping tables, and PowerPoint summaries',
                'Accounting Principles: Real, Personal & Nominal Accounts with Golden Rules',
                'Tally Prime company creation, charts of accounts, and voucher classes',
                'Inventory management: Stock Groups, Units of Measure & Stock Items',
                'GST tax ledgers (CGST/SGST/IGST), GST billing, and core financial reports'
            ],
            prerequisites: '10th or 12th pass; suitable for commerce and non-commerce beginners.',
            modules: [
                {
                    title: 'Module 01: Computer Operations & Windows Basics',
                    summary: 'Practical digital foundation for working smoothly in office accounts departments.',
                    topics: [
                        'Computer Fundamentals, Keyboard Numeric Keypad Speed & Memory Concepts',
                        'Windows Desktop, Explorer Directories, Notepad & WordPad',
                        'MS Paint, Simple Printing Controls & Basic DOS Orientation',
                        'Internet Navigation, PDF Statements & Formal Accounting Emails'
                    ]
                },
                {
                    title: 'Module 02: MS Office Suite for Accounting Records',
                    summary: 'Supporting financial documentation with Word, Excel, and PowerPoint.',
                    topics: [
                        'MS Word: Vendor Letters, Quotation Formats & Tables',
                        'MS Excel: Accounting Worksheets, Totals, Percentages & Conditional Flags',
                        'Excel Bank Statement Cleanup, Simple Charts & Print Scaling',
                        'MS PowerPoint: Concise Financial & Monthly Summary Slides'
                    ]
                },
                {
                    title: 'Module 03: Financial Accounting Concepts & Manual-to-Digital Bridge',
                    summary: 'Foundational accounting terminology needed to avoid Tally posting errors.',
                    topics: [
                        'Accounting Concepts: Assets, Liabilities, Capital, Income & Expenses',
                        'Three Types of Accounts & Golden Rules of Debit and Credit',
                        'Source Documents: Invoices, Vouchers, Receipts & Debit/Credit Notes',
                        'Journalizing Transactions, Trial Balance & Final Accounts Concept'
                    ]
                },
                {
                    title: 'Module 04: Tally Prime Core Accounting & Inventory',
                    summary: 'Hands-on mastery of everyday bookkeeping entries in Tally Prime.',
                    topics: [
                        'Tally Prime Workspace, Company Creation & Financial Year Settings',
                        'Understanding Predefined Groups & Creating/Altering Ledgers',
                        'Day-to-Day Vouchers: Contra (F4), Payment (F5), Receipt (F6), Journal (F7)',
                        'Purchase (F9) & Sales (F8) Vouchers with Party Ledgers',
                        'Stock Groups, Categories, Units of Measure & Stock Valuation Reports'
                    ]
                },
                {
                    title: 'Module 05: Basic GST Invoicing & Financial Statements',
                    summary: 'Generating GST-compliant invoices and standard closing reports.',
                    topics: [
                        'Enabling GST Features inside Tally Prime & HSN/SAC Entry Basics',
                        'Creating CGST, SGST & IGST Tax Ledgers',
                        'Recording Local vs Interstate Taxable Sales Invoices & Printing Bills',
                        'Inspecting Day Book, Cash/Bank Book, Trial Balance, P&L & Balance Sheet',
                        'Company Data Backup & Restore Safety Practices'
                    ]
                }
            ],
            practicalExercises: [
                'Post 20 real-world opening balances and cash/bank journal transactions accurately.',
                'Create a retail store inventory catalog with 10 stock items across dual units (Box/Piece).',
                'Generate printable GST tax invoices for both intra-state and inter-state customers.',
                'Cross-verify Tally Day Book and Trial Balance totals against an Excel cash sheet.'
            ],
            projects: [
                'Traders Bookkeeping Simulation: Full 1-month set of purchases, sales, expenses, stock checks, and closing Trial Balance.',
                'Billing & Ledger Pack: Printed GST invoices plus Excel summary of party receivables.'
            ],
            skills: [
                'Double-Entry Accounting Logic',
                'Tally Prime Voucher & Ledger Management',
                'Inventory Stock Setup & Valuation',
                'GST Billing Setup & Invoice Printing',
                'MS Excel Bookkeeping Worksheets',
                'Trial Balance & P&L Interpretation'
            ],
            careerOpportunities: [
                'Junior Accounts Assistant',
                'Tally Billing & Invoice Operator',
                'Store Inventory & Stock Clerk',
                'Back-Office Accounts Coordinator'
            ],
            assessment: 'Includes Accounting Theory Evaluation, Tally Prime Lab Practical Test, and Simulated Store Accounting Project.',
            learningOutcomes: [
                'Set up business books cleanly in Tally Prime without misclassifying ledger groups.',
                'Manage purchase, sales, cash, bank, and stock movement vouchers accurately.',
                'Produce GST-ready printed invoices and extract clean Trial Balance & P&L summaries.'
            ],
            relatedIds: ['adfa', 'tally-prime', 'financial-accounting-taxation']
        },

        // =====================================================================
        // 08. ADFA – Advanced Diploma in Financial Accounting
        // =====================================================================
        'adfa': {
            introduction: 'Unlike the 6-month DFA course focused on core entry-level Tally and MS Office, the 12-month Advanced Diploma in Financial Accounting (ADFA) develops full-spectrum financial accounting capability across GST/TDS/TCS/Payroll/BRS in Tally Prime, Advance Excel financial automation, Cyber Security hygiene, and starter technical coding (HTML, CSS, JavaScript & Python basics).',
            objectives: [
                'Master foundational computer systems alongside advanced MS Office reporting tools.',
                'Execute complete commercial accounting, multi-tax GST/TDS/TCS, payroll, and bank reconciliation in Tally Prime.',
                'Automate complex accounting summaries, tax sheets, and reconciliations in Advance MS Excel.',
                'Apply Cyber Security and FutureSkills practices to protect financial records.',
                'Build introductory web and Python scripting awareness for modern tech-enabled business roles.'
            ],
            whatStudentsWillLearn: [
                'Full computer fundamentals, Windows OS, DOS basics, and secure system management',
                'Advanced MS Office reporting including complex Excel formulas, Pivot Tables & lookups',
                'Comprehensive Tally Prime: GST returns data prep, TDS, TCS, Payroll, Cost Centres & Banking BRS',
                'Multi-godown inventory control, batch/expiry tracking & debit/credit note adjustments',
                'Cyber Security fundamentals, digital finance safety & FutureSkills orientation',
                'Front-end web basics (HTML5, CSS3, JavaScript) and Python scripting introduction'
            ],
            prerequisites: '12th pass or commerce/accounting learners seeking deeper technical & financial training.',
            modules: [
                {
                    title: 'Module 01: Computer Fundamentals, OS & FutureSkills Awareness',
                    summary: 'Core system fluency, digital file management, and cyber defense.',
                    topics: [
                        'Computer Fundamentals, Architecture, Hardware & Storage',
                        'Windows Explorer Management, Control Panel & DOS Utilities',
                        'WordPad, Notepad, Paint & PDF Archiving Best Practices',
                        'Introduction to FutureSkills & Cloud Record Backups',
                        'Introduction to Cyber Security: Phishing, Ransomware & Password Safety'
                    ]
                },
                {
                    title: 'Module 02: MS Office & Advance Excel for Accounting',
                    summary: 'Producing official financial documents, slide reports, and dynamic Excel models.',
                    topics: [
                        'MS Word: Agreements, Audit Letters, Tables & Bulk Mail Merge',
                        'MS PowerPoint: Board-Ready Quarterly Financial Review Slides',
                        'MS Excel: VLOOKUP, XLOOKUP/INDEX-MATCH, SUMIFS & Nested IF Rules',
                        'Pivot Tables, Data Cleaning & Party Outstanding Aging Reports'
                    ]
                },
                {
                    title: 'Module 03: Tally Prime Complete Accounting & Inventory Control',
                    summary: 'Enterprise-ready accounting configurations, cost centers, and order cycles.',
                    topics: [
                        'Company Configuration, Security Control & Tally Audit Checks',
                        'Purchase Order, Receipt Note, Rejection In/Out & Sales Order Processing',
                        'Multi-Godown Transfers, Batch-Wise Details & Price Levels',
                        'Cost Centres, Cost Categories & Budget Control Analysis',
                        'Bank Reconciliation Statements (BRS), Cheque Printing & Interest Calculation'
                    ]
                },
                {
                    title: 'Module 04: Statutory Taxation (GST, TDS, TCS) & Payroll',
                    summary: 'Practical compliance entries and employee salary computations inside Tally Prime.',
                    topics: [
                        'Comprehensive GST Setup: Regular vs Composition, HSN/SAC & Tax Slabs',
                        'GSTR-1, GSTR-2B Matching Concepts & GSTR-3B Summary Inspection',
                        'TDS Deduction Flows, Nature of Payment Ledgers & Challan Reconciliation',
                        'TCS Applicability & Accounting Entry Workflows',
                        'Payroll Masters: Attendance, Pay Heads (Basic, HRA, PF/ESI Concepts) & Pay Slips'
                    ]
                },
                {
                    title: 'Module 05: Web Technology & Python Foundations for Tech-Accounts Roles',
                    summary: 'Versatile starter coding skills complementing modern accounting offices.',
                    topics: [
                        'HTML5 Page Structure, Invoice Views & Financial Data Tables',
                        'CSS3 Styling Rules for Clean Responsive Web Pages',
                        'JavaScript Interaction Basics (Calculator & Validation Scripts)',
                        'Introduction to Python: Variables, Conditionals, Loops & Simple CSV Calculation'
                    ]
                }
            ],
            practicalExercises: [
                'Reconcile a 30-entry mock bank statement against Tally Prime Cash/Bank Book via BRS.',
                'Configure a 5-employee payroll structure generating monthly salary pay slips with deduction breakdowns.',
                'Audit intra-state, interstate, and exempt supplies in Tally and validate against GSTR-1/3B reports.',
                'Build an Excel Accounts Receivable Aging workbook using SUMIFS and Pivot Tables.',
                'Create a static HTML/CSS/JavaScript EMI/GST calculator utility and write a starter Python expense script.'
            ],
            projects: [
                'Complete Corporate Accounts Simulation: Multi-godown company setup with GST, TDS entries, payroll run, and reconciled Final Accounts.',
                'Excel + Tally MIS Dashboard: Linked sales/tax tracker with visual charts and party outstanding summary.'
            ],
            skills: [
                'Full Tally Prime (GST, TDS, TCS, Payroll, Cost Centres, BRS)',
                'Advance Excel Reporting, Lookups & Pivot Dashboards',
                'MS Office Documentation & Presentations',
                'Cyber Security & Data Backup Governance',
                'HTML5, CSS3 & Starter JavaScript Web Pages',
                'Python Coding Introduction'
            ],
            careerOpportunities: [
                'Accounts & GST Executive',
                'Tally Prime & MIS Coordinator',
                'Payroll & Back-Office Accounts Assistant',
                'Office Automation & Tech Accounts Support'
            ],
            assessment: 'Conducted via Periodic Theory Assessments, Advanced Accounting & Excel Lab Practicals, and Comprehensive Corporate Accounts Project Evaluation.',
            learningOutcomes: [
                'Independently manage full-cycle accounting books including statutory tax entries and bank reconciliations.',
                'Deliver clean MIS reports and debtor/creditor aging analyses using Advance Excel.',
                'Protect sensitive accounting databases while applying foundational web and Python scripting literacy.'
            ],
            relatedIds: ['dfa', 'advanced-computerized-accounting', 'financial-accounting-taxation']
        },

        // =====================================================================
        // 09. Tally Prime – Computerized Accounting & GST
        // =====================================================================
        'tally-prime': {
            introduction: 'A focused, intensive specialist course dedicated completely to computerized bookkeeping, inventory control, GST compliance, TDS/TCS, payroll, job costing, and banking reconciliation inside Tally Prime—ideal for commerce students, business owners, and job seekers who already know basic computer use.',
            objectives: [
                'Translate Golden Rules of Accounting seamlessly into clean Tally Prime charts of accounts.',
                'Handle purchase/sales orders, batch/godown inventory, and job costing workflows.',
                'Generate GST invoices, credit/debit notes, and exportable return reports accurately.',
                'Configure TDS, TCS, payroll masters, and monthly bank reconciliation checks.',
                'Manage Tally Vault, user security levels, backups, and year-end books closure.'
            ],
            whatStudentsWillLearn: [
                'Accounting Foundations: Golden Rules, Double-Entry, Ledgers & Primary Groups',
                'Voucher Workflows: Contra, Payment, Receipt, Journal, Sales, Purchase & Memo Vouchers',
                'Inventory Control: Units, Godowns, Batches, Price Lists & Job Costing',
                'GST Architecture: Tax Slabs, Reverse Charge Overview, E-Way Bill Prep & Return Reports',
                'Direct Tax & Payroll: TDS Sections, TCS Setup, Attendance & Salary Pay Slips',
                'Financial Controls: Bank Reconciliation (BRS), Tally Security Vault & Year-End Split'
            ],
            prerequisites: '10th / 12th pass with basic Windows operation familiarity.',
            modules: [
                {
                    title: 'Module 01: Accounting Rules & Tally Prime Architecture',
                    summary: 'Setting up compliant business books from first principles.',
                    topics: [
                        'Introduction to Accounting & Golden Rules (Real, Personal, Nominal)',
                        'Navigating Tally Prime: Go To Bar, Alt/Ctrl Shortcuts & Company Creation',
                        'Chart of Accounts: Understanding 28 Predefined Groups & Sub-Groups',
                        'Ledger Creation, Opening Balances & Voucher Configuration'
                    ]
                },
                {
                    title: 'Module 02: Core Vouchers & Inventory Management',
                    summary: 'Recording transactions alongside accurate stock tracking and costing.',
                    topics: [
                        'Payment, Receipt, Contra & Journal Adjustment Entries',
                        'Sales & Purchase Vouchers with Multiple Tax & Discount Columns',
                        'Debit Notes, Credit Notes & Order Processing Cycle',
                        'Inventory Setup: Stock Groups, Categories, Multiple Godowns & Stock Transfers',
                        'Job Costing, Bill of Materials (BOM) & Reorder Levels'
                    ]
                },
                {
                    title: 'Module 03: Complete GST Workflows & Reporting',
                    summary: 'Configuring GST items, billing accurately, and reviewing GST reports.',
                    topics: [
                        'GST Activation, Registration Types & HSN/SAC Classification',
                        'CGST, SGST, IGST Tax Ledgers & Multi-Rate Invoices',
                        'Handling Exempt, Zero-Rated & Composition Transactions Overview',
                        'Generating E-Invoice / E-Way Bill JSON Concepts & Invoice Printing',
                        'Checking GSTR-1, GSTR-2B Reconciliation & GSTR-3B Exception Resolution'
                    ]
                },
                {
                    title: 'Module 04: TDS, TCS, Payroll & Bank Reconciliation',
                    summary: 'Managing statutory deductions, employee salaries, and financial controls.',
                    topics: [
                        'TDS Activation, Nature of Payments, Threshold Exemption & Deduction Entries',
                        'TCS Collection Workflows & Payment Challan Tracking',
                        'Payroll Setup: Employee Groups, Attendance Types, Pay Heads & Salary Vouchers',
                        'Bank Reconciliation Statement (BRS) Matching & Cheque Management',
                        'Final Financial Reports (Trial Balance, P&L, Balance Sheet) & Security Backups'
                    ]
                }
            ],
            practicalExercises: [
                'Set up a trading business with 12 inventory items across 2 godowns and record full purchase-to-sale order flow.',
                'Configure mixed GST invoice items (5%, 12%, 18%) and inspect GSTR-1 & GSTR-3B summaries for mismatches.',
                'Post contractor service invoices with TDS deductions and verify payable tax ledgers.',
                'Process monthly attendance and payroll pay slips for a 6-member staff roster.',
                'Complete an end-of-month Bank Reconciliation Statement matching bank passbook entries.'
            ],
            projects: [
                'GST Retail & Wholesale Ledger Project: Full quarter simulation covering inventory, GST invoices, credit notes, and return summary.',
                'Service Agency Accounts Pack: TDS tracking, payroll pay slips, and reconciled Final Accounts.'
            ],
            skills: [
                'Accounting Principles & Voucher Posting',
                'Multi-Godown Inventory & Job Costing',
                'GST Billing & GSTR Error Resolution',
                'TDS & TCS Compliance Entry',
                'Payroll Processing & Salary Slips',
                'Bank Reconciliation & Audit Controls'
            ],
            careerOpportunities: [
                'Tally Prime Accounts Operator',
                'GST Billing & Invoice Executive',
                'Inventory & Godown Coordinator',
                'Payroll & Accounts Clerk'
            ],
            assessment: 'Practical Computerized Bookkeeping Exam, GST Exception Troubleshooting Test, and Live Ledger Case Study.',
            learningOutcomes: [
                'Maintain error-free digital ledgers, vouchers, and inventory stocks inside Tally Prime.',
                'Produce GST, TDS, and payroll entries confidently with clean audit-ready reports.',
                'Inspect GSTR reports to catch missing HSNs, mismatched taxes, or voucher errors before filing.'
            ],
            relatedIds: ['advanced-computerized-accounting', 'financial-accounting-taxation', 'dfa']
        },

        // =====================================================================
        // 10. Advanced Computerized Accounting
        // =====================================================================
        'advanced-computerized-accounting': {
            introduction: 'Designed for learners stepping beyond routine bookkeeping into modern financial operations: combining multi-branch Tally Prime management (Cost Centres, Manufacturing BOM, Credit Limits, Budgets) with Advance Excel MIS analysis, Pivot Dashboards, XLOOKUP/Power Query reconciliations, and automated audit checks.',
            objectives: [
                'Configure enterprise accounting controls including Cost Centres, Budgets, Scenarios, and Price Levels in Tally.',
                'Automate multi-sheet financial reconciliations using Advance MS Excel lookup and logical formulas.',
                'Transform raw accounting exports into clear interactive MIS Pivot Tables and visual KPI dashboards.',
                'Perform automated GST portal vs Books ITC matching and vendor outstanding aging analysis.',
                'Establish secure audit trails, user role permissions, and financial backup workflows.'
            ],
            whatStudentsWillLearn: [
                'Tally Cost Centres, Profit Center Tracking, Budgets & Multi-Currency Basics',
                'Manufacturing Journals, Bill of Materials (BOM) & Interest Calculations',
                'Advance Excel Formulas: XLOOKUP, INDEX-MATCH, SUMIFS, Text/Date Cleaning',
                'Interactive Pivot Tables, Slicers, Dashboards & Power Query Basics',
                'Books vs GSTR-2B ITC Reconciliation Worksheets & Debtor Aging Models',
                'Voucher Security Controls, Tally Audit & Scenario Forecasting'
            ],
            prerequisites: 'Foundational familiarity with Tally Prime or basic accounting principles and MS Excel.',
            modules: [
                {
                    title: 'Module 01: Enterprise Accounting Controls in Tally Prime',
                    summary: 'Multi-department cost tracking, manufacturing journals, and credit governance.',
                    topics: [
                        'Configuring Cost Categories & Cost Centres for Branch/Project Profitability',
                        'Budget Allocation, Variance Tracking & Cash Flow Projections',
                        'Bill of Materials (BOM) & Manufacturing Stock Journal Entries',
                        'Multi-Currency Setup, Exchange Gain/Loss & Credit Limit Controls',
                        'Multi-Price Lists (Retail, Wholesale, Dealer) & Interest Calculations'
                    ]
                },
                {
                    title: 'Module 02: Advance Excel Functions for Financial Operations',
                    summary: 'Replacing manual arithmetic with reliable formula-driven financial templates.',
                    topics: [
                        'Data Standardization: TRIM, CLEAN, Text-to-Columns & Date Parsing',
                        'Dynamic Lookups: VLOOKUP, HLOOKUP, XLOOKUP & INDEX-MATCH',
                        'Multi-Condition Aggregations: SUMIFS, COUNTIFS, AVERAGEIFS & IFERROR',
                        'Logical Nested Tests for Overdue Bills & Tax Bracket Automation',
                        'Data Validation Dropdowns & Protected Formula Worksheets'
                    ]
                },
                {
                    title: 'Module 03: Excel Pivot Dashboards, What-If & Power Query',
                    summary: 'Turning large voucher exports into executive management reports.',
                    topics: [
                        'Cleaning & Combining Multiple Monthly CSV/Excel Voucher Exports',
                        'Introductory Power Query Transformations & Appending Sheets',
                        'Pivot Tables, Calculated Fields, Timelines & Interactive Slicers',
                        'What-If Modeling (Goal Seek & Scenario Manager) for Profit Planning',
                        'Introductory Macro Concepts for Repetitive Formatting'
                    ]
                },
                {
                    title: 'Module 04: Reconciliations, ITC Audits & Data Governance',
                    summary: 'Matching accounting records cleanly against external bank and tax registers.',
                    topics: [
                        'Automated Two-List Bank & Ledger Matching in Excel',
                        'Books Purchase Register vs GSTR-2B ITC Reconciliation Concepts',
                        'Accounts Receivable / Payable Aging Analysis (0–30, 31–60, 60+ Days)',
                        'Tally Role-Based Access Controls, Security Levels & Backup Verification'
                    ]
                }
            ],
            practicalExercises: [
                'Set up 3 department Cost Centres in Tally Prime and generate a branch profitability breakdown.',
                'Reconcile a 100-row sample Books Purchase Register against mock GSTR-2B CSV rows using XLOOKUP/COUNTIF.',
                'Build a manufacturing BOM journal transforming raw components into finished units with stock cost valuation.',
                'Design a single-screen Monthly Executive MIS Dashboard featuring Pivot Charts and Aging Slicers.'
            ],
            projects: [
                'Automated Reconciliation Suite: Excel template flagging missing invoices, tax mismatches, and duplicate entries.',
                'Multi-Branch Financial Pack: Combined Tally Cost Centre reports paired with interactive Excel MIS KPI workbook.'
            ],
            skills: [
                'Cost Centres, Budgets & Manufacturing BOM in Tally',
                'Advance Excel Lookups (XLOOKUP / INDEX-MATCH)',
                'MIS Pivot Dashboards & Power Query Basics',
                'GST Books vs Portal ITC Matching Concepts',
                'Debtor/Creditor Aging & Cash Flow Models',
                'Accounting Data Security & Audit Trails'
            ],
            careerOpportunities: [
                'Senior Accounts & MIS Executive',
                'Reconciliation & Audit Support Analyst',
                'Operations & Billing Reporting Coordinator',
                'Tally & Excel Financial Administrator'
            ],
            assessment: 'Practical Reconciliation Test, MIS Dashboard Build Evaluation, and Advanced Tally Enterprise Scenario Exam.',
            learningOutcomes: [
                'Reconcile large transaction registers against bank and GST summaries rapidly using Excel lookup models.',
                'Track profitability across branches, projects, and manufacturing batches with accuracy.',
                'Present complex monthly financial metrics cleanly via executive dashboards.'
            ],
            relatedIds: ['tally-prime', 'financial-accounting-taxation', 'adfa']
        }
    });
})(window);
