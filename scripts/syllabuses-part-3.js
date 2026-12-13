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
            relatedIds: ['graphic-designing', 'adca', 'artificial-intelligence']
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
            relatedIds: ['audio-editing-sound-design', '2d-animation-motion-graphics', 'artificial-intelligence']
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
            relatedIds: ['video-editing-post-production', '2d-animation-motion-graphics', 'artificial-intelligence']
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
        // 23. Artificial Intelligence (AI)
        // =====================================================================
        'artificial-intelligence': {
            introduction: 'A comprehensive 1-month practical Artificial Intelligence (AI) program combining all five essential applied AI tracks into one cohesive curriculum: Artificial Intelligence (AI) Fundamentals, AI-Powered Graphic Design, AI Tools for Video & Image Creation, AI-Assisted Content Creation, and AI Tools for Digital Marketing—grounded in structured prompt engineering, human verification, data privacy, and real-world productivity.',
            objectives: [
                'Understand core AI, Machine Learning, Neural Network, Diffusion Model, and Large Language Model (LLM) concepts accurately.',
                'Master repeatable prompt engineering frameworks (Role, Context, Task, Constraints, Output Format) for study, office, and coding support.',
                'Apply AI visual prompting, Photoshop Generative Fill, scene staging, upscaling, and clean typography integration for graphic design.',
                'Produce cohesive storyboards, text-to-image scenes, image-to-video motion B-roll, enhanced voiceovers, and auto-captions for video creation.',
                'Draft voice-matched articles, scripts, social carousels, and slide decks while eliminating AI clichés and verifying factual accuracy.',
                'Automate SEO keyword clustering, Google/Meta ad copy variations, email nurture sequences, and anonymized analytics summaries safely.'
            ],
            whatStudentsWillLearn: [
                'AI Fundamentals: Machine Learning vs Deep Learning, LLM Tokens/Context Windows, Structured & Few-Shot Prompting, Hallucination Checks & Privacy Safety',
                'AI-Powered Graphic Design: Visual Prompt Architecture, Photoshop Generative Fill/Expand, Product Mockups, Artifact Repair & Vector Cleanup',
                'AI Tools for Video & Image Creation: Visual Storyboarding, Text-to-Image Scenes, Image-to-Video Camera Motion, AI Voiceover Cleanup & Smart Captions',
                'AI-Assisted Content Creation: Editorial Personas, Outline-First Blogs, Spoken Video Scripts, Slide Deck Storyboards & Human Editorial Polish',
                'AI Tools for Digital Marketing: Buyer Personas, SEO Intent Clustering, Google RSA & Meta Ad Copy Matrices, Email Flows & Anonymized CSV Summaries',
                'Safe & Responsible AI Practices: Fact-checking citations, protecting Aadhaar/banking/client PII, and commercial compliance awareness'
            ],
            prerequisites: '10th / 12th pass students, creators, designers, marketers, or working professionals with basic computer and internet fluency.',
            modules: [
                {
                    title: 'Module 01: AI Fundamentals',
                    summary: 'How modern AI & LLMs work, structured prompt engineering, workplace workflows, verification, and privacy.',
                    topics: [
                        'What Is Artificial Intelligence? Narrow AI vs Theoretical General AI',
                        'Traditional Programming Logic vs Machine Learning Data Training',
                        'Supervised, Unsupervised & Reinforcement Learning Overview with Everyday Examples',
                        'Neural Networks & Deep Learning Basics Explained Visually',
                        'Generative AI Overview: Discriminative vs Generative Systems',
                        'Large Language Models (LLMs), Tokens, Context Windows & Temperature Concepts',
                        'Introduction to Diffusion Models Behind AI Image Tools & Leading AI Ecosystems',
                        'Core Prompt Architecture: Role + Context + Task + Format + Constraints',
                        'Few-Shot Prompting (Providing Examples) & Iterative Refinement Loops',
                        'Practical Office Tasks: Explaining Excel Formulas, Structuring Study Notes & Polishing Emails',
                        'Translating, Simplifying Complex Concepts & Brainstorming Study Quizzes',
                        'Understanding AI Hallucinations & Mandatory Source Verification Checklists',
                        'Data Privacy Rules: Never Pasting Aadhaar, Banking, Passwords or Confidential Records',
                        'Algorithmic Bias, Plagiarism Risks & Transparent Disclosure Habits'
                    ]
                },
                {
                    title: 'Module 02: AI-Powered Graphic Design',
                    summary: 'Visual style prompting, generative scene staging, artifact fixing, real typography pairing, and commercial prep.',
                    topics: [
                        'Visual Prompt Anatomy: Subject, Framing, Lighting, Texture & Aesthetic Style Terms',
                        'Aspect Ratio Planning for Instagram Reels (9:16), Banners (16:9) & Posters (4:5)',
                        'Generating Rapid Visual Moodboards & Reference Image Style Consistency',
                        'Photoshop Generative Fill: Adding Props, Extending Backgrounds & Removing Clutter',
                        'Clean Subject Masking paired with AI-Generated Product Studios & Shadows',
                        'Recoloring Objects, Seasonal Campaign Switching & Branded Packaging/Apparel Mockups',
                        'Fixing Common AI Flaws: Crooked Lines, Garbled AI Text & Unnatural Hands/Objects',
                        'Removing Flawed Text & Composing Sharp Real Typography Layers in Photoshop / Canva / Illustrator',
                        'AI Image Upscaling (2x/4x) for Larger Posters & Sharp Edge Denoising',
                        'Tracing AI Logo Ideas cleanly into Editable Vector Curves inside Illustrator / CorelDRAW',
                        'Color Space Verification (RGB Screen Exports vs CMYK Pre-Press Adjustments) & Client Asset Packs'
                    ]
                },
                {
                    title: 'Module 03: AI Tools for Video & Image Creation',
                    summary: 'Storyboarding, scene plates, image-to-video motion synthesis, speech enhancement, subtitles, and timeline polish.',
                    topics: [
                        'Narrative Structure for Short Reels (Hook, Visual Value, CTA) & Explainers',
                        'Shot Lists & Aspect Ratios (Vertical 9:16 Reels vs Widescreen 16:9 YouTube)',
                        'Prompting Consistent Photographic/Cinematic Lighting with Seed & Style Controls',
                        'Text-to-Video vs Image-to-Video (Why Starting with a Strong Image Wins)',
                        'Directing Camera Motion Prompts (Slow Dolly In, Orbit, Drone Pan, Parallax)',
                        'Controlling Motion Strength to Minimize Morphing Artifacts & Using Generative B-Roll',
                        'Selecting Clear AI Narration Voices, Pacing & Emotional Punctuation Formatting',
                        'AI Audio Speech Enhancers (Cleaning Room Noise) & Voice Cloning Consent Ethics',
                        'Automated Speech-to-Text Subtitle Generation, Spelling Cleanup & Kinetic Captions',
                        'Assembling AI Clips Alongside Real Shots Inside Timeline Editors with SFX & Audio Ducking',
                        'AI Video Upscaling, Frame Interpolation, Colour Matching & Final Export Bitrates'
                    ]
                },
                {
                    title: 'Module 04: AI-Assisted Content Creation',
                    summary: 'Voice-matched writing briefs, blogs, spoken video scripts, slide storyboards, and anti-cliché human editing.',
                    topics: [
                        'Why Single-Prompt Generic Articles Fail Reader Trust',
                        'Building Detailed Voice Personas & Supplying Real Writing Samples (Style Matching)',
                        'Multi-Step Outline-First Generation (Brainstorm -> Outline -> Section Draft)',
                        'Summarizing Long Reference Notes, Reports & Study Chapters Cleanly',
                        'Headline Formulas, Introduction Hooks & Scannable Subheadings / Summary Tables',
                        'Simplifying Technical Topics for Beginners & Local Cultural Context Adaptation',
                        'Writing for the Ear vs Reading: Natural Video Scripts & 30–60 Second Reel Rhythm',
                        'Condensing Articles into 7-Slide Carousels & Drafting Presentation Storyboards',
                        'Spotting Robotic AI Buzzwords ("Delve", "Tapestry", Fluff Intros) & Rewriting Naturally',
                        'Fact-Checking Statistics, Dates & Originality / Plagiarism Hygiene Practices',
                        'Creating Clean Monthly Content Calendars for Education or Small Business Brands'
                    ]
                },
                {
                    title: 'Module 05: AI Tools for Digital Marketing',
                    summary: 'Buyer persona discovery, SEO keyword clustering, paid ad copywriting, email nurture flows, and CSV analytics.',
                    topics: [
                        'Defining Business Offer, Local Audience Demographics & Buyer Pain-Point Matrices',
                        'Competitor Messaging Evaluation & Localized Frameworks for Indian Audiences',
                        'Transforming Raw Keyword Lists into Intent Clusters (Informational vs Commercial)',
                        'Writing High-CTR SEO Title Tags, Meta Descriptions & Local Google Business Profile Updates',
                        'Google Ads Responsive Search Ad (RSA) Prompting & Meta/Instagram Ad Copy Angles',
                        'Landing Page Section Copy & Honest A/B Test Matrix Planning',
                        'Batch-Generating 30-Day Social Media Post Matrices Across Platforms',
                        'Email Marketing Drip Sequences & Ethical WhatsApp Broadcast Templates',
                        'Using AI Tools Safely on Anonymized Campaign CSVs (No Customer PII)',
                        'Translating Raw CTR, CPC & Cost-Per-Lead Tables into Executive Action Takeaways'
                    ]
                }
            ],
            practicalExercises: [
                'Convert a vague request into a structured 5-part prompt, verify AI claims for hallucinations, and audit sensitive data privacy rules.',
                'Generate a product campaign poster by combining an AI-staged visual background with clean manual typography and sharp exports.',
                'Create a 5-scene storyboard, animate 3 clips via Image-to-Video camera prompts, and assemble a captioned vertical Reel.',
                'Write an outline-first explainer article paired with a 45-second spoken script and edit out robotic AI phrasing manually.',
                'Cluster search keywords into SEO topics, draft multi-variant Google/Meta ad copy, and summarize an anonymized campaign CSV report.'
            ],
            projects: [
                'Integrated AI Creative & Productivity Kit: Reusable prompt bank paired with a multi-format campaign poster, captioned AI Reel, edited blog/script pack, and local SEO/ad copy plan.'
            ],
            skills: [
                'AI & LLM Conceptual Fluency',
                'Structured & Few-Shot Prompt Engineering',
                'AI Graphic Design, Generative Fill & Typography Pairing',
                'Storyboarding, Image-to-Video Motion & Auto-Captions',
                'Voice-Matched AI Content Creation & Human Editing',
                'AI-Assisted SEO Clustering, Ad Copywriting & CSV Analytics'
            ],
            careerOpportunities: [
                'AI-Proficient Office & Productivity Coordinator',
                'AI-Enhanced Graphic & Social Creative Designer',
                'Short-Form Video & Faceless Media Producer',
                'AI-Assisted Content & Scriptwriting Associate',
                'AI-Enabled Digital Marketing Executive'
            ],
            assessment: 'Conducted via Conceptual AI Literacy Assessment, Structured Prompt & Verification Practical, Creative Design/Video Assembly Task, and Integrated Campaign Portfolio Review.',
            learningOutcomes: [
                'Write reliable, structured prompts for study, office productivity, content creation, and marketing while catching hallucinations and protecting private data.',
                'Combine AI-generated imagery and Image-to-Video B-roll with manual typography, clean voiceovers, and synced captions cleanly inside real creative workflows.',
                'Audit marketing keywords, test ad copy variations, and interpret anonymized campaign CSV performance tables with human editorial judgment.'
            ],
            relatedIds: ['digital-marketing', 'graphic-designing', 'python-programming']
        }
    });
})(window);
