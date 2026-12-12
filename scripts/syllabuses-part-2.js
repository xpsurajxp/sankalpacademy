/**
 * Sankalp Computer Academy — Detailed Curriculum & Syllabus Registry (Part 2: Courses 11–20)
 * Categories 02 (Course 11), 03 (AutoCAD), 04 (Programming 13–17), 05 (Web Design), 06 (Digital Marketing), 07 (Graphic Designing)
 */
(function (global) {
    const registry = global.COURSE_SYLLABUSES = global.COURSE_SYLLABUSES || {};

    Object.assign(registry, {
        // =====================================================================
        // 11. Financial Accounting & Taxation
        // =====================================================================
        'financial-accounting-taxation': {
            introduction: 'Focused training combining core financial accounting standards (Final Accounts with adjustments, Depreciation, Ratio Overview) with practical Indian direct and indirect taxation concepts—covering GST registration, HSN/SAC rules, GSTR return concepts, Input Tax Credit (ITC), TDS sections, and Income Tax basics.',
            objectives: [
                'Prepare accurate Trading Accounts, Profit & Loss Statements, and Balance Sheets with year-end adjustments.',
                'Apply accounting concepts for depreciation, accruals, provisions, and capital vs revenue expenditures.',
                'Understand GST architecture including CGST, SGST, IGST, Reverse Charge (RCM), and ITC eligibility concepts.',
                'Structure data cleanly for GST summary sheets (GSTR-1 / GSTR-3B) and quarterly TDS payment compliance.',
                'Learn Income Tax five heads of income, deductions overview, and statutory document archiving.'
            ],
            whatStudentsWillLearn: [
                'Accounting Standards basics, Final Accounts preparation & closing adjustments',
                'GST structure: Tax slabs, Supply concepts, E-Way Bill rules & Input Tax Credit (ITC)',
                'GSTR-1 Sales Summary, GSTR-2B Matching & GSTR-3B Offset concepts',
                'Direct Taxes: Five Heads of Income & basic Slab/Deduction structure overview',
                'TDS Calculation, Thresholds, Deduction Rates (194C/194J/194I) & Challan tracking',
                'Tally & Excel integration for tax audit readiness and compliance documentation'
            ],
            prerequisites: '12th pass or commerce learners familiar with basic spreadsheets and bookkeeping terms.',
            modules: [
                {
                    title: 'Module 01: Core Financial Accounting & Final Accounts',
                    summary: 'Preparing complete closing financial statements with year-end adjustments.',
                    topics: [
                        'Accounting Concepts, Capital vs Revenue Items & Accrual Basis',
                        'Rectification of Errors & Trial Balance Verification',
                        'Depreciation Methods (SLM vs WDV Concepts)',
                        'Year-End Adjustments: Outstanding Expenses, Prepaid Items & Closing Stock',
                        'Preparing Trading Account, Profit & Loss Statement & Balance Sheet'
                    ]
                },
                {
                    title: 'Module 02: Goods & Services Tax (GST) Framework & Invoicing',
                    summary: 'Practical indirect tax structure, HSN/SAC classification, and ITC eligibility.',
                    topics: [
                        'GST Overview: Intra-State (CGST/SGST) vs Inter-State (IGST) Supply Rules',
                        'Regular Dealer vs Composition Scheme Threshold Concepts',
                        'Tax Invoice Rules, Debit/Credit Notes & E-Way Bill Generation Concepts',
                        'Input Tax Credit (ITC) Set-off Priority Rules & Blocked Credit Overview',
                        'Reverse Charge Mechanism (RCM) Scenarios in Business Accounting'
                    ]
                },
                {
                    title: 'Module 03: GST Return Working Sheets & Reconciliations',
                    summary: 'Preparing clean tax registers and spotting return discrepancies before filing.',
                    topics: [
                        'Structuring B2B, B2C, Exempt & Export Sales Data for GSTR-1 Concepts',
                        'Purchase Register Matching against GSTR-2B Statements',
                        'Computing Monthly Net GST Liability & Cash/Credit Ledger Offsets (GSTR-3B)',
                        'Annual Return Summary Overview & Supporting Tax Documentation'
                    ]
                },
                {
                    title: 'Module 04: Income Tax Basics, TDS & Compliance Recordkeeping',
                    summary: 'Practical introduction to Indian direct tax concepts and statutory registers.',
                    topics: [
                        'Income Tax Terminology: Assessment Year, Financial Year, PAN & Assessee',
                        'Overview of Five Heads of Income (Salary, House Property, Business/Profession, Gains, Other)',
                        'Chapter VI-A Deductions Overview & Old vs New Tax Regime Comparison Concepts',
                        'TDS Applicability: Sections 192, 194C, 194I & 194J Deduction Calculations',
                        'Managing Monthly Tax Challan Records, Form 26AS / AIS Reconciliation Awareness'
                    ]
                }
            ],
            practicalExercises: [
                'Draft a complete Profit & Loss account and Balance Sheet from an unadjusted Trial Balance with 6 year-end adjustments.',
                'Compute monthly GST net payable tax applying IGST/CGST/SGST ITC set-off order cleanly.',
                'Prepare a sample GSTR-1 invoice breakup Excel sheet (B2B, B2C Small, B2C Large, HSN Summary).',
                'Calculate monthly contractor (194C) and professional fee (194J) TDS deductions with due-date tracking.'
            ],
            projects: [
                'Annual Business Closing Book: Final Accounts workbook complete with Depreciation schedule and closing Balance Sheet.',
                'Tax Working Paper Bundle: Monthly GST computation sheet paired with TDS deduction schedule.'
            ],
            skills: [
                'Final Accounts & Adjustment Entries',
                'GST Computation & ITC Set-off Rules',
                'GSTR Data Preparation & Matching',
                'TDS Section Calculation & Recordkeeping',
                'Income Tax Framework Literacy',
                'Audit & Compliance Working Papers'
            ],
            careerOpportunities: [
                'Taxation & Compliance Assistant',
                'Junior GST Billing & Returns Coordinator',
                'Accounts & Audit Firm Trainee',
                'Commercial Bookkeeping Executive'
            ],
            assessment: 'Includes Accounting Final Accounts Practical, Tax Liability Computation Exam, and Working Paper Project Review.',
            learningOutcomes: [
                'Construct accurate closing financial statements with standard adjustment entries.',
                'Compute GST liability, apply ITC priority rules cleanly, and verify tax working papers.',
                'Track TDS deductions and organize tax records methodically for CA/audit reviews.'
            ],
            relatedIds: ['tally-prime', 'advanced-computerized-accounting', 'adfa']
        },

        // =====================================================================
        // 12. AutoCAD – Computer-Aided Design and Drafting
        // =====================================================================
        'autocad': {
            introduction: 'Precision technical drafting and design training in AutoCAD tailored for civil, architectural, interior, electrical, and mechanical learners—teaching coordinate accuracy, industry drawing layers, reusable blocks, annotation standards, orthographic/isometric views, 3D modeling basics, and clean scale plotting.',
            objectives: [
                'Configure AutoCAD workspaces, drawing units (mm/feet-inches), limits, and precision object snaps.',
                'Draft clean 2D technical, mechanical, and residential floor plans using draw and modify tools.',
                'Standardize drawings using Layers, Blocks, Dynamic Attributes, and Hatch patterns.',
                'Apply architectural/engineering Dimension Styles, Leaders, and Orthographic Projections.',
                'Explore 3D basic solid modeling and configure Paper Space viewports for scale PDF plotting.'
            ],
            whatStudentsWillLearn: [
                'AutoCAD Ribbon workspace, Absolute, Relative Rectangular & Polar Coordinate inputs',
                'Draw & Modify toolsets: Line, Polyline, Arc, Circle, Offset, Trim, Extend, Array, Mirror, Fillet',
                'Object Snaps (OSNAP), Polar Tracking, Ortho Mode & Grips',
                'Layer properties, Lineweights, Colors, Blocks (WBLOCK) & DesignCenter assets',
                '2D Architectural residential floor plans, elevations & mechanical part drawings',
                'Isometric drafting, 3D Solid Primitives (Extrude/Presspull), Layout Viewports & PDF Plotting'
            ],
            prerequisites: '10th / 12th pass or ITI/Diploma/Engineering learners interested in drafting and design.',
            modules: [
                {
                    title: 'Module 01: CAD Fundamentals, Units & Coordinate Drafting',
                    summary: 'Precision geometry setup, navigation shortcuts, and coordinate systems.',
                    topics: [
                        'Introduction to Computer-Aided Design & AutoCAD Interface',
                        'Setting Drawing Units (Metric mm/cm vs Architectural Feet/Inches) & Limits',
                        'Absolute, Relative Rectangular (@X,Y) & Relative Polar (@Dist<Angle) Coordinates',
                        'Grid, Snap, Ortho Mode, Dynamic Input & Object Snap (OSNAP) Tracking',
                        'Zoom, Pan & Selection Methods (Window vs Crossing Selection)'
                    ]
                },
                {
                    title: 'Module 02: 2D Draw & Modify Command Mastery',
                    summary: 'Rapid creation and editing of precise engineering and architectural geometry.',
                    topics: [
                        'Draw Commands: Line, Polyline, Circle, Arc, Rectangle, Polygon & Ellipse',
                        'Modify Commands: Move, Copy, Rotate, Scale, Stretch & Mirror',
                        'Editing Precision: Offset, Trim, Extend, Fillet, Chamfer & Break',
                        'Rectangular, Polar & Path Arrays for Repeated Structural Features',
                        'Inquiry Tools: Measuring Distance, Radius, Area & List Properties'
                    ]
                },
                {
                    title: 'Module 03: Layers, Blocks, Hatches & Annotation Standards',
                    summary: 'Organizing professional multi-discipline CAD sheets cleanly.',
                    topics: [
                        'Layer Management: Wall, Door, Furniture, Dimension & Electrical Layers',
                        'Lineweights, Linetypes, Transparency & Layer Freeze/Lock States',
                        'Creating Reusable Blocks, Attributes, WBLOCK & External References (XREF Intro)',
                        'Hatch Patterns, Gradients & Section Material Fills',
                        'Single-Line/Multiline Text & Linear/Aligned/Radial Dimension Styles'
                    ]
                },
                {
                    title: 'Module 04: Residential Floor Plans, Orthographic & Isometric Views',
                    summary: 'Drafting real-world architectural plans and technical views.',
                    topics: [
                        'Residential Floor Plan Drafting: Wall Offsets, Door/Window Openings & Staircases',
                        'Furniture Placement, Kitchen/Bath Fixtures & Room Area Tagging',
                        'Architectural Elevation & Cross-Section Projection Concepts',
                        'Mechanical Part Orthographic Views (Top, Front & Side)',
                        'Isometric Drafting Plane Switching (Isoplane Top, Left, Right)'
                    ]
                },
                {
                    title: 'Module 05: Intro to 3D Modeling, Layouts & Plotting',
                    summary: 'Converting 2D drawings into basic 3D solids and print-ready sheets.',
                    topics: [
                        'Introduction to 3D Workspace, ViewCube & Visual Styles',
                        '3D Modeling Commands: Extrude, Revolve, Presspull & Boolean Union/Subtract',
                        'Model Space vs Paper Space Layout Tabs & Scaled Viewports',
                        'Title Block Setup, Plot Style Tables (CTB Monochrome) & Export to Vector PDF'
                    ]
                }
            ],
            practicalExercises: [
                'Draft mechanical geometric brackets using relative polar coordinates, fillets, and polar arrays.',
                'Create a layered block library containing standard doors, windows, beds, and sanitary fixtures.',
                'Prepare a dimensioned 2BHK residential floor plan with hatching and labeled room sizes.',
                'Construct a 3-view orthographic mechanical projection and an isometric block representation.',
                'Configure a Paper Space A3 sheet title block with scaled viewport outputting crisp black-line PDF plots.'
            ],
            projects: [
                'Residential Building Floor Plan: Complete layered 2BHK plan with furniture blocks, dimensions, and plotted A3 sheet.',
                'Mechanical Assembly Drawing: Multi-view technical component with centerlines, section hatch, and 3D solid visualization.'
            ],
            skills: [
                'Coordinate & Object-Snap Precision Drafting',
                '2D Architectural & Mechanical CAD Drawing',
                'Layer Organization & Reusable Block Libraries',
                'Engineering Dimensioning & Hatching Standards',
                'Isometric & Basic 3D Solid Modeling',
                'Scaled Layout Viewports & Monochrome PDF Plotting'
            ],
            careerOpportunities: [
                'CAD Draftsman (Junior Level)',
                'Architectural & Civil Drafting Assistant',
                'Mechanical 2D Technical Drawer',
                'Interior Floor Plan CAD Operator'
            ],
            assessment: 'Timed 2D CAD Drafting Test, Floor Plan Layer/Block Practical Exam, and Plotted Layout Submission.',
            learningOutcomes: [
                'Draft dimensionally accurate 2D floor plans and technical parts cleanly using command shortcuts.',
                'Maintain clean layer naming, custom blocks, and readable annotation scales across sheets.',
                'Generate standardized scaled architectural or engineering PDF plots from Paper Space layouts.'
            ],
            relatedIds: ['3d-animation-visualization', 'graphic-designing', 'desktop-publishing-dtp']
        },

        // =====================================================================
        // 13. Programming Languages
        // =====================================================================
        'programming-languages': {
            introduction: 'A comprehensive software programming foundation for students before specializing in a single stack—building strong algorithmic reasoning, flowcharts, memory models, compilation vs interpretation concepts, and hands-on comparative coding across C, C++, Python, JavaScript, and C#.',
            objectives: [
                'Develop systematic logical problem solving using pseudocode and structured flowcharts.',
                'Understand how computers compile, interpret, store variables in RAM, and manage execution flow.',
                'Compare Procedural Programming (C), Object-Oriented Programming (C++ / C#), and Dynamic Scripting (Python / JS).',
                'Practice writing fundamental loops, functions, arrays, and debugging routines across multiple languages.',
                'Prepare smoothly to specialize cleanly into C, C++, C#, Python, or Web Development tracks.'
            ],
            whatStudentsWillLearn: [
                'Computational thinking: Problem breakdown, pseudocode & ANSI flowcharts',
                'How Compilers, Assemblers, Interpreters & Runtime VMs work',
                'Core building blocks across languages: Data Types, Operators, Branches, Loops & Functions',
                'Structured Memory Overview: Variables, Stack vs Heap Concepts & Arrays',
                'Comparative Syntax Lab: Printing, Loops & Functions side-by-side in C, C++, Python & C#',
                'Object-Oriented Concepts (Classes, Objects, Encapsulation) & Clean Debugging Habits'
            ],
            prerequisites: '10th / 12th pass; ideal starting path for school, BCA, B.Tech, or coding beginners.',
            modules: [
                {
                    title: 'Module 01: Algorithmic Thinking, Logic & Flowcharts',
                    summary: 'Training the programmer mindset before typing code syntax.',
                    topics: [
                        'Problem Solving Steps: Input, Processing, Output & Edge Cases',
                        'Drawing Flowcharts with Standard Decision & Loop Symbols',
                        'Writing Human-Readable Pseudocode & Dry-Run Trace Tables',
                        'Number Series, Swapping, Primality & Digit Manipulation Logic'
                    ]
                },
                {
                    title: 'Module 02: How Languages Execute Under the Hood',
                    summary: 'Understanding machine instructions, compilers, interpreters, and IDEs.',
                    topics: [
                        'High-Level vs Low-Level vs Machine Language Evolution',
                        'Compilers (C/C++), Bytecode VMs (C#/Java) & Interpreters (Python/JS)',
                        'Using Code Editors & IDEs: VS Code, Terminal Compilation & Syntax Errors',
                        'Types of Bugs: Syntax, Runtime & Logical Errors'
                    ]
                },
                {
                    title: 'Module 03: Universal Language Constructs Side-by-Side',
                    summary: 'Writing identical core problems across C, Python, and JS to see patterns.',
                    topics: [
                        'Static Typing vs Dynamic Typing Concepts',
                        'Conditionals (if-else, switch/match) & Relational/Logical Operators',
                        'Iteration Patterns (for, while, do-while) & Loop Control (break/continue)',
                        'Arrays vs Dynamic Lists & String Handling Basics'
                    ]
                },
                {
                    title: 'Module 04: Functions, OOP Paradigms & Language Pathways',
                    summary: 'Modular architecture, object orientation, and choosing a specialization.',
                    topics: [
                        'Writing Reusable Functions, Parameters & Return Values',
                        'Introduction to Procedural vs Object-Oriented Programming (OOP)',
                        'Classes, Objects, Methods & Encapsulation Explained Simply',
                        'Data Structure Preview: Stacks, Queues & Searching Basics',
                        'Real-World Specialization Map: Systems (C/C++), Enterprise (C#), Web (JS), AI/Data (Python)'
                    ]
                }
            ],
            practicalExercises: [
                'Draw flowcharts and hand-trace dry runs for factorial, Fibonacci, and grading logic.',
                'Solve 5 classic numeric exercises in both C and Python to compare typing, braces, and indentation.',
                'Debug intentionally broken multi-language code snippets containing syntax and off-by-one loop bugs.',
                'Model a simple real-world entity (like Student or BankAccount) cleanly in both functional and OOP styles.'
            ],
            projects: [
                'Multi-Language Logic Portfolio: Collection of 10 classic algorithms implemented side-by-side in C and Python with flowchart documentation.',
                'Console Student Grade Analyzer: Menu-driven utility built cleanly with functions and input validation.'
            ],
            skills: [
                'Algorithmic & Flowchart Design',
                'Multi-Language Syntax Reading (C, C++, Python, JS, C#)',
                'Modular Function Decomposition',
                'Dry-Run Tracing & Systematic Debugging',
                'Procedural vs OOP Architecture Clarity'
            ],
            careerOpportunities: [
                'Programming Specialization Readiness (Python / C++ / C# / Web)',
                'Computer Science / BCA / Polytechnic Lab Support',
                'Junior Coding Intern Preparation',
                'Algorithm & Technical Aptitude Preparation'
            ],
            assessment: 'Logic Flowchart Exam, Code Tracing Assessment, and Cross-Language Practical Lab Evaluation.',
            learningOutcomes: [
                'Break unfamiliar computing problems down into crisp flowcharts and trace tables before coding.',
                'Understand how compiled, bytecode-managed, and interpreted programming languages differ.',
                'Transition rapidly into specialized languages like Python, C, C++, C#, or JavaScript without overwhelm.'
            ],
            relatedIds: ['python-programming', 'c-programming', 'cpp-programming']
        },

        // =====================================================================
        // 14. Python Programming
        // =====================================================================
        'python-programming': {
            introduction: 'Comprehensive hands-on mastery of Python 3—starting from algorithmic foundations and clean Pythonic syntax through collections, user functions, modular packages, file processing, exception handling, object-oriented design, and starter NumPy numeric computing.',
            objectives: [
                'Write clean, PEP-8 readable Python scripts combining conditionals, loops, and operators.',
                'Choose and manipulate built-in Python sequences: Strings, Lists, Tuples, Sets, and Dictionaries.',
                'Decompose complex logic cleanly into functions, recursive routines, and reusable Python modules.',
                'Safely persist and process data using Text/CSV file I/O and structured exception handling.',
                'Apply Object-Oriented Python classes alongside introductory NumPy numerical array computation.'
            ],
            whatStudentsWillLearn: [
                'Python 3 environment, VS Code / IDLE workflow, variables & expressions',
                'Control Flow: if-elif-else branching, for/while iteration, list comprehensions basics',
                'Built-in Data Collections: Strings slicing, Lists, Tuples, Sets & key-value Dictionaries',
                'Functions: Default/keyword arguments, *args/**kwargs basics, recursion & variable scope',
                'File I/O (open/with context managers for TXT & CSV) and Try-Except error safety',
                'OOP Principles in Python, Standard Library Modules (math, datetime, random) & NumPy Basics'
            ],
            prerequisites: '10th / 12th pass; suitable for complete beginners and students preparing for IT/software tracks.',
            modules: [
                {
                    title: 'Module 01: Algorithmic Foundations & Python Basics',
                    summary: 'Moving from flowcharts into clean Python syntax and expressions.',
                    topics: [
                        'Problem Solving with Algorithms & Flowcharts',
                        'Python Installation, Interactive Shell, Scripts & VS Code Setup',
                        'Variables, Dynamic Typing, Comments & Built-in Data Types',
                        'Arithmetic, Comparison, Logical, Membership & Identity Operators',
                        'Formatted Input/Output (input(), print(), f-strings) & Type Casting'
                    ]
                },
                {
                    title: 'Module 02: Control Flow & Sequence Data Structures',
                    summary: 'Decision branching, loops, and organizing structured datasets.',
                    topics: [
                        'Conditional Execution: if, elif, else & Nested Decisions',
                        'Iteration with while, for, range(), break, continue & pass',
                        'String Indexing, Slicing & Common String Transformation Methods',
                        'Lists & Tuples: Indexing, Methods, Nested Lists & Mutability Rules',
                        'Sets & Dictionaries: Unique Collections, Key-Value Lookups & Looping'
                    ]
                },
                {
                    title: 'Module 03: Functions, Recursion & Modular Programming',
                    summary: 'Writing clean modular utilities and managing variable scope.',
                    topics: [
                        'Defining Functions, Parameters, Return Statements & Docstrings',
                        'Default Arguments, Keyword Arguments & Lambda Expressions Intro',
                        'Variable Scope (Local vs Global / LEGB Rules Overview)',
                        'Recursive Thinking Explained (Factorial, Fibonacci & Directory Logic)',
                        'Organizing Reusable Modules & Importing Standard Libraries (math, random, datetime)'
                    ]
                },
                {
                    title: 'Module 04: File Handling, Exceptions, OOP & NumPy Intro',
                    summary: 'Real-world persistence, defensive coding, classes, and numeric arrays.',
                    topics: [
                        'File Processing: Reading, Writing & Appending TXT & CSV Files Safely (with open)',
                        'Exception Handling: try, except, else, finally & Input Validation',
                        'Introductory OOP in Python: Classes, __init__, Methods & Inheritance Basics',
                        'Working with NumPy Arrays: Creation, Indexing, Shapes & Vector Operations'
                    ]
                }
            ],
            practicalExercises: [
                'Write an ATM withdrawal menu script validating pin retries, balances, and clean error messages.',
                'Build a Word Frequency Counter analyzing a multi-line paragraph using Python dictionaries.',
                'Process a student attendance CSV file calculating percentages and writing summary reports cleanly.',
                'Design a reusable geometry/math Python module imported cleanly into a menu runner script.',
                'Perform vectorized marks/matrix averages and array reshaping exercises with NumPy.'
            ],
            projects: [
                'Personal Expense Tracker CLI: Persistent Python file-backed expense recorder supporting add/filter/monthly CSV export.',
                'Library Book Inventory Utility: OOP-structured record system supporting borrow/return tracking and search.'
            ],
            skills: [
                'Python 3 Syntax & Script Execution',
                'Strings, Lists, Tuples, Sets & Dictionaries',
                'Modular Functions, Scope & Recursion',
                'TXT/CSV File Processing & Exception Handling',
                'Python Object-Oriented Classes',
                'Introductory NumPy Numerical Arrays'
            ],
            careerOpportunities: [
                'Junior Python Coding Trainee',
                'Automation & Scripting Learner',
                'O Level (M3-R5) / Academic Python Excellence',
                'Software Testing / Data Basics Intern'
            ],
            assessment: 'Written Syntax & Output Tracing Quiz, Timed Practical Coding Problems, and CLI Application Project Review.',
            learningOutcomes: [
                'Author well-structured Python scripts solving everyday calculation and text/data processing problems.',
                'Safely persist structured records in CSV/TXT files while preventing input crashes via exception handling.',
                'Leverage built-in libraries, object classes, and starter NumPy arrays for clean multi-module code.'
            ],
            relatedIds: ['programming-languages', 'o-level', 'ai-fundamentals']
        },

        // =====================================================================
        // 15. C Programming
        // =====================================================================
        'c-programming': {
            introduction: 'Master foundational systems-level procedural programming with the C language—understanding exactly how variables occupy memory, how pointers dereference addresses, how structures organize records, and how classic algorithms translate efficiently down to machine execution.',
            objectives: [
                'Understand C compilation stages (preprocessing, compiling, linking) and strict static typing.',
                'Implement loops, branching, functions, and recursion efficiently without logic bugs.',
                'Manipulate 1D/2D arrays and null-terminated character strings reliably.',
                'Demystify pointers, address-of/dereference mechanics, pointer arithmetic, and dynamic memory allocation.',
                'Organize heterogeneous data with structs, unions, enums, and binary/text file I/O.'
            ],
            whatStudentsWillLearn: [
                'C Program anatomy, header files, data types, format specifiers & bitwise operators',
                'Control logic: switch-case menus, nested for/while/do-while patterns',
                '1D/2D matrix operations and string library functions (strlen, strcpy, strcmp, custom logic)',
                'Functions: Call-by-value vs call-by-reference, storage classes & recursion',
                'Pointers & Memory: Address operators, pointer arrays & malloc/calloc/realloc/free',
                'User-defined Structures, Unions, typedef, and fopen/fprintf/fread File Processing'
            ],
            prerequisites: '10th / 12th / BCA / Polytechnic / Engineering beginners.',
            modules: [
                {
                    title: 'Module 01: C Language Foundations & Control Logic',
                    summary: 'Syntax rules, strict typing, operators, and structured flow control.',
                    topics: [
                        'History of C, Compilation Lifecycle & Structure of a C Program',
                        'Tokens, Keywords, Data Types, Modifiers & printf/scanf Format Specifiers',
                        'Arithmetic, Relational, Logical, Increment/Decrement & Bitwise Operators',
                        'Decision Making: if-else-if Ladders, Ternary Operator & switch-case Menus',
                        'Loops & Control: for, while, do-while, Nested Loops, break & continue'
                    ]
                },
                {
                    title: 'Module 02: Functions, Scope Rules & Arrays / Strings',
                    summary: 'Modular functions, storage classes, matrices, and character strings.',
                    topics: [
                        'Function Prototypes, Declarations, Arguments & Return Types',
                        'Call by Value vs Call by Address Foundations & Recursion',
                        'Storage Classes Explained: auto, extern, static & register',
                        '1D Arrays (Searching & Sorting Basics) and 2D Matrix Addition/Transpose',
                        'Null-Terminated Strings (\0) & Standard string.h Operations'
                    ]
                },
                {
                    title: 'Module 03: Pointers & Dynamic Memory Management',
                    summary: 'Understanding direct memory addresses, arrays, and heap allocation.',
                    topics: [
                        'Memory Addresses, & (Address-of) and * (Indirection/Dereference) Operators',
                        'Pointer Arithmetic, NULL Pointers & Relationship Between Arrays and Pointers',
                        'Passing Arrays & Pointers to Functions Cleanly',
                        'Stack vs Heap Memory Allocation Overview',
                        'Dynamic Allocation Functions: malloc(), calloc(), realloc() & Preventing Leaks with free()'
                    ]
                },
                {
                    title: 'Module 04: Structures, Unions, Preprocessor & File I/O',
                    summary: 'Building custom data records and persistent C file programs.',
                    topics: [
                        'Defining & Accessing Structures (struct), Dot (.) vs Arrow (->) Operators',
                        'Arrays of Structures & Nested Structures',
                        'Unions vs Structures, typedef & Enumeration (enum) Constants',
                        'Preprocessor Directives (#include, #define Macros, Conditional Compilation)',
                        'File Handling Modes (r, w, a, rb, wb) with fopen, fprintf, fscanf, fread & fwrite'
                    ]
                }
            ],
            practicalExercises: [
                'Implement linear search, binary search, and bubble sort cleanly on user-input integer arrays.',
                'Write custom C functions mirroring strlen and strrev using pointer traversal without string.h.',
                'Swap values and dynamically resize an integer list using malloc/realloc and free memory safely.',
                'Create a struct-based Employee Payroll reader/writer persisting records into a binary data file.'
            ],
            projects: [
                'Student Record File Manager: Menu-driven C console database storing, searching, and updating student struct records on disk.',
                'Matrix & Number Utility Suite: Complete collection of modular matrix and numerical algorithms.'
            ],
            skills: [
                'Procedural C Programming & Compilation',
                'Arrays, Matrices & String Algorithms',
                'Pointer Mechanics & Dynamic Memory Allocation',
                'User Functions, Recursion & Storage Classes',
                'Structures, Unions & File Persistence',
                'Low-Level Debugging & Memory Discipline'
            ],
            careerOpportunities: [
                'C / Systems Programming Foundations',
                'BCA / B.Tech / Polytechnic Academic Lab Mastery',
                'Embedded / Microcontrollers Code Prep',
                'Technical Campus Coding Readiness'
            ],
            assessment: 'Paper Dry-Run Pointer/Loop Quiz, Live GCC Compilation Practical Exam, and File-Backed C Project Check.',
            learningOutcomes: [
                'Write clean, warning-free C programs utilizing arrays, pointers, recursion, and dynamic heap allocation.',
                'Trace complex pointer expressions accurately without segmentation faults or dangling references.',
                'Persist structured records safely using standard C file streams.'
            ],
            relatedIds: ['cpp-programming', 'programming-languages', 'csharp-programming']
        },

        // =====================================================================
        // 16. C++ Programming
        // =====================================================================
        'cpp-programming': {
            introduction: 'Elevate your coding architecture from procedural C to Object-Oriented and Generic C++ programming—learning classes, constructors, encapsulation, inheritance hierarchies, runtime virtual polymorphism, templates, exception safety, and the Standard Template Library (STL).',
            objectives: [
                'Master C++ language enhancements over C including references, namespaces, and function overloading.',
                'Model real-world entities robustly using Classes, Encapsulation, Constructors, and Destructors.',
                'Architect extensible codebases with Inheritance, Access Specifiers, and Operator Overloading.',
                'Apply Virtual Functions and Abstract Base Classes for clean runtime polymorphism.',
                'Write flexible code using Templates, Exception Handling, File Streams, and STL containers.'
            ],
            whatStudentsWillLearn: [
                'C++ Syntax essentials: iostream, namespaces, reference variables, inline functions & default args',
                'OOP Core: Classes, Objects, private/public/protected visibility & static class members',
                'Lifecycle Control: Default, Parameterized & Copy Constructors, Destructors & RAII basics',
                'Inheritance Types (Single, Multilevel, Multiple, Hierarchical) & Virtual Base Classes',
                'Polymorphism: Function/Operator Overloading, Virtual Functions, Pure Virtual & Interfaces',
                'Generic Templates, try-throw-catch Exceptions, fstream File I/O & STL (vector, map, sort)'
            ],
            prerequisites: '12th / BCA / B.Tech or basic familiarity with C programming fundamentals.',
            modules: [
                {
                    title: 'Module 01: C++ Essentials & Transition from Procedural Code',
                    summary: 'Modern I/O, references, function overloading, and namespaces.',
                    topics: [
                        'Procedural vs Object-Oriented Programming Mindset',
                        'Namespaces (std), cout/cin Streams & Manipulators',
                        'Reference Variables, const Correctness & Memory Management (new / delete)',
                        'Function Overloading, Default Arguments & Inline Functions'
                    ]
                },
                {
                    title: 'Module 02: Classes, Objects, Constructors & Operator Overloading',
                    summary: 'Building safe encapsulated classes with custom behaviors.',
                    topics: [
                        'Class Declarations, Member Functions & Encapsulation Principles',
                        'Access Specifiers (private, public, protected) & this Pointer',
                        'Constructors (Default, Parameterized, Overloaded, Copy) & Destructors',
                        'Static Data Members & Friend Functions / Friend Classes',
                        'Operator Overloading (+, ==, <<) for Custom User Types'
                    ]
                },
                {
                    title: 'Module 03: Inheritance & Runtime Polymorphism',
                    summary: 'Structuring scalable class hierarchies and dynamic dispatch.',
                    topics: [
                        'Single, Multilevel, Hierarchical & Multiple Inheritance Syntax',
                        'Constructor Execution Order in Derived Classes & Resolving Diamond Ambiguity',
                        'Compile-Time vs Runtime Polymorphism Explained',
                        'Virtual Functions, Dynamic Binding & Virtual Destructors',
                        'Pure Virtual Functions & Abstract Interfaces'
                    ]
                },
                {
                    title: 'Module 04: Templates, Exceptions, File Streams & STL Basics',
                    summary: 'Reusable generic programming, safe file I/O, and standard containers.',
                    topics: [
                        'Function Templates & Class Templates for Generic Code',
                        'Exception Handling Mechanism: try, throw & catch Blocks',
                        'C++ File Handling with ifstream, ofstream & fstream Object Serialization Basics',
                        'Standard Template Library (STL) Overview: vector, string, set, map & <algorithm> sort/find'
                    ]
                }
            ],
            practicalExercises: [
                'Implement a Matrix or ComplexNumber class supporting overloaded +, -, and == comparison operators.',
                'Design a Shape abstract base class hierarchy overridden cleanly by Circle, Rectangle, and Triangle.',
                'Build a generic function template performing Bubble/Selection sort across ints, floats, and strings.',
                'Write an inventory billing CLI utilizing STL vector/map containers persisted safely with fstream.'
            ],
            projects: [
                'Bank Account Management OOP System: Inherited Savings/Current account hierarchy with polymorphic interest calculations and file persistence.',
                'STL Inventory Search Tracker: Console catalog leveraging vector/map containers and custom sorting.'
            ],
            skills: [
                'Object-Oriented Architecture (OOP)',
                'Class Lifecycle, Constructors & Encapsulation',
                'Inheritance & Virtual Polymorphism',
                'Operator Overloading & Generic Templates',
                'STL Containers (vector, map) & Algorithms',
                'C++ File Streams & Exception Safety'
            ],
            careerOpportunities: [
                'Junior C++ Developer Trainee',
                'DSA & Competitive Coding Readiness',
                'BCA / B.Tech OOP Practical Readiness',
                'Desktop / Systems Application Support'
            ],
            assessment: 'OOP Architecture Design Test, Runtime Polymorphism & STL Coding Practical, and Capstone C++ Project Review.',
            learningOutcomes: [
                'Design well-encapsulated C++ classes managing construction, destruction, and clean interfaces.',
                'Use virtual dispatch, templates, and STL vectors/maps rather than fragile raw pointers.',
                'Handle runtime error conditions cleanly with exception blocks and file persistence.'
            ],
            relatedIds: ['c-programming', 'csharp-programming', 'programming-languages']
        },

        // =====================================================================
        // 17. C# (C-Sharp) Programming
        // =====================================================================
        'csharp-programming': {
            introduction: 'Modern typed OOP and application development using C# on the .NET platform—teaching clear object-oriented class design, interfaces, properties, generic collections, delegates/lambdas, LINQ querying, exception safety, file streams, and structured desktop/console software engineering.',
            objectives: [
                'Set up .NET console and Visual Studio / VS Code workspaces and understand CLR / JIT architecture.',
                'Master C# strong data types, nullability awareness, Properties, Methods, and Arrays/Strings.',
                'Build maintainable OOP systems combining Abstract Classes, Interfaces, Inheritance, and Polymorphism.',
                'Work fluently with Generic Collections, Delegates, Events, Lambdas, and LINQ queries.',
                'Implement clean Exception Handling, File I/O, and starter Windows Forms / UI event concepts.'
            ],
            whatStudentsWillLearn: [
                '.NET Platform & CLR overview, Main entry structure, Value vs Reference Types',
                'C# OOP: Classes, Properties (get/set), Constructors, Structs, Enums & Partial Classes',
                'Abstraction via Interfaces & Abstract Base Classes, Polymorphism & Extension Methods',
                'Generic Collections (List<T>, Dictionary<K,V>, HashSet<T>)',
                'Delegates, Events, Anonymous Methods, Lambda Expressions & LINQ Data Queries',
                'Exception Handling, System.IO File Streams & Introductory Desktop GUI Event Handling'
            ],
            prerequisites: '12th / BCA / B.Tech or learners with introductory logic/coding awareness.',
            modules: [
                {
                    title: 'Module 01: .NET Platform & C# Core Syntax',
                    summary: 'Managed execution, strong types, flow control, and methods.',
                    topics: [
                        'Introduction to C# & .NET Architecture (CLR, MSIL, Garbage Collection)',
                        'Namespaces, Classes & Top-Level Program Execution',
                        'Value Types vs Reference Types, Nullable Types & var Inference',
                        'Conditionals, Switch Expressions & Iteration Loops (for, foreach, while)',
                        'Methods, ref/out Parameters & StringBuilder Efficiency'
                    ]
                },
                {
                    title: 'Module 02: Object-Oriented C# & Interfaces',
                    summary: 'Clean business domain modeling using modern C# idioms.',
                    topics: [
                        'Fields vs Auto-Implemented Properties (get; set;)',
                        'Constructors, Object Initializers & Access Modifiers (public/private/internal)',
                        'Inheritance, base Keyword & Method Overriding (virtual/override)',
                        'Interfaces vs Abstract Classes & Multiple Interface Implementation',
                        'Enums, Structs & Static Utility Classes'
                    ]
                },
                {
                    title: 'Module 03: Generics, Delegates, Lambdas & LINQ',
                    summary: 'Powerful C# functional constructs for clean data querying.',
                    topics: [
                        'Generic Classes & Methods Explained cleanly',
                        'Collections: List<T>, Dictionary<TKey, TValue>, Queue & Stack',
                        'Delegates, Multicast Delegates & Event Pattern Basics',
                        'Lambda Expressions (=>) & Func/Action Built-in Delegates',
                        'LINQ Queries (Where, Select, OrderBy, GroupBy) on Lists & Objects'
                    ]
                },
                {
                    title: 'Module 04: Error Handling, File Streams & App Structure',
                    summary: 'Defensive production code, persistent files, and introductory UI events.',
                    topics: [
                        'Try-Catch-Finally Blocks & Creating Custom Exceptions',
                        'Working with System.IO: File, StreamReader, StreamWriter & JSON Basics',
                        'Structured Console / Layered App Organization (Models, Services)',
                        'Introductory Desktop Form Events Concept (Buttons, TextBoxes & Click Listeners)'
                    ]
                }
            ],
            practicalExercises: [
                'Model a Student/Course catalog using C# Interfaces and filter top performers using LINQ Where/OrderBy.',
                'Build a Dictionary-backed phonebook console app storing and loading lines cleanly via StreamWriter/StreamReader.',
                'Write a notification event dispatcher demonstrating custom C# delegates and lambda handlers.',
                'Create a validated calculator / task manager enforcing clean try-catch error feedback.'
            ],
            projects: [
                'Fee & Ledger Console Utility: Structured C# OOP application managing student balances with LINQ reporting and JSON/CSV export.',
                'Task & Note Organizer App: Interactive menu-driven or WinForms-style CRUD application.'
            ],
            skills: [
                'C# Language & .NET Foundations',
                'Clean OOP Interfaces & Properties',
                'Generic Collections (List / Dictionary)',
                'Delegates, Events & Lambda Expressions',
                'LINQ Filtering & Data Transformation',
                'Exception Handling & System.IO Persistence'
            ],
            careerOpportunities: [
                'Junior C# / .NET Developer Trainee',
                'Desktop & Backend Coding Preparation',
                'Software Engineering Intern Preparation',
                'Unity / Enterprise C# Readiness'
            ],
            assessment: 'C# Concepts Quiz, Practical LINQ & OOP Coding Task, and .NET Console/UI Project Evaluation.',
            learningOutcomes: [
                'Architect modular, strongly-typed applications combining classes, interfaces, and generic collections.',
                'Query and transform in-memory datasets concisely using Lambda expressions and LINQ.',
                'Handle files and runtime errors safely inside .NET projects.'
            ],
            relatedIds: ['cpp-programming', 'c-programming', 'programming-languages']
        },

        // =====================================================================
        // 18. Web Designing & Front-End Development
        // =====================================================================
        'web-designing-frontend-development': {
            introduction: 'Complete hands-on front-end website engineering unifying visual UI asset preparation in Adobe Photoshop with semantic HTML5 markup, modern CSS3 Flexbox & Grid, three industry-standard CSS Frameworks (W3.CSS, Bootstrap, Tailwind CSS), and interactive JavaScript + JavaScript Libraries.',
            objectives: [
                'Slice web hero images, UI icons, optimized JPEGs/PNGs, and responsive banners in Adobe Photoshop.',
                'Write clean, semantic, accessible HTML5 pages including forms, tables, and multimedia.',
                'Style responsive multi-device layouts cleanly using modern CSS3 Flexbox, Grid, and Media Queries.',
                'Speed up UI prototyping confidently using W3.CSS, Bootstrap, and Tailwind CSS frameworks.',
                'Build dynamic interactive web behaviors with JavaScript DOM manipulation and starter JS Libraries.'
            ],
            whatStudentsWillLearn: [
                'Adobe Photoshop for Web Design: Canvas presets (1440px/Mobile), image compression, layer slicing & UI banners',
                'HTML5 Semantic Elements (<header>, <nav>, <main>, <section>, <article>, <footer>), Forms & Accessibility',
                'CSS3 Core: Box Model, Selectors, Variables, Positioning, Flexbox, CSS Grid & Transitions',
                'CSS Frameworks Mastery: W3.CSS utilities & cards, Bootstrap Grid & Components, Tailwind CSS utility-first classes',
                'JavaScript Programming: ES6 syntax, Events, Form Validation, LocalStorage & DOM Manipulation',
                'JavaScript Libraries Integration: Working cleanly with UI libraries (jQuery / Lucide / Carousel / Chart libraries)'
            ],
            prerequisites: '10th or 12th pass; basic computer operations.',
            modules: [
                {
                    title: 'Module 01: Adobe Photoshop for Web UI & Asset Prep',
                    summary: 'Designing clean web banners, optimizing hero visuals, and slicing UI graphics.',
                    topics: [
                        'Web Grid Artboards, DPI (72ppi) & Safe Color Palettes (sRGB)',
                        'Designing Website Hero Banners, Service Cards & Promo Graphics',
                        'Removing Backgrounds & Exporting Web-Optimized JPEG, PNG & WebP Assets',
                        'Preparing Crisp Icons, Logos & Aspect-Ratio Thumbnails (16:9 / 4:3)'
                    ]
                },
                {
                    title: 'Module 02: Semantic HTML5 Foundations',
                    summary: 'Clean, accessible document structure aligned with SEO best practices.',
                    topics: [
                        'Web Architecture: DNS, HTTP, Client-Server & Static Site Structure',
                        'HTML5 Boilerplate, Meta Tags (Viewport, Description) & Headings Hierarchy',
                        'Semantic Layout Tags: <header>, <nav>, <main>, <section>, <article>, <footer>',
                        'Links, Relative Paths, Responsive Images (<picture>/alt), Lists & Tables',
                        'Accessible HTML5 Forms, Inputs, Labels, Validation Attributes & ARIA Basics'
                    ]
                },
                {
                    title: 'Module 03: Modern CSS3 Layout Systems',
                    summary: 'Responsive typography, Flexbox navigation, CSS Grid, and smooth transitions.',
                    topics: [
                        'Selectors, Specificity, Cascade & CSS Custom Properties (--variables)',
                        'Box Model, Margin/Padding Spacing Systems & Responsive Units (rem, %, vw/vh)',
                        'Flexbox Mastery: Sticky Headers, Centering & Card Footers',
                        'CSS Grid Architecture: Responsive Multi-Column Course & Feature Grids',
                        'Mobile-First Media Queries, Hover States & Subtle Keyframe Transitions'
                    ]
                },
                {
                    title: 'Module 04: CSS Frameworks (W3CSS, Bootstrap, Tailwind CSS)',
                    summary: 'Rapid UI assembly comparing three major front-end CSS frameworks.',
                    topics: [
                        'W3CSS Framework: W3 Containers, Responsive Grid (w3-row/w3-col), Cards & Navbars',
                        'Bootstrap Framework: 12-Column Grid System, Buttons, Modals, Accordions & Cards',
                        'Tailwind CSS Fundamentals: Utility-First Spacing, Typography, Colors & Breakpoints (sm/md/lg)',
                        'Comparing Custom CSS vs Framework Approaches & Avoiding Style Conflicts'
                    ]
                },
                {
                    title: 'Module 05: JavaScript & JavaScript Libraries',
                    summary: 'Interactive user interfaces, dynamic data rendering, and external UI libraries.',
                    topics: [
                        'JavaScript Basics: let/const, Data Types, Arrays, Objects & Arrow Functions',
                        'DOM Selection, Class Toggles, Event Listeners & Dynamic HTML Rendering',
                        'Interactive UI Components: Mobile Drawers, Modals, Tabs & Live Search/Filter',
                        'Form Validation Patterns (Indian Mobile / Required Checks) & LocalStorage',
                        'JavaScript Libraries Overview: jQuery Selectors/Events Basics, Icon Libraries (Lucide) & Interactive Plugins'
                    ]
                }
            ],
            practicalExercises: [
                'Prepare a 16:9 optimized hero graphic and SVG/PNG logo set inside Adobe Photoshop for a business site.',
                'Code a semantic accessible HTML5 + CSS3 landing page passing mobile-first tests from 320px to 1440px.',
                'Re-create an identical 3-card course pricing section separately using W3.CSS, Bootstrap, and Tailwind CSS.',
                'Implement a live category filter bar, FAQ accordion, and validated contact form using Vanilla JavaScript & libraries.'
            ],
            projects: [
                'Multi-Page Institute / Business Website: Responsive HTML5/CSS3 storefront with Photoshop hero assets and JS navigation.',
                'Interactive Course Dashboard UI: Built using Bootstrap/Tailwind + JavaScript search filtering and modal preview.'
            ],
            skills: [
                'Semantic HTML5 & SEO Page Architecture',
                'CSS3 Flexbox, CSS Grid & Responsive Media Queries',
                'W3CSS, Bootstrap & Tailwind CSS Frameworks',
                'JavaScript ES6, DOM Events & Form Validation',
                'JavaScript Libraries Integration',
                'Adobe Photoshop Web UI & Asset Optimization'
            ],
            careerOpportunities: [
                'Junior Front-End Web Developer',
                'Responsive Web Designer',
                'UI Template & Landing Page Developer',
                'Freelance Static Website Creator'
            ],
            assessment: 'HTML5/CSS3 Code Practical, Framework Layout Challenge, JavaScript Interactive Task, and Multi-Page Portfolio Review.',
            learningOutcomes: [
                'Design and optimize crisp visual web assets in Adobe Photoshop prior to coding.',
                'Build mobile-first responsive websites fluently using pure CSS3 as well as W3CSS, Bootstrap, or Tailwind CSS.',
                'Add polished dynamic interaction and client-side form validation with JavaScript and UI libraries.'
            ],
            relatedIds: ['graphic-designing', 'digital-marketing', 'adca-plus']
        },

        // =====================================================================
        // 19. Digital Marketing
        // =====================================================================
        'digital-marketing': {
            introduction: 'Practical end-to-end digital marketing & online promotion training spanning Search Engine Optimization (SEO), Social Media Marketing (SMM), Search Engine Marketing (SEM), Google Ads & Online Advertising, Content Marketing, Email Marketing, and Web Analytics & Performance Marketing.',
            objectives: [
                'Optimize website pages and local profiles organically via On-Page, Off-Page, and Local SEO strategies.',
                'Plan, design, and schedule engaging audience campaigns across Facebook, Instagram, YouTube, and LinkedIn (SMM).',
                'Structure keyword bidding, ad groups, quality score optimization, and paid search ads in Google Ads (SEM).',
                'Develop persuasive blog/social Content Marketing calendars and automated Email Marketing sequences.',
                'Measure campaign ROI, traffic sources, click-throughs, and conversions using Web Analytics dashboards.'
            ],
            whatStudentsWillLearn: [
                'Search Engine Optimization (SEO): Keyword intent, On-Page tags, Internal linking, Technical checks & Local SEO',
                'Social Media Marketing (SMM): Reels/Shorts planning, organic audience growth & Meta Ad Manager basics',
                'Search Engine Marketing (SEM) & Google Ads: Search, Display, YouTube Video ads, Ad Copy & Budget Control',
                'Content Marketing: Customer journey mapping, storytelling formats, lead magnets & repurposing',
                'Email Marketing: Audience segmentation, subject testing, newsletter design & deliverability basics',
                'Web Analytics & Performance Marketing: UTM tracking, Search Console, Google Analytics metrics (CTR, CPC, CPA, Conversion Rate)'
            ],
            prerequisites: '12th pass or business owners/students comfortable with internet navigation and basic social media.',
            modules: [
                {
                    title: 'Module 01: Digital Marketing Strategy & Search Engine Optimization (SEO)',
                    summary: 'Capturing organic search intent through technical and on-page excellence.',
                    topics: [
                        'Digital Marketing Funnel (Awareness, Consideration, Conversion)',
                        'How Search Engines Crawl, Index & Rank Web Pages',
                        'Keyword Research: Short-Tail, Long-Tail & Local Commercial Intent',
                        'On-Page SEO: Titles, Meta Descriptions, Headings, Alt Text & Schema Basics',
                        'Off-Page SEO & Local SEO: Google Business Profile Optimization & Citations'
                    ]
                },
                {
                    title: 'Module 02: Social Media Marketing (SMM) & Online Community',
                    summary: 'Building brand visibility and engagement across modern social channels.',
                    topics: [
                        'Platform Roles: Instagram, Facebook, YouTube, LinkedIn & WhatsApp Business',
                        'Content Pillars, Posting Consistency & Visual Hook Design',
                        'Reels, Short-Form Video Trends & Hashtag Strategy',
                        'Social Media Paid Boosting vs Structured Meta Ads Manager Basics'
                    ]
                },
                {
                    title: 'Module 03: Search Engine Marketing (SEM) & Google Ads',
                    summary: 'Running targeted paid search, display, and video campaigns responsibly.',
                    topics: [
                        'Search Engine Marketing (SEM) vs Organic SEO Trade-offs',
                        'Google Ads Account Hierarchy: Campaigns, Ad Groups, Keywords & Ads',
                        'Keyword Match Types (Broad, Phrase, Exact) & Negative Keywords',
                        'Writing High-CTR Responsive Search Ads & Ad Extensions',
                        'Quality Score, CPC Bidding Basics, Display/YouTube Ads & Budget Pacing'
                    ]
                },
                {
                    title: 'Module 04: Content Marketing & Email Marketing',
                    summary: 'Nurturing audience trust through educational blogs, lead offers, and email flows.',
                    topics: [
                        'Content Marketing Strategy: Blog Posts, Guides, Videos & Infographics',
                        'Copywriting Formulas (AIDA & PAS) for Landing Pages & Captions',
                        'Email Marketing Fundamentals: Permission-Based List Building & Lead Magnets',
                        'Designing Clean Email Newsletters, Welcome Sequences & Avoiding Spam Traps',
                        'Subject Line A/B Testing & Open/Click Rate Analysis'
                    ]
                },
                {
                    title: 'Module 05: Web Analytics & Performance Marketing',
                    summary: 'Evaluating campaign performance mathematically using real metrics.',
                    topics: [
                        'Google Search Console Overview: Queries, Impressions & Page Indexing',
                        'Web Analytics Setup Concepts (GA4): Sessions, Users, Bounce/Engagement Metrics',
                        'UTM Parameter Tagging for Measuring Social & Email Traffic Accurately',
                        'Performance Marketing KPIs: CTR, CPC, CPM, CPL, ROAS & Conversion Funnels',
                        'Compiling Clear Monthly Client Campaign Reports'
                    ]
                }
            ],
            practicalExercises: [
                'Conduct keyword research for a local business in Ayodhya and write SEO-optimized title/meta description sets for 5 pages.',
                'Prepare a 15-day multi-format Social Media Content Calendar combining reels, carousels, and community polls.',
                'Draft a structured Google Search Ads campaign plan complete with ad groups, negative keywords, and 3 ad headlines.',
                'Write a 3-email automated student welcome drip sequence with tagged UTM tracking links.',
                'Audit a sample Web Analytics traffic table identifying top-performing channels and high-drop-off landing pages.'
            ],
            projects: [
                'Complete Digital Growth Plan: Integrated SEO audit, SMM 30-day calendar, and mock Google Ads blueprint for a real local service.',
                'Analytics Performance Report: Clean presentation breaking down impressions, CTR, CPL, and actionable optimization next steps.'
            ],
            skills: [
                'Search Engine Optimization (On-Page & Local SEO)',
                'Social Media Marketing & Campaign Planning',
                'Search Engine Marketing & Google Ads Structuring',
                'Content Marketing & Copywriting Strategy',
                'Email Marketing Automation Basics',
                'Web Analytics, UTM Tracking & KPI Reporting'
            ],
            careerOpportunities: [
                'Digital Marketing Executive',
                'SEO & Local Search Associate',
                'Social Media & Content Coordinator',
                'Performance Ads Assistant (SEM/SMM)',
                'Freelance Business Marketing Consultant'
            ],
            assessment: 'Strategy & KPI Quiz, SEO Page Audit Practical, Google Ads Campaign Blueprint Task, and Final Growth Case Study.',
            learningOutcomes: [
                'Audit and optimize websites to capture relevant organic search and local Google visibility.',
                'Plan structured social media, content, and email campaigns around measurable conversion goals.',
                'Set up keyword-focused Google Ads structures and interpret Web Analytics metrics logically.'
            ],
            relatedIds: ['ai-tools-digital-marketing', 'web-designing-frontend-development', 'ai-assisted-content-creation']
        },

        // =====================================================================
        // 20. Graphic Designing
        // =====================================================================
        'graphic-designing': {
            introduction: 'Comprehensive creative media training transforming learners into confident visual communicators across Adobe Photoshop, Adobe Illustrator, Adobe InDesign, CorelDRAW, AI-Powered Graphic Design Tools, Logo Design & Brand Identity, and Commercial Advertising layouts.',
            objectives: [
                'Apply core visual design theory—typography hierarchy, color harmony, balance, and grid alignment.',
                'Master raster photo manipulation, retouching, and digital compositing in Adobe Photoshop.',
                'Create precision scalable vector logos, icons, and illustrations in Adobe Illustrator and CorelDRAW.',
                'Design multi-page commercial catalogs, brochures, and magazines cleanly in Adobe InDesign.',
                'Integrate modern AI-powered design tools responsibly for moodboards, backgrounds, and creative concepting.'
            ],
            whatStudentsWillLearn: [
                'Adobe Photoshop: Non-destructive masking, Smart Objects, color grading, retouching & posters',
                'Adobe Illustrator: Pen tool vector mastery, Shape Builder, typography customization & SVG icons',
                'CorelDRAW: Commercial flex banners, vector packaging die-lines, cards & print-ready templates',
                'Adobe InDesign: Multi-page grids, master pages, text wrapping, catalogs & brochures',
                'AI-Powered Graphic Design Tools: Generative fill, quick concept mockups & upscale workflows',
                'Logo Design, Brand Identity Guides & Creative Advertising Communication'
            ],
            prerequisites: '10th or 12th pass learners with visual creativity and basic computer comfort.',
            modules: [
                {
                    title: 'Module 01: Visual Design Principles & Color Theory',
                    summary: 'Building timeless graphic judgment across hierarchy, typography, and color.',
                    topics: [
                        'Elements & Principles of Design (Contrast, Alignment, Proximity, White Space)',
                        'Color Psychology, Harmonies & Color Modes (RGB for Screens vs CMYK for Print)',
                        'Typography Fundamentals: Serif, Sans-Serif, Pairing, Leading & Kerning',
                        'Raster vs Vector Graphics & DPI/PPI Resolution Essentials'
                    ]
                },
                {
                    title: 'Module 02: Adobe Photoshop – Raster Compositing & Retouching',
                    summary: 'Mastering photo editing, masking, and social/advertising posters.',
                    topics: [
                        'Layers, Blending Modes, Adjustment Layers & Smart Objects',
                        'Advanced Selections: Pen Tool Cutouts, Select & Mask Hair Edges',
                        'Photo Retouching: Spot Healing, Clone Stamp, Frequency Basics & Skin Tone Match',
                        'Shadow/Lighting Matching, Color Grading & Advertising Poster Design'
                    ]
                },
                {
                    title: 'Module 03: Adobe Illustrator & CorelDRAW – Vector Graphics Mastery',
                    summary: 'Creating crisp scalable logos, icons, packaging, and print banners.',
                    topics: [
                        'Adobe Illustrator: Precision Pen Tool, Bezier Curves, Pathfinder & Shape Builder',
                        'Custom Vector Typography, Gradients & Brand Icon Sets',
                        'CorelDRAW Essentials: Commercial Vector Tools, PowerClip & Node Editing',
                        'Print Packaging Die-Lines, Product Labels, Flex Banners & Wedding/Event Cards'
                    ]
                },
                {
                    title: 'Module 04: Adobe InDesign & Editorial Brand Layouts',
                    summary: 'Multi-page brochures, portfolios, magazines, and brand guidelines.',
                    topics: [
                        'InDesign Grids, Columns, Master Pages & Page Numbering',
                        'Paragraph/Character Styles, Image Linking & Text Flow Management',
                        'Designing Company Profiles, Multi-Page Product Catalogs & Brand Books',
                        'Exporting Interactive Screen PDFs vs Print-Ready Bleed PDFs'
                    ]
                },
                {
                    title: 'Module 05: Logo Identity, Advertising & AI Design Tools',
                    summary: 'End-to-end commercial branding enhanced with modern AI graphic workflows.',
                    topics: [
                        'Logo Design Process: Brief, Sketching, Geometric Grids & Brand Identity Systems',
                        'Creative Advertising & Visual Communication: Social Ads, Hoardings & Print Campaigns',
                        'Integrating AI-Powered Graphic Tools: Generative Fill, Background Expansion & Mockups',
                        'Licensing Awareness, Client Revisions & Building a Strong Behance/Print Portfolio'
                    ]
                }
            ],
            practicalExercises: [
                'Manipulate a composite retail ad poster in Adobe Photoshop combining 3 images with matched lighting and shadows.',
                'Vectorize a sketch into a geometric brand logo in Adobe Illustrator complete with light/dark lockups.',
                'Design a die-cut product box label and large outdoor banner print file inside CorelDRAW.',
                'Assemble an 8-page corporate brochure in Adobe InDesign using linked Illustrator vectors and Photoshop visuals.',
                'Use AI Generative Fill inside Photoshop to seamlessly extend a portrait photo cleanly into a wide social banner.'
            ],
            projects: [
                'Complete Brand Identity Suite: Custom logo mark, color palette, typography pairing, visiting card, letterhead, and brand guideline booklet.',
                'Commercial Ad & Packaging Campaign: Social carousel ad series paired with print-ready packaging layout.'
            ],
            skills: [
                'Adobe Photoshop Compositing & Retouching',
                'Adobe Illustrator Vector & Logo Design',
                'CorelDRAW Commercial Print Artwork',
                'Adobe InDesign Multi-Page Publishing',
                'AI-Powered Design Asset Integration',
                'Brand Identity & Advertising Visual Communication'
            ],
            careerOpportunities: [
                'Graphic Designer',
                'Brand Identity & Logo Designer',
                'Social Media Creative Designer',
                'Commercial Print & Packaging Designer',
                'Freelance Visual Communication Artist'
            ],
            assessment: 'Design Principles Critique, Practical Multi-Software Production Exam (Photoshop + Illustrator + CorelDRAW + InDesign), and Final Brand Portfolio Defense.',
            learningOutcomes: [
                'Select the right software across Photoshop, Illustrator, InDesign, and CorelDRAW for every creative brief.',
                'Build cohesive brand identity kits and persuasive visual advertisements grounded in design principles.',
                'Integrate AI graphic generation tastefully alongside manual vector/raster finishing for commercial quality.'
            ],
            relatedIds: ['desktop-publishing-dtp', 'ai-powered-graphic-design', '2d-animation-motion-graphics']
        }
    });
})(window);
