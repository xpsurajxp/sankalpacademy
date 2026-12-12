/**
 * Sankalp Computer Academy — Detailed Curriculum & Syllabus Registry (Part 3: Courses 21–30)
 * Categories 08 (DTP), 09 (Video Editing), 10 (Audio Editing), 11 (2D Animation), 12 (3D Animation), 13 (Artificial Intelligence 26–30)
 */
(function (global) {
    const registry = global.COURSE_SYLLABUSES = global.COURSE_SYLLABUSES || {};

    Object.assign(registry, {
        // =====================================================================
        // 21. Desktop Publishing & Page Layout Design (DTP)
        // =====================================================================
        'desktop-publishing-dtp': {
            introduction: 'Specialized print production & commercial publishing training focusing squarely on exact typesetting, offset/digital pre-press accuracy, and multi-page publication workflows using CorelDRAW, Adobe PageMaker, and Adobe InDesign for books, magazines, newspapers, forms, and print media.',
            objectives: [
                'Master precision print measurement systems (Points, Picas, Millimeters, Margins, Bleed & Slug).',
                'Create clean bilingual stationery, invitations, bills, certificates, and banners in CorelDRAW.',
                'Produce rapid classic book typesetting, examination papers, and multi-column forms in Adobe PageMaker.',
                'Design modern modular magazines, catalogs, and multi-column newspapers in Adobe InDesign.',
                'Prepare error-free CMYK print separation packages, font embedding, and press-ready PDFs.'
            ],
            whatStudentsWillLearn: [
                'CorelDRAW Print Production: Node Precision, Bilingual Font Management, Bill Books & Offset Templates',
                'Adobe PageMaker Classic Workflows: Story Editor, Column Guides, Master Pages & Math/Exam Typesetting',
                'Adobe InDesign Publication Systems: Grid Systems, Styles, Text Wrap, TOC & Data Merge',
                'Book, Magazine & Newspaper Designing: Spine Sizing, Folios, Bylines, Drop Caps & Callout Boxes',
                'Print Media Designing: CMYK Color Swatches, Overprint Checks, Preflight & Bleed/Trim Marks'
            ],
            prerequisites: '10th pass; bilingual English/Hindi typing interest helpful for commercial publishing offices.',
            modules: [
                {
                    title: 'Module 01: Typography, Bilingual Typesetting & Print Pre-Press Foundations',
                    summary: 'Understanding commercial printing specs, paper sizes, margins, and fonts.',
                    topics: [
                        'International & Indian Paper Sizes (A3, A4, A5, Legal, Broadsheet & Tabloid)',
                        'Typography Measurement: Points, Leading, Tracking, Hyphenation & Orphan/Widow Rules',
                        'Working with Bilingual Fonts (English + Hindi Kruti Dev / Unicode) in Print Apps',
                        'Pre-Press Essentials: CMYK vs Spot Pantone Inks, Bleed, Trim & Safe Zones'
                    ]
                },
                {
                    title: 'Module 02: CorelDRAW for Commercial Print & Job Work',
                    summary: 'Everyday print shop templates, invoices, wedding cards, banners, and labels.',
                    topics: [
                        'CorelDRAW Document Presets, Rulers, Guidelines & Snap Objects',
                        'Vector Drawing, Artistic Text vs Paragraph Text & Contour/Blend Effects',
                        'Designing Bill Books, Receipts, Letterheads, ID Cards & Invitation Layouts',
                        'Large-Format Flex Banners, Handbills & Print Imposition Basics',
                        'Convert Text to Curves & Export Print-Ready Corel/PDF Press Files'
                    ]
                },
                {
                    title: 'Module 03: Adobe PageMaker for Rapid Book & Document Layout',
                    summary: 'Fast long-text typesetting still used widely in regional publishing houses.',
                    topics: [
                        'PageMaker Workspace, Master Pages, Automatic Page Numbering & Column Guides',
                        'Story Editor Text Cleanup, Find/Replace & Importing Rich Text',
                        'Control Palette Precision for Paragraphs, Tabs & Leader Dots (Index Creation)',
                        'Formatting School Question Papers, Coaching Notes, Books & Multi-Column Pamphlets',
                        'Booklet Building & PostScript / PDF Print Export Settings'
                    ]
                },
                {
                    title: 'Module 04: Adobe InDesign – Book, Magazine & Newspaper Designing',
                    summary: 'Modern multi-page editorial architecture and preflight verification.',
                    topics: [
                        'InDesign Modular Grids, Baseline Grids & Multiple Master Page Templates',
                        'Nested Paragraph, Character & Object Styles for Long Publications',
                        'Magazine & Newspaper Layouts: Mastheads, Bylines, Pull Quotes & Irregular Text Wrap',
                        'Book Cover Spine Calculation, Automatic Table of Contents & Index Generation',
                        'Preflight Panel Audits, Packaging Fonts/Links & Print-Ready CMYK PDF/X Export'
                    ]
                }
            ],
            practicalExercises: [
                'Typeset a bilingual 2-column school question paper and answer sheet inside Adobe PageMaker with tab leaders.',
                'Create a print-ready CMYK invoice book, certificate frame, and flex shop banner in CorelDRAW (all fonts converted to curves).',
                'Lay out an 8-page magazine feature combining baseline grid typography, drop caps, and text-wrapped photos in InDesign.',
                'Calculate spine thickness for a 200-page paperback book and package the full cover file cleanly with bleed marks.'
            ],
            projects: [
                'Regional Newspaper Edition Spread: 4-page broadsheet layout featuring masthead, multi-column news stories, classified ads, and image captions.',
                'Commercial Print Shop Starter Kit: Bill book, ID card batch, brochure, and formatted coaching book chapter ready for offset press.'
            ],
            skills: [
                'CorelDRAW Offset & Banner Print Artwork',
                'Adobe PageMaker Fast Book & Exam Typesetting',
                'Adobe InDesign Magazine & Newspaper Layouts',
                'Bilingual English & Hindi Typesetting Accuracy',
                'Book Cover Spine & Grid Sizing',
                'CMYK Pre-Press, Bleed & Preflight Verification'
            ],
            careerOpportunities: [
                'Desktop Publishing (DTP) Operator',
                'Book, Newspaper & Magazine Typesetter',
                'Commercial Offset Print Designer',
                'Educational Material & Coaching Book Layout Artist'
            ],
            assessment: 'Timed Bilingual Typesetting Test, CorelDRAW/PageMaker/InDesign Production Tasks, and Final Print Package Preflight Audit.',
            learningOutcomes: [
                'Produce error-free, properly margined publications across CorelDRAW, Adobe PageMaker, and Adobe InDesign.',
                'Manage complex long-form books, newspapers, and commercial stationery jobs smoothly under print deadlines.',
                'Export clean CMYK PDFs with proper bleeds, embedded/curved fonts, and crisp print resolutions.'
            ],
            relatedIds: ['graphic-designing', 'adca', 'ai-powered-graphic-design']
        },

        // =====================================================================
        // 22. Video Editing & Post-Production
        // =====================================================================
        'video-editing-post-production': {
            introduction: 'Master complete modern post-production across dual NLE industry powerhouses (Adobe Premiere Pro and DaVinci Resolve), visual compositing and motion titles (Adobe After Effects and DaVinci Resolve Fusion), seamless video transitions & special effects, and cinematic colour correction & colour grading.',
            objectives: [
                'Organize footage bins, proxies, sequences, and multi-track timelines cleanly across Premiere Pro and DaVinci Resolve.',
                'Execute rhythmic cuts (J/L cuts, match cuts, speed ramps) and narrative pacing for ads, YouTube, and events.',
                'Build custom animated titles, chroma-key composites, and VFX inside Adobe After Effects and DaVinci Resolve Fusion.',
                'Apply stylized video transitions cleanly alongside clean dialogue audio leveling and SFX design.',
                'Perform balanced colour correction (scopes/exposure/white balance) and creative colour grading.'
            ],
            whatStudentsWillLearn: [
                'Adobe Premiere Pro: Project panels, Three-Point Editing, Multi-Cam sync, Keyframes, Lumetri Color & Media Encoder',
                'DaVinci Resolve: Media/Cut/Edit/Color/Fairlight/Deliver tabs, Node-based editing & speed pipelines',
                'Adobe After Effects: Layers, Motion Tracking, Green Screen Chroma Key, Titles & Text Effects',
                'DaVinci Resolve Fusion: Node-based compositing trees, Paint cleanups, Green Screen & VFX overlays',
                'Video Transitions & Special Effects: Whip pans, mask wipes, speed ramps, motion blur & VFX integration',
                'Colour Correction & Colour Grading: Scopes (Waveform/Parade/Vectorscope), Skin Tones, Curves, LUTs & Looks'
            ],
            prerequisites: '10th / 12th pass or digital video creators with basic PC navigation skills.',
            modules: [
                {
                    title: 'Module 01: Post-Production Foundations & Adobe Premiere Pro',
                    summary: 'Storytelling grammar, frame rates, and multi-track NLE editing in Premiere Pro.',
                    topics: [
                        'Video Standards: Resolutions (1080p/4K), Aspect Ratios (16:9 & 9:16), Codecs & Frame Rates',
                        'Premiere Pro Workspace, Media Bin Organization & Proxy Workflows',
                        'Timeline Cutting: Razor, Ripple/Rolling Edit, J-Cuts, L-Cuts & Match Cuts',
                        'Audio Sync, Voiceover Ducking, Essential Sound & Keyframed Speed Ramps',
                        'Premiere Pro Graphics, Essential Titles & H.264/ProRes Export'
                    ]
                },
                {
                    title: 'Module 02: DaVinci Resolve Editing & Fairlight Basics',
                    summary: 'Fast turnaround editing and integrated sound balancing inside DaVinci Resolve.',
                    topics: [
                        'DaVinci Resolve Database, Media Pool & Cut Page Rapid Assembly',
                        'Edit Page Precision Trimming, Compound Clips & Adjustment Layers',
                        'Fairlight Audio Essentials: Noise Reduction, EQ & Dialogue Loudness Target',
                        'Deliver Page Presets for YouTube, Instagram Reels & Client Masters'
                    ]
                },
                {
                    title: 'Module 03: Transitions, VFX & Compositing (After Effects & Resolve Fusion)',
                    summary: 'Creating clean special effects, tracking, green-screen keying, and motion overlays.',
                    topics: [
                        'Adobe After Effects Interface: Compositions, Keyframes & Graph Editor Easing',
                        'Custom Transitions & Special Effects: Mask Reveals, Whip Pans, Glitch & Light Leaks',
                        'Chroma Key (Green Screen) Cleanups using Ultra Key, Keylight & Delta Keyer',
                        'Motion Tracking, Planar Tracking & Object Replacement Basics',
                        'DaVinci Resolve Fusion Node Workflow: Merging MediaIn, Color, Transforms & VFX Nodes'
                    ]
                },
                {
                    title: 'Module 04: Colour Correction & Colour Grading',
                    summary: 'Using video scopes accurately for balanced tones and cinematic visual moods.',
                    topics: [
                        'Colour Correction vs Colour Grading Explained Clearly',
                        'Reading Video Scopes Accurately: Waveform, RGB Parade & Vectorscope (Skin Tone Line)',
                        'Primary Exposure, Contrast, Shadows/Highlights & White Balance Matching Across Cameras',
                        'Secondary Grading in Resolve & Premiere Lumetri: Power Windows, Qualifiers & Tracked Masks',
                        'Creative Colour Looks, Film Emulation & Applying LUTs Tastefully Without Clipping'
                    ]
                }
            ],
            practicalExercises: [
                'Cut a fast-paced 60-second promotional video in Adobe Premiere Pro combining A-roll dialogue, B-roll cutaways, J-cuts, and music beats.',
                'Assemble a matching multi-clip reel using DaVinci Resolve Cut/Edit pages cleanly synced to background percussion.',
                'Remove a green-screen studio backdrop inside both After Effects Keylight and Resolve Fusion Delta Keyer cleanly with spill suppression.',
                'Create 3 custom seamless mask-wipe transitions matching foreground camera movement.',
                'Balance 4 mismatched daylight/indoor camera shots in DaVinci Resolve Color Nodes matching skin tones cleanly on the Vectorscope.'
            ],
            projects: [
                'Commercial Product Ad Edit: 30-second high-impact video edited in Premiere Pro featuring After Effects callout titles and polished colour grading.',
                'Short Documentary / Highlight Film: Complete DaVinci Resolve edit incorporating Fusion composite title graphics, Fairlight audio balance, and cinematic look.'
            ],
            skills: [
                'Adobe Premiere Pro Multi-Track NLE Editing',
                'DaVinci Resolve Edit, Color & Deliver Workflows',
                'Adobe After Effects Compositing & VFX',
                'DaVinci Resolve Fusion Node Effects',
                'Custom Transitions, Masking & Chroma Key',
                'Scope-Based Colour Correction & Cinematic Grading'
            ],
            careerOpportunities: [
                'Video Editor (YouTube, Social & Commercial)',
                'Post-Production & Reels/Shorts Editor',
                'Junior VFX & Compositing Artist',
                'Colour Correction & Grading Assistant',
                'Event & Studio Video Production Editor'
            ],
            assessment: 'Timed Raw-Footage Editing Challenge, Green-Screen & Motion Tracking Practical, Scope Colour Grading Test, and Final Reel Review.',
            learningOutcomes: [
                'Edit compelling, tightly paced narrative and commercial videos cleanly inside both Premiere Pro and DaVinci Resolve.',
                'Design custom transitions, green-screen composites, and animated titles across After Effects and Fusion.',
                'Read RGB scopes confidently to match shots and build consistent cinematic colour grades.'
            ],
            relatedIds: ['audio-editing-sound-design', '2d-animation-motion-graphics', 'ai-tools-video-image-creation']
        },

        // =====================================================================
        // 23. Audio Editing & Sound Design
        // =====================================================================
        'audio-editing-sound-design': {
            introduction: 'Dedicated practical sound training focused on capturing clean studio/desktop voiceovers, removing hum, hiss, and room echo, mixing music with clear vocal ducking, and mastering crisp audio tracks using Adobe Audition and Audacity.',
            objectives: [
                'Understand sound wave properties (Frequency, Amplitude/dBFS, Bit Depth, Sample Rate & Stereo vs Mono).',
                'Configure microphones cleanly for distortion-free voice recording while minimizing room reflections.',
                'Master non-destructive Multitrack mixing and precise Waveform editing in Adobe Audition.',
                'Execute clean open-source recording, podcast editing, and batch cleanup in Audacity.',
                'Eliminate background noise, clicks, sibilance, and volume inconsistencies using EQ, Compression, and De-Noise chains.'
            ],
            whatStudentsWillLearn: [
                'Audio Foundations: Decibels (dBFS), Clipping Prevention, 48kHz/24-bit Standards & File Formats (WAV/MP3/AAC)',
                'Vocal & Studio Recording: Mic polar patterns, Gain staging, Pop filter placement & Breath control',
                'Audacity Mastery: Recording narration, Truncate Silence, Noise Profile Reduction, Envelope ducking & Exports',
                'Adobe Audition Studio: Waveform & Spectral Frequency Display, Repair brushes & Multitrack Sessions',
                'Noise Reduction & Restoration: Adaptive Noise Reduction, DeEsser, DeClicker & High-Pass filtering',
                'Audio Mixing & Mastering: Parametric EQ, Dynamics Compression, Stereo panning, SFX layering & LUFS Normalization'
            ],
            prerequisites: '10th pass; suitable for podcasters, educators, YouTubers, video editors, and voice artists.',
            modules: [
                {
                    title: 'Module 01: Digital Sound Fundamentals & Audio Recording',
                    summary: 'Acoustics basics, gain staging, and capturing clean narration.',
                    topics: [
                        'Properties of Sound: Frequency (Hz), Loudness (dBFS / LUFS) & Dynamic Range',
                        'Sample Rates (44.1kHz vs 48kHz), Bit Depth (16/24-bit) & Lossless vs Compressed Audio',
                        'Microphone Types (Dynamic vs Condenser), Pop Filters & Room Acoustics Fixes',
                        'Proper Gain Staging (-12dB to -6dB Peaks) & Preventing Digital Clipping'
                    ]
                },
                {
                    title: 'Module 02: Practical Audio Editing & Podcasting in Audacity',
                    summary: 'Fast, clean vocal editing and restoration using open-source tools.',
                    topics: [
                        'Audacity Interface, Recording Setup & Latency Compensation',
                        'Non-Clipped Cutting, Split Clips, Silence Generation & Fade-Ins/Outs',
                        'Noise Reduction Profiles: Capturing Room Noise & Clean Threshold Subtraction',
                        'Truncate Silence, Auto-Duck Music Tracks & Batch Macro Chains',
                        'Multi-Track Export Settings for Podcasts (MP3 / WAV Masters)'
                    ]
                },
                {
                    title: 'Module 03: Adobe Audition – Waveform, Spectral Repair & Multitrack Mixing',
                    summary: 'Industry audio post-production workflows and visual frequency healing.',
                    topics: [
                        'Adobe Audition Waveform Editor vs Non-Destructive Multitrack Sessions',
                        'Spectral Frequency Display: Painting Out Coughs, Door Slams & Ringing Tones',
                        'Clip Gain, Crossfades, Track Keyframing & Automatic Audio Ducking Behind Speech',
                        'Essential Sound Panel Presets (Dialogue, Music, SFX, Ambience)',
                        'Syncing Video Reference Clips & Exporting Broadcast WAV Mixdowns'
                    ]
                },
                {
                    title: 'Module 04: Noise Reduction, Sound Enhancement & Mastering',
                    summary: 'Polishing voice presence cleanly for commercial ads, lessons, and podcasts.',
                    topics: [
                        'Noise Removal Chain: High-Pass Filter (80–100Hz), DeNoise, DeHum & DeClick',
                        'Parametric Equalizer (EQ): Cutting Mud, Adding Vocal Presence & Avoiding Sibilance',
                        'DeEsser & Dynamics Compression for Consistent Listening Volume',
                        'Subtle Reverb & Sound Effects Layering for Video Storytelling',
                        'Final Loudness Normalization (-14 to -16 LUFS) & Hard Limiter Peak Ceilings'
                    ]
                }
            ],
            practicalExercises: [
                'Record a 60-second voiceover narration in Audacity keeping clean peaks (-10dB) without room echo or clipping.',
                'Restore a noisy fan/street recording in Adobe Audition Spectral View removing impulsive clicks cleanly.',
                'Apply a structured EQ + DeEsser + Compressor rack transforming a raw narration clip into broadcast vocal clarity.',
                'Mix a 3-track podcast intro combining intro/outro background music, automated ducking, voiceover, and transitional SFX.'
            ],
            projects: [
                'Clean Podcast / Educational Episode Master: Complete edited 3–5 minute multi-speaker/narration production exported to -16 LUFS.',
                'Video Audio Sweetening Mix: Cleaned dialogue synced with ambient background music and layered SFX in Adobe Audition.'
            ],
            skills: [
                'Microphone Gain Staging & Clean Voice Recording',
                'Audacity Editing, Ducking & Batch Cleanup',
                'Adobe Audition Spectral Repair & Multitrack Mixing',
                'Noise Reduction, De-Hum & De-Essing',
                'Parametric EQ & Vocal Dynamics Compression',
                'Broadcast / Web Loudness Mastering (LUFS)'
            ],
            careerOpportunities: [
                'Audio & Podcast Editor',
                'Sound Enhancement & Restoration Assistant',
                'Voiceover Recording & Mixing Support',
                'YouTube / Educational Content Audio Editor'
            ],
            assessment: 'Audio Cleanup & Spectral Repair Practical, Voiceover Mixing Evaluation, and Mastered Audio Project Submission.',
            learningOutcomes: [
                'Record crisp voice tracks cleanly without background clutter or digital clipping.',
                'Repair problematic recordings using Spectral Display and adaptive noise filters.',
                'Mix voice, background music, and sound effects together cleanly at balanced web loudness standards.'
            ],
            relatedIds: ['video-editing-post-production', '2d-animation-motion-graphics', 'ai-tools-video-image-creation']
        },

        // =====================================================================
        // 24. 2D Animation & Motion Graphics
        // =====================================================================
        '2d-animation-motion-graphics': {
            introduction: 'Master classic and contemporary 2D animation pipelines across Adobe Animate and Toon Boom Harmony—combining Disney’s foundational 12 animation principles, expressive character rigs & lip-sync, modern 2D motion graphics, and commercial animated logos & kinetic typography design.',
            objectives: [
                'Apply core animation principles (Timing, Spacing, Squash & Stretch, Anticipation, Follow-Through) smoothly.',
                'Animate clean vector frame-by-frame sequences, symbols, bone rigs, and lip-sync dialogue in Adobe Animate.',
                'Build studio-grade character hierarchies, Master Pegs, Deformers, and Node compositing basics in Toon Boom Harmony.',
                'Design energetic 2D explainer motion graphics, icons, infographics, and scene transitions.',
                'Produce slick animated brand logo reveals and dynamic kinetic typography reels.'
            ],
            whatStudentsWillLearn: [
                '12 Principles of Animation applied practically to arcs, easing & weight',
                'Adobe Animate Studio: Frame-by-frame Onion Skinning, Symbols, Classic/Shape/Motion Tweens & Lip-Sync',
                'Toon Boom Harmony Pipeline: Vector Drawing, Peg Hierarchies, Cut-Out Rigging, Curve Deformers & Xsheet',
                '2D Character Animation: Walk cycles, blinking, facial expression swaps & dialogue acting',
                '2D Motion Graphics: Explainer infographic elements, smooth ease curves & shape morphing',
                'Animated Logo & Typography Design: Intro stings, kinetic title reveals & clean MP4/GIF/SVG exports'
            ],
            prerequisites: '10th / 12th pass learners with creative interest; graphic design familiarity helpful.',
            modules: [
                {
                    title: 'Module 01: 12 Principles of Animation & Motion Timing',
                    summary: 'Giving lifelike weight, appeal, and fluid energy to moving artwork.',
                    topics: [
                        'Visual Storytelling, Storyboarding & Rough Animatics',
                        'Squash & Stretch, Anticipation, Staging & Pose-to-Pose vs Straight-Ahead',
                        'Timing, Spacing Charts & Ease-In / Ease-Out Motion Curves',
                        'Arcs, Secondary Action, Follow-Through & Overlapping Action'
                    ]
                },
                {
                    title: 'Module 02: Adobe Animate – Frame Animation & Character Basics',
                    summary: 'Clean vector timeline workflows, tweens, and interactive exports.',
                    topics: [
                        'Adobe Animate Workspace, Vector Brush Tools & Layer Types',
                        'Classic Tweens, Shape Tweens, Motion Guides & Onion Skinning',
                        'Graphic Symbols, Lip-Sync Frame Picker & Basic Bone Tool Rigging',
                        'Virtual Camera Pans/Zooms & Exporting Crisp HD Video / HTML5 Canvas'
                    ]
                },
                {
                    title: 'Module 03: Toon Boom Harmony & 2D Character Animation',
                    summary: 'Professional studio cut-out rigging, deformers, and character cycles.',
                    topics: [
                        'Toon Boom Harmony Interface, Drawing Tools & Colour Palettes (Art Layers)',
                        'Character Model Sheets & Preparing Clean Cut-Out Puppet Parts',
                        'Building Peg Hierarchies, Pivot Placement & Parent-Child Bone Chains',
                        'Bone & Curve Deformers for Smooth Limbs & Cloth Movement',
                        'Animating Character Walk Cycles, Head Turns & Facial Acting Swaps'
                    ]
                },
                {
                    title: 'Module 04: 2D Motion Graphics, Animated Logos & Kinetic Typography',
                    summary: 'Commercial brand motion design, explainer scenes, and social title stings.',
                    topics: [
                        '2D Motion Graphics Fundamentals: Geometric Shape Morphs & UI Explainer Icons',
                        'Animated Infographic Charts, Counters & Smooth Camera Transitions',
                        'Animated Logo Reveal Design: Trace Reveals, Bounce Locks & Brand Stings',
                        'Kinetic Typography: Synchronizing Animated Titles Cleanly to Voice/Music Rhythm'
                    ]
                }
            ],
            practicalExercises: [
                'Animate a bouncing heavy vs light ball exercise demonstrating squash/stretch and arc spacing cleanly.',
                'Design a vector character cut-out in Adobe Animate or Toon Boom Harmony performing a smooth 24-frame walk cycle.',
                'Sync a 10-second character voice clip cleanly using Graphic Symbol mouth swaps.',
                'Create a sleek 5-second animated logo sting and kinetic lyric/quote video synced cleanly to audio beats.'
            ],
            projects: [
                '2D Character Mini-Short: 15–20 second animated scene featuring a rigged character performing lip-synced dialogue and movement.',
                'Brand Motion Explainer Reel: Custom animated logo sting paired with animated infographic callouts and kinetic typography.'
            ],
            skills: [
                'Animation Principles & Easing Graph Control',
                'Adobe Animate Vector Timeline & Lip-Sync',
                'Toon Boom Harmony Rigging & Cut-Out Character Work',
                '2D Character Walk & Expression Cycles',
                '2D Motion Graphics & Explainer Animation',
                'Animated Brand Logos & Kinetic Type Design'
            ],
            careerOpportunities: [
                '2D Animator (Junior Studio Level)',
                'Motion Graphics Designer',
                'Explainer & Reels Animation Creator',
                'Character Rigger Assistant (Toon Boom / Animate)'
            ],
            assessment: 'Animation Timing Principles Test, Character Cycle Practical, Animated Logo/Typography Task, and Reel Critique.',
            learningOutcomes: [
                'Apply believable motion timing, weight, and anticipation curves instead of stiff robotic keyframes.',
                'Rig and animate expressive 2D characters smoothly inside Adobe Animate and Toon Boom Harmony.',
                'Deliver broadcast/social-ready animated brand logos and dynamic motion graphic packages.'
            ],
            relatedIds: ['graphic-designing', 'video-editing-post-production', '3d-animation-visualization']
        },

        // =====================================================================
        // 25. 3D Animation & Visualization
        // =====================================================================
        '3d-animation-visualization': {
            introduction: 'Comprehensive 3D modeling, animation, and architectural visualization training spanning open-source industry favorite Blender alongside Autodesk Maya, Maxon Cinema 4D, and Sweet Home 3D—teaching hard-surface & organic modeling, UV unwrapping, PBR texturing, studio lighting, rendering, character animation, and photorealistic architectural/product scenes.',
            objectives: [
                'Navigate 3D viewports, transformation axes, and polygonal topology cleanly in Blender, Maya, and Cinema 4D.',
                'Model detailed props, product mockups, interior rooms, and stylized character assets without N-gon artifacts.',
                'Unwrap UVs cleanly and build physically based (PBR) shaders, textures, and procedural materials.',
                'Set up realistic 3-point, HDRI, and architectural interior lighting rendered via Cycles, Arnold/Standard engines.',
                'Rig/animate 3D props and characters alongside dedicated interior planning & walkthroughs in Sweet Home 3D.'
            ],
            whatStudentsWillLearn: [
                'Blender Studio Pipeline: Mesh modeling, Subdivision workflows, Sculpt basics, UV Editing, Shader Nodes, Cycles/Eevee',
                'Autodesk Maya Essentials: NURBS & Poly modeling, Outliner hierarchies, Graph Editor & Character Rigging/Animation',
                'Maxon Cinema 4D Workflows: MoGraph Cloners, Effectors, Product Motion, Cameras & Broadcast Renders',
                'Sweet Home 3D Architectural Planning: Floor tracing, Walls, Doors/Windows, Furniture layout & Virtual Tours',
                '3D Modelling & Texturing: Clean Quads topology, PBR maps (Albedo, Roughness, Normal, Metallic)',
                'Lighting, Rendering, 3D Character Keyframing & Product / Architectural Visualization Walkthroughs'
            ],
            prerequisites: '12th pass or design/architecture enthusiasts; comfortable with spatial geometry and creative workflows.',
            modules: [
                {
                    title: 'Module 01: 3D Foundations, Modeling & Texturing in Blender',
                    summary: 'Core polygonal geometry, modifiers, UVs, and physically based shading.',
                    topics: [
                        '3D Coordinate Space, Viewport Navigation & Poly Components (Vertex, Edge, Face)',
                        'Blender Edit Mode Toolset: Extrude, Inset, Bevel, Loop Cut & Modifier Stack',
                        'Hard-Surface Prop & Product Modeling with Subdivision Surfaces',
                        'UV Unwrapping Seams, Texture Coordinates & PBR Material Nodes (Diffuse, Roughness, Bump)',
                        'Introductory Sculpting & Procedural Textures Overview'
                    ]
                },
                {
                    title: 'Module 02: Lighting, Camera Rendering & 3D Character Animation (Blender & Maya)',
                    summary: 'Illuminating scenes dramatically and breathing keyframed life into 3D rigs.',
                    topics: [
                        'Studio Lighting: Three-Point Setups, Area Lights, HDRIs & Shadow Control',
                        'Camera Focal Lengths, Depth of Field & Cycles / Eevee / Arnold Rendering Settings',
                        'Autodesk Maya Interface: Modeling Workflows, Outliner & Animation Graph Editor',
                        'Armatures, Joint Skeletons, Weight Painting Overview & FK/IK Rig Controls',
                        'Animating 3D Walk Cycles, Prop Interactions & Camera Flythrough Paths'
                    ]
                },
                {
                    title: 'Module 03: Motion Product Visualization in Cinema 4D',
                    summary: 'Clean commercial product motion using procedural MoGraph tools.',
                    topics: [
                        'Maxon Cinema 4D Object Hierarchy, Generators & Deformers',
                        'MoGraph Cloners, Random/Step Effectors & Dynamic Product Reveals',
                        'Studio Product Texturing (Glass, Brushed Metal, Matte Packaging)',
                        'Multi-Pass Render Output & Compositing Prep'
                    ]
                },
                {
                    title: 'Module 04: Architectural Planning & Interior Visualization (Sweet Home 3D + 3D Studio)',
                    summary: 'Floor-to-ceiling interior architecture from rapid floor layouts to photoreal rooms.',
                    topics: [
                        'Sweet Home 3D Workspace: Setting Scale Plans, Drawing Walls & Floor Areas',
                        'Placing Doors, Windows, Stairs, Kitchen/Living Furniture & Importing 3D Assets',
                        'Adjusting Natural Sunlight, Interior Room Lamps & Virtual Walkthrough Videos',
                        'High-Detail Interior Room Modeling & Photorealistic Architectural Rendering in Blender',
                        'Assembling a Cohesive Product & Architectural Visualization Showreel'
                    ]
                }
            ],
            practicalExercises: [
                'Model, UV-unwrap, and texture a studio product bottle or tech gadget cleanly inside Blender with PBR materials.',
                'Configure a 3-point studio light stage and HDRI reflection map rendering clean noise-free Cycles frames.',
                'Animate a bouncing/acting prop and basic rigged character pose transition inside Maya/Blender.',
                'Design a procedural spinning product reveal grid using Cinema 4D MoGraph Cloners & Effectors.',
                'Build an apartment floor plan inside Sweet Home 3D complete with interior lighting, custom textures, and rendered room snapshots.'
            ],
            projects: [
                'Product Commercial Visualization Render: Detailed 3D product scene showcasing studio lighting, PBR materials, and animated camera turntable.',
                'Modern Living Room Architectural Visualization: Interior layout planned in Sweet Home 3D and rendered with detailed lighting and walkthrough camera.'
            ],
            skills: [
                '3D Polygonal Modeling & UV Texturing',
                'Blender Shader Nodes & Cycles/Eevee Rendering',
                'Autodesk Maya Animation & Rigging Foundations',
                'Maxon Cinema 4D MoGraph Product Visualization',
                'Sweet Home 3D Floor Planning & Interior Design',
                '3D Studio Lighting & Architectural Visualization'
            ],
            careerOpportunities: [
                '3D Modeler & Asset Artist (Junior Level)',
                'Architectural & Interior 3D Visualizer',
                'Product & Packaging 3D Renderer',
                '3D Motion Graphics / Animation Trainee'
            ],
            assessment: 'Topology & UV Inspection Test, Lighting/Material Scene Practical, Sweet Home 3D Room Build, and Capstone Showreel Review.',
            learningOutcomes: [
                'Model clean, properly unwrapped 3D assets avoiding stretched UVs and non-manifold topology.',
                'Illuminate and render atmospheric interior spaces and studio commercial products effectively.',
                'Navigate industry workflows smoothly across Blender, Maya, Cinema 4D, and Sweet Home 3D.'
            ],
            relatedIds: ['autocad', '2d-animation-motion-graphics', 'video-editing-post-production']
        },

        // =====================================================================
        // 26. Artificial Intelligence (AI) Fundamentals
        // =====================================================================
        'ai-fundamentals': {
            introduction: 'Build rock-solid AI literacy grounded in how modern Artificial Intelligence works—moving past buzzwords to understand Machine Learning vs Deep Learning, Large Language Models (LLMs), structured prompt engineering, practical workplace automation for study/office tasks, hallucination checking, privacy boundaries, and ethical AI usage.',
            objectives: [
                'Explain core AI concepts accurately: Narrow AI, Machine Learning, Neural Networks, and Generative AI.',
                'Understand how Large Language Models predict tokens, where context windows apply, and why errors occur.',
                'Master repeatable prompt engineering frameworks (Role, Context, Task, Constraints, Output Format).',
                'Use AI tools responsibly to summarize study material, structure documents, check formulas, and draft outlines.',
                'Evaluate outputs critically for factual accuracy, copyright risks, data privacy, and algorithmic bias.'
            ],
            whatStudentsWillLearn: [
                'AI History & Core Pillars: Rule-Based Systems vs Supervised/Unsupervised Machine Learning vs Deep Learning',
                'How Generative AI Works: Diffusion Models (Visuals) & Transformer LLMs (Text & Code)',
                'Prompt Engineering Mastery: Zero-shot, Few-shot, Role framing & Step-by-Step Reasoning prompts',
                'Everyday Study & Office Productivity: Summarization, Email Drafting, Excel Formula Help & Slide Outlining',
                'AI Limitations & Fact-Checking: Recognizing hallucinations, outdated cutoffs & verification habits',
                'Ethics, Data Privacy & Responsible AI Practices (Protecting personal/client data)'
            ],
            prerequisites: '10th / 12th pass learners, students, educators, or professionals with basic internet/PC fluency.',
            modules: [
                {
                    title: 'Module 01: Foundations of AI & Machine Learning',
                    summary: 'Demystifying how AI systems learn patterns from data.',
                    topics: [
                        'What Is Artificial Intelligence? Narrow AI vs Theoretical General AI',
                        'Traditional Programming Logic vs Machine Learning Data Training',
                        'Supervised, Unsupervised & Reinforcement Learning Overview with Everyday Examples',
                        'Neural Networks & Deep Learning Basics Explained Visually'
                    ]
                },
                {
                    title: 'Module 02: How Generative AI & Large Language Models Work',
                    summary: 'Understanding text, image, and multimodal AI capabilities and limits.',
                    topics: [
                        'Generative AI Overview: Discriminative vs Generative Systems',
                        'Large Language Models (LLMs), Tokens, Context Windows & Temperature Concepts',
                        'Introduction to Diffusion Models Behind AI Image Tools',
                        'Overview of Leading AI Ecosystems & Browser Tools'
                    ]
                },
                {
                    title: 'Module 03: Structured Prompt Engineering & Workplace Workflows',
                    summary: 'Getting reliable, well-structured answers cleanly from AI assistants.',
                    topics: [
                        'Core Prompt Architecture: Role + Context + Task + Format + Constraints',
                        'Few-Shot Prompting (Providing Examples) & Iterative Refinement Loops',
                        'Practical Office Tasks: Explaining Excel Formulas, Structuring Study Notes & Polishing Emails',
                        'Translating, Simplifying Complex Concepts & Brainstorming Study Quizzes'
                    ]
                },
                {
                    title: 'Module 04: Accuracy Verification, Privacy & AI Ethics',
                    summary: 'Working safely and credibly without falling for AI hallucinations.',
                    topics: [
                        'Understanding AI Hallucinations & Mandatory Source Verification Checklists',
                        'Data Privacy Rules: Never Pasting Aadhaar, Banking, Passwords or Confidential Records',
                        'Algorithmic Bias, Plagiarism Risks & Transparent Disclosure Habits',
                        'Planning Personal Career Resilience Alongside Evolving AI Tools'
                    ]
                }
            ],
            practicalExercises: [
                'Convert a vague 1-line request into a structured 5-part prompt generating a study timetable in table format.',
                'Audit 3 sample AI paragraphs deliberately seeded with factual/math inaccuracies and document corrected sources.',
                'Use Few-Shot examples to train an AI assistant to reformat raw unorganized notes into crisp meeting minutes.',
                'Draft a classroom data-privacy checklist flagging sensitive items never to input into public chatbots.'
            ],
            projects: [
                'Personal AI Study & Productivity Toolkit: Curated library of 10 tested, structured prompt templates for office, writing, and study workflows.',
                'Fact-Checking & AI Safety Dossier: Before/after demonstration comparing unprompted raw AI outputs against verified human-refined deliverables.'
            ],
            skills: [
                'AI & Machine Learning Conceptual Fluency',
                'Structured & Few-Shot Prompt Engineering',
                'Study & Office Workflow Acceleration',
                'Excel Formula & Document AI Troubleshooting',
                'Hallucination Detection & Fact Verification',
                'Data Privacy & Ethical AI Habits'
            ],
            careerOpportunities: [
                'AI-Proficient Office & Admin Executive',
                'Digital Literacy & Study Support Facilitator',
                'Readiness for Specialized AI Design / Marketing / Coding Tracks',
                'Workplace Productivity Coordinator'
            ],
            assessment: 'Conceptual AI Literacy Quiz, Prompt Refinement Practical Exam, and Final Verification Project Review.',
            learningOutcomes: [
                'Explain accurately how machine learning and generative AI systems operate without misconceptions.',
                'Engineer clear, repeatable prompts producing reliable tabular, summarized, or formatted drafts cleanly.',
                'Protect private data strictly while verifying generated facts before publication or workplace use.'
            ],
            relatedIds: ['ai-assisted-content-creation', 'ai-powered-graphic-design', 'python-programming']
        },

        // =====================================================================
        // 27. AI-Powered Graphic Design
        // =====================================================================
        'ai-powered-graphic-design': {
            introduction: 'Combine timeless visual design standards with cutting-edge generative image AI tools—teaching visual style prompting, moodboard prototyping, Photoshop Generative Fill & outpainting, AI background replacement, product packaging mockups, typography/layout integration, and vector cleanup for crisp client delivery.',
            objectives: [
                'Craft descriptive visual prompts controlling camera angle, studio lighting, art direction, and composition.',
                'Use AI generation rapidly for brand moodboards, product staging concepts, and seamless background scenes.',
                'Master non-destructive Photoshop Generative Fill, object removal, and outpainting workflows cleanly.',
                'Refine raw AI outputs—fixing artifacts, upscaling resolution, pairing sharp real fonts, and vectorizing symbols.',
                'Navigate image licensing, ethical illustration practices, and print CMYK safety requirements.'
            ],
            whatStudentsWillLearn: [
                'Visual Prompt Architecture: Subject, Medium, Lighting, Lens, Palette, Mood & Aspect Ratios',
                'Adobe Firefly / Photoshop Generative Workflows: Generative Expand, Object Removal & Scene Replacement',
                'AI Concepting & Mockup Tools: Creating fast Packaging, T-Shirt & Interior Wall Mockups',
                'Commercial Integration: Why never to trust AI-rendered garbled text — always layering clean typography manually',
                'Resolution Upscaling, Hand/Edge Artifact Repair & Raster-to-Vector Tracing Cleanups',
                'Print & Social Finalization: Converting generated artwork safely to CMYK or sharp social exports'
            ],
            prerequisites: 'Basic computer use; graphic design or Canva/Photoshop familiarity helpful.',
            modules: [
                {
                    title: 'Module 01: Visual Prompting & Art Direction for Designers',
                    summary: 'Controlling aesthetics, lighting, and visual styles intentionally via text prompts.',
                    topics: [
                        'Visual Prompt Anatomy: Subject, Framing, Lighting, Texture & Aesthetic Style Terms',
                        'Aspect Ratio Planning for Instagram Reels (9:16), Banners (16:9) & Posters (4:5)',
                        'Generating Rapid Visual Moodboards & Art Direction Explorations',
                        'Reference Image Weighting & Keeping Visual Consistency Across Assets'
                    ]
                },
                {
                    title: 'Module 02: Generative Editing & Background Staging',
                    summary: 'Seamless retouching, scene replacement, and canvas expansion inside modern tools.',
                    topics: [
                        'Photoshop Generative Fill: Adding Props, Extending Backgrounds & Removing Clutter',
                        'Clean Subject Masking paired with AI-Generated Product Studios & Shadows',
                        'Recoloring Objects & Seasonal Campaign Theme Switching',
                        'Generating Realistic Branded Packaging, Storefront & Apparel Mockups'
                    ]
                },
                {
                    title: 'Module 03: Typography Pairing, Artifact Fixing & Vector Cleanup',
                    summary: 'Transforming rough AI imagery into agency-grade commercial graphic files.',
                    topics: [
                        'Fixing Common AI Flaws: Crooked Lines, Garbled AI Text & Unnatural Hands/Objects',
                        'Removing Flawed Text & Composing Sharp Real Typography Layers in Photoshop / Canva / Illustrator',
                        'AI Image Upscaling (2x/4x) for Larger Posters & Sharp Edge Denoising',
                        'Tracing AI Logo Ideas cleanly into Editable Vector Curves inside Illustrator / CorelDRAW'
                    ]
                },
                {
                    title: 'Module 04: Commercial Print Prep, Ethics & Client Delivery',
                    summary: 'Shipping legally aware, crisp print and digital deliverables.',
                    topics: [
                        'Color Space Verification: RGB Screen Exports vs CMYK Pre-Press Adjustments',
                        'Copyright Awareness, Commercial Rights Overview & Honest Portfolio Disclosure',
                        'Preparing Structured Multi-Format Client Packs (Social Kit + Print PDF)'
                    ]
                }
            ],
            practicalExercises: [
                'Generate 3 cohesive visual brand moodboards with consistent color palettes and lighting directions.',
                'Take an ordinary product smartphone photo, remove its background, and stage it seamlessly into a sunny tabletop scene with realistic shadows.',
                'Take an AI-generated poster art background and assemble sharp legible typography, brand logo, and offer badge cleanly inside Photoshop/Canva.',
                'Take a minimal flat emblem inspiration and trace clean editable Bezier vector curves inside Illustrator/CorelDRAW.'
            ],
            projects: [
                'Commercial Campaign Creative Kit: Event/Product hero poster paired with 3 social carousel variants blending AI-generated environments and real typography.',
                'Product Packaging Showcase: Branded label overlaid cleanly onto AI-staged studio product mockups.'
            ],
            skills: [
                'Visual Style & Composition Prompting',
                'Generative Fill, Expand & Studio Scene Staging',
                'AI Mockup & Background Creation',
                'Artifact Retouching & Real Typography Integration',
                'Image Upscaling & Vector Tracing Cleanup',
                'Commercial Print & Social Export Standards'
            ],
            careerOpportunities: [
                'AI-Enhanced Graphic Designer',
                'Social Media Creative & Ad Designer',
                'E-Commerce Product Visualization Designer',
                'Freelance Poster & Packaging Creative'
            ],
            assessment: 'Visual Prompt Control Test, Artifact Repair & Typography Integration Practical, and Commercial Ad Project Review.',
            learningOutcomes: [
                'Direct AI visual tools intentionally using lighting, lens, and layout art-direction vocabulary.',
                'Combine generative staging smoothly with manual Photoshop retouching and sharp vector branding.',
                'Ship high-resolution print and social graphics completely free of garbled AI text or visual flaws.'
            ],
            relatedIds: ['graphic-designing', 'ai-tools-video-image-creation', 'ai-fundamentals']
        },

        // =====================================================================
        // 28. AI Tools for Video & Image Creation
        // =====================================================================
        'ai-tools-video-image-creation': {
            introduction: 'Hands-on creative studio training bridging modern AI visual generators with practical video production—teaching storyboarding, text-to-image scene plates, image-to-video camera motion synthesis, crisp AI narration & auto-subtitles, resolution enhancement, and polished reel/short assembly inside real editing timelines.',
            objectives: [
                'Plan cohesive visual storyboards and scene sequences before generating AI media assets.',
                'Generate consistent visual plates using Text-to-Image tools matched to video aspect ratios (16:9 & 9:16).',
                'Bring still scenes to life responsibly using Image-to-Video camera motion and speed controls.',
                'Produce clear multi-language voiceovers, audio cleanup, and rhythmic auto-captions for modern viewers.',
                'Assemble, color-match, and polish AI clips seamlessly with real footage inside timeline video editors.'
            ],
            whatStudentsWillLearn: [
                'Visual Storyboarding: Shot breakdown, framing sizes (Wide, Medium, Close-up) & visual pacing',
                'Text-to-Image Scene Creation: Character framing & consistent environment style prompting',
                'Image-to-Video & Text-to-Video Workflows: Motion intensity, pan/zoom prompts & seamless looping',
                'AI Audio & Speech Tools: Natural narration synthesis, background music generation & clean audio leveling',
                'Auto-Captioning, AI Video Reframing & Frame Upscaling / Stabilization Helpers',
                'Hybrid Editing Pipeline: Combining AI visual inserts seamlessly into Premiere / CapCut / Resolve timelines'
            ],
            prerequisites: 'Basic computer literacy; ideal for video creators, educators, and social media editors.',
            modules: [
                {
                    title: 'Module 01: Visual Storyboarding & AI Scene Image Creation',
                    summary: 'Mapping narrative beat-by-beat and generating coherent scene artwork.',
                    topics: [
                        'Narrative Structure for Short Reels (Hook, Visual Value, CTA) & Explainers',
                        'Shot Lists & Aspect Ratios (Vertical 9:16 Reels vs Widescreen 16:9 YouTube)',
                        'Prompting Consistent Photographic/Cinematic Lighting Across Multiple Story Frames',
                        'Managing Seed, Reference Images & Style Consistency Techniques'
                    ]
                },
                {
                    title: 'Module 02: Image-to-Video & Generative Motion Synthesis',
                    summary: 'Animating static imagery with intentional camera movement and realism.',
                    topics: [
                        'Text-to-Video vs Image-to-Video (Why Starting with a Strong Image Wins)',
                        'Directing Camera Motion Prompts (Slow Dolly In, Orbit, Drone Pan, Parallax)',
                        'Controlling Motion Strength to Minimize Morphing Artifacts',
                        'Using Generative Video Effectively as B-Roll Cutaways Inside Real Videos'
                    ]
                },
                {
                    title: 'Module 03: AI Voiceovers, Soundscapes & Smart Subtitles',
                    summary: 'Polished voice narration, royalty-free audio generation, and rhythmic captions.',
                    topics: [
                        'Selecting Clear AI Narration Voices, Pacing & Emotional Punctuation Formatting',
                        'AI Audio Speech Enhancers (Cleaning Room Noise on Smartphone Voice Recordings)',
                        'Ethical Boundaries Regarding Voice Cloning & Likeness Consent',
                        'Automated Speech-to-Text Subtitle Generation, Spelling Cleanup & Kinetic Caption Styling'
                    ]
                },
                {
                    title: 'Module 04: Timeline Assembly, Upscaling & Delivery Polish',
                    summary: 'Stitching generated shots, color matching, and shipping cohesive final videos.',
                    topics: [
                        'Assembling AI Clips Alongside Real Camera Shots Inside Timeline Editors',
                        'Trimming Glitches, Adding Match Sound Effects (SFX) & Background Audio Ducking',
                        'AI Video Upscaling, Basic Frame Interpolation & Matching Colour Tones Across Clips',
                        'Final Export Bitrates & Transparent Disclosure Best Practices'
                    ]
                }
            ],
            practicalExercises: [
                'Draft a 5-scene storyboard shot list for a historical or educational short explainer video.',
                'Generate 5 stylistically unified 9:16 images and animate 3 of them smoothly via Image-to-Video camera prompts.',
                'Record or synthesize a 45-second narration, clean background noise with an AI speech enhancer, and apply styled bilingual/English captions.',
                'Assemble the full video with transitions, music ducking, SFX whooshes, and color balance in a timeline editor.'
            ],
            projects: [
                'Educational Story Short (45–60 Seconds): Seamless vertical reel blending consistent AI visual scenes, AI/enhanced narration, synced captions, and timeline SFX.',
                'Hybrid Product/Service Promo Video: Real smartphone footage enhanced cleanly with AI B-roll scenes and auto-captioned pacing.'
            ],
            skills: [
                'Visual Storyboarding & Shot Breakdown',
                'Text-to-Image Style Consistency Prompting',
                'Image-to-Video Motion Direction',
                'AI Speech Synthesis, Audio Enhancement & Captions',
                'Artifact Culling & Timeline B-Roll Editing',
                'Ethical Media Production & Export Polish'
            ],
            careerOpportunities: [
                'AI Visual & Short-Form Video Creator',
                'Social Media Reels & Faceless YouTube Producer',
                'Creative Storyboard & B-Roll Assistant',
                'Educational Media Production Editor'
            ],
            assessment: 'Storyboarding Plan Evaluation, Hybrid AI Video Assembly Practical, and Audio/Caption Synchronization Review.',
            learningOutcomes: [
                'Plan cohesive visual sequences rather than random disconnected AI clips.',
                'Combine consistent image plates, controlled motion generation, enhanced dialogue, and accurate captions cleanly.',
                'Cull uncanny AI artifacts tightly inside standard video timelines to deliver polished media.'
            ],
            relatedIds: ['video-editing-post-production', 'ai-powered-graphic-design', 'ai-assisted-content-creation']
        },

        // =====================================================================
        // 29. AI-Assisted Content Creation
        // =====================================================================
        'ai-assisted-content-creation': {
            introduction: 'Empower writers, teachers, students, and digital creators to research faster and write clearer without sacrificing human authenticity—covering audience persona framing, structured outlines, blogs, video scripts, newsletters, slide presentations, tone localization, plagiarism/AI-cliche cleanup, and strict factual review.',
            objectives: [
                'Structure audience-focused content briefs specifying tone, reading level, cultural relevance, and clear goals.',
                'Draft organized blog articles, tutorials, social carousels, newsletters, and explainer video scripts efficiently.',
                'Adapt clarity across audiences—converting technical notes cleanly into beginner-friendly study guides or posts.',
                'Detect and eliminate robotic "AI clichés", repetitive phrasing, and hallucinated citations via sharp human editing.',
                'Generate structured slide outlines and educational presentation decks cleanly.'
            ],
            whatStudentsWillLearn: [
                'Editorial Prompt Engineering: Personas, Brand Voice Samples & Outline-First Multi-Step Writing',
                'Long-Form Articles & Blogs: Hooks, Scannable Subheadings, Bullet Clarity & Real Examples',
                'Video & Podcast Scripts: Spoken-word cadence, 3-second Reel hooks, Retention Loops & CTAs',
                'Social & Educational Content: Carousel slide condensation, Email newsletters & FAQ guides',
                'Presentation Design Assistants: Structuring bullet-to-slide storyboards cleanly',
                'Human Editorial Polish: Eliminating robotic phrasing, Fact-Checking & Plagiarism/Originality Safety'
            ],
            prerequisites: '10th / 12th pass with comfortable reading and basic writing skills.',
            modules: [
                {
                    title: 'Module 01: Editorial Voice, Audience Framing & Research Prompts',
                    summary: 'Moving away from generic one-click essays into voice-matched content briefs.',
                    topics: [
                        'Why Single-Prompt Generic Articles Fail Reader Trust',
                        'Building Detailed Voice Personas & Supplying Real Writing Samples (Style Matching)',
                        'Multi-Step Outline-First Generation (Brainstorm -> Outline -> Section Draft)',
                        'Summarizing Long Reference Notes, Reports & Study Chapters Cleanly'
                    ]
                },
                {
                    title: 'Module 02: Web Articles, Educational Guides & Storytelling Copy',
                    summary: 'Structuring scannable blogs, tutorials, and persuasive local business pages.',
                    topics: [
                        'Headline Formulas & Strong Introduction Hooks',
                        'Organizing Readable Guides: Short Paragraphs, Subheadings & Summary Tables',
                        'Simplifying Technical/Academic Topics for Beginner Students',
                        'Local Context & Cultural Relevance Adaptation (Avoiding Generic Western Tone)'
                    ]
                },
                {
                    title: 'Module 03: Video Scripts, Social Carousels & Slide Decks',
                    summary: 'Writing conversational scripts crafted for spoken delivery and visual slides.',
                    topics: [
                        'Writing for the Ear vs Reading: Natural Video & YouTube Script Rhythm',
                        'Structuring 30–60 Second Reels (Hook, Core Tip, Demonstration, Next Step)',
                        'Condensing Long Articles into Crisp 7-Slide Instagram/LinkedIn Carousels',
                        'Drafting Clean PowerPoint / Google Slides Presentation Storyboards & Speaker Notes'
                    ]
                },
                {
                    title: 'Module 04: Human Editing, Anti-Cliché Polish & Factual Integrity',
                    summary: 'Turning AI first drafts into accurate, trustworthy human communication.',
                    topics: [
                        'Spotting Robotic AI Buzzwords ("Delve", "Tapestry", Fluff Intros) & Rewriting Naturally',
                        'Fact-Checking Statistics, Dates, Policies & Technical Claims Before Publishing',
                        'Originality & Plagiarism Hygiene Practices',
                        'Creating Clean Monthly Content Calendars for Education or Small Business Brands'
                    ]
                }
            ],
            practicalExercises: [
                'Supply a real sample paragraph of your own writing and prompt AI to draft an original explainer matching that exact human voice.',
                'Convert a dense 2-page technical brochure into a 5-step beginner student guide and a spoken 45-second script.',
                'Edit a robotic AI-generated draft removing fluff sentences, unsupported claims, and unnatural vocabulary cleanly.',
                'Prepare a 10-slide educational workshop outline with clean slide titles, key bullet takeaways, and speaker notes.'
            ],
            projects: [
                'Multi-Format Content Package: One comprehensive topic developed into a formatted long-form blog post, 6-slide presentation deck, and 60-second spoken video script.',
                'Editorial Style Guide & Cleanup Portfolio: Custom persona prompt bank paired with before/after human editorial rewrites.'
            ],
            skills: [
                'Editorial & Persona Prompt Engineering',
                'Outline-First Long-Form Article Structuring',
                'Spoken-Word Video & Reel Scriptwriting',
                'Social Carousel & Slide Deck Storyboarding',
                'Robotic Cliché Removal & Human Voice Editing',
                'Factual Verification & Originality Discipline'
            ],
            careerOpportunities: [
                'AI-Assisted Content Writer & Editor',
                'YouTube & Reel Scriptwriting Assistant',
                'Educational Study Material Coordinator',
                'Social Media & Newsletter Content Associate'
            ],
            assessment: 'Style-Matching Prompt Test, AI Draft Human-Editing Critique, and Multi-Format Portfolio Submission.',
            learningOutcomes: [
                'Produce clear, human-sounding articles, scripts, and educational guides dramatically faster using structured outlines.',
                'Catch factual fabrications, repetitive phrasing, and robotic tone reliably during editorial review.',
                'Repurpose core ideas seamlessly across written blogs, slide presentations, social carousels, and spoken scripts.'
            ],
            relatedIds: ['ai-fundamentals', 'ai-tools-digital-marketing', 'digital-marketing']
        },

        // =====================================================================
        // 30. AI Tools for Digital Marketing
        // =====================================================================
        'ai-tools-digital-marketing': {
            introduction: 'Modern performance marketing enhanced cleanly with practical AI tools—combining buyer persona synthesis, SEO keyword clustering & schema outlines, multi-variant Google & Meta ad copywriting, personalized email flows, social calendar automation, and plain-English analytics interpretation.',
            objectives: [
                'Synthesize actionable Ideal Customer Profiles (ICPs), pain points, and search objections rapidly.',
                'Automate SEO keyword clustering, search-intent grouping, meta descriptions, and internal link maps.',
                'Generate persuasive A/B test ad variations for Google Search Ads and Meta social campaigns.',
                'Create personalized email drip sequences and local WhatsApp promotional message templates.',
                'Use AI analytics assistants safely to summarize campaign CSV metrics and formulate clear client takeaways.'
            ],
            whatStudentsWillLearn: [
                'AI Audience Research: Buyer personas, buying triggers & objection-handling matrices',
                'AI-Accelerated SEO: Topical keyword clusters, title/meta variants, FAQ ideas & Local GBP posts',
                'Ad Copy & Landing Pages: High-CTR headline variations, value-prop hooks & A/B testing structure',
                'Social Media Automation Basics: Batch caption calendars, hashtag research & creative hook variations',
                'Email & WhatsApp Nurture Copy: Welcome sequences, event reminders & re-engagement follow-ups',
                'Campaign Data Summarization: Reading anonymized CTR/CPC CSV tables with AI & strategic verification'
            ],
            prerequisites: 'Basic digital literacy; familiarity with Digital Marketing fundamentals strongly enhances learning.',
            modules: [
                {
                    title: 'Module 01: AI Customer Persona Discovery & Market Positioning',
                    summary: 'Mapping audience motivations, doubts, and localized buying language cleanly.',
                    topics: [
                        'Defining Business Offer, Local Audience Demographics & Unique Selling Points',
                        'Generating Detailed Buyer Personas & Customer Pain-Point Matrices',
                        'Competitor Messaging Analysis (Evaluating Public Landing Copy Weaknesses)',
                        'Drafting Messaging Frameworks Tailored to Local & Regional Indian Audiences'
                    ]
                },
                {
                    title: 'Module 02: AI-Powered SEO Research & Content Structuring',
                    summary: 'Grouping search keywords cleanly and scaling on-page optimization elements.',
                    topics: [
                        'Transforming Raw Keyword Lists into Intent Clusters (Informational vs Commercial)',
                        'Writing High-CTR SEO Title Tags & Meta Descriptions Within Character Limits',
                        'Generating Local Google Business Profile (GBP) Updates & Q&A Entries',
                        'Creating Structured Article Briefs & FAQ Sections Cleanly (Zero Keyword Stuffing)'
                    ]
                },
                {
                    title: 'Module 03: Paid Ad Copywriting (SEM/SMM) & Conversion Messaging',
                    summary: 'Crafting diverse ad angles and landing page variations for real testing.',
                    topics: [
                        'Google Ads Responsive Search Ad (RSA) Prompting: 15 Distinct Headlines & 4 Descriptions',
                        'Meta / Instagram Ad Copy Angles: Problem-Agitate-Solve vs Social Proof vs Direct Offer',
                        'Landing Page Section Copy: Clear Hero Headlines, Benefit Bullets & Honest CTAs',
                        'Planning Simple A/B Test Matrixes Without Promising Unrealistic Results'
                    ]
                },
                {
                    title: 'Module 04: Social Scheduling, Email Flows & Analytics Summaries',
                    summary: 'Automating recurring promotional calendars and turning spreadsheets into insights.',
                    topics: [
                        'Batch-Generating a 30-Day Social Media Post Matrix Across Platforms',
                        'Email Marketing Drip Sequences & Ethical WhatsApp Broadcast Templates',
                        'Using AI Code/Data Tools Safely on Anonymized Campaign CSVs (No Customer PII)',
                        'Translating Raw CTR, CPC & Cost-Per-Lead Tables into Executive Action Bullet Points'
                    ]
                }
            ],
            practicalExercises: [
                'Cluster 40 unorganized search keywords into 5 logical SEO topic pages and draft meta tags under 60/155 chars.',
                'Generate 3 distinct Meta Ad copy variations (Educational, Urgent Batch Date, Career Focus) keeping honest non-exaggerated copy.',
                'Write a 4-email student nurture sequence welcoming course enquiries cleanly without spammy triggers.',
                'Upload/analyze anonymized mock campaign metrics CSV to summarize the highest-converting ad angle cleanly.'
            ],
            projects: [
                'AI-Accelerated Local Campaign Kit: Full persona brief, clustered SEO outline, Google RSA ad sheet, and 14-day social calendar for an academy or small business.',
                'Campaign Optimization Review Deck: Interpreted CTR/CPC performance summary recommending concrete next-week ad copy and landing page tests.'
            ],
            skills: [
                'AI Buyer Persona & Offer Mapping',
                'Automated SEO Keyword Clustering & On-Page Meta Prompts',
                'A/B Google & Social Ad Copywriting',
                'Email Nurture & Social Calendar Systems',
                'Privacy-Safe Analytics CSV Interpretation',
                'Honest Marketing Compliance & Editorial Oversight'
            ],
            careerOpportunities: [
                'AI-Enabled Digital Marketing Executive',
                'Performance Ad Copy & Campaign Assistant',
                'SEO Content Strategist Associate',
                'Small-Business Growth & Social Coordinator'
            ],
            assessment: 'Keyword Clustering & Meta Tag Practical, Ad Copy A/B Matrix Task, Anonymized Analytics Analysis, and Full Campaign Kit Review.',
            learningOutcomes: [
                'Build organized SEO clusters, diverse ad test matrices, and monthly calendars cleanly at multi-fold efficiency.',
                'Review anonymized campaign performance spreadsheets logically to guide iterative optimization.',
                'Safeguard client customer data strictly while maintaining authentic, trustworthy marketing copy.'
            ],
            relatedIds: ['digital-marketing', 'ai-assisted-content-creation', 'ai-powered-graphic-design']
        }
    });
})(window);
