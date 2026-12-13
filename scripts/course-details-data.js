/**
 * Sankalp Computer Academy — Course Details Curriculum Engine
 * Combines base course records (scripts/courses-data.js) with full curriculum registries
 * (scripts/syllabuses-part-1.js, part-2.js, part-3.js) without inventing unverified commercial claims.
 */
(function (global) {
    function getCourseSyllabusEntry(course) {
        if (!course || !global.COURSE_SYLLABUSES) return {};
        return global.COURSE_SYLLABUSES[course.id] || {};
    }

    function buildCourseModules(course) {
        const entry = getCourseSyllabusEntry(course);
        if (Array.isArray(entry.modules) && entry.modules.length > 0) {
            return entry.modules;
        }
        if (Array.isArray(course.modules) && course.modules.length > 0) {
            return course.modules;
        }
        return [
            {
                title: 'Module 01: Core Course Topics',
                summary: 'Structured overview and practical software foundations.',
                topics: Array.isArray(course.tools) ? course.tools : [course.title]
            }
        ];
    }

    function getCourseEnrichment(course) {
        const entry = getCourseSyllabusEntry(course);
        const toolsFallback = Array.isArray(course.tools) ? course.tools.slice(0, 6) : [];

        return {
            introduction: entry.introduction || course.overview || '',
            prerequisites: entry.prerequisites || course.eligibility || 'Contact academy for eligibility guidance',
            objectives: Array.isArray(entry.objectives) && entry.objectives.length
                ? entry.objectives
                : [`Develop practical familiarity with every core workflow included in ${course.shortTitle || course.title}.`],
            whatStudentsWillLearn: Array.isArray(entry.whatStudentsWillLearn) && entry.whatStudentsWillLearn.length
                ? entry.whatStudentsWillLearn
                : toolsFallback,
            practicalExercises: Array.isArray(entry.practicalExercises) ? entry.practicalExercises : [],
            projects: Array.isArray(entry.projects) ? entry.projects : [],
            skills: Array.isArray(entry.skills) && entry.skills.length ? entry.skills : toolsFallback,
            roles: Array.isArray(entry.careerOpportunities) && entry.careerOpportunities.length
                ? entry.careerOpportunities
                : [`${course.shortTitle || course.title} Practitioner`, 'Computer Lab / Technical Support'],
            assessment: entry.assessment || 'Theory assessment and practical computer lab evaluation conducted as per academy schedule.',
            learningOutcomes: Array.isArray(entry.learningOutcomes) ? entry.learningOutcomes : [],
            relatedIds: Array.isArray(entry.relatedIds) ? entry.relatedIds : []
        };
    }

    function getTrainingDetails(course, modules) {
        const entry = getCourseSyllabusEntry(course);
        const isNielit = course.id === 'ccc' || course.id === 'o-level';
        const modCount = Array.isArray(modules) ? modules.length : 0;
        const sampleTools = Array.isArray(course.tools) && course.tools.length
            ? course.tools.slice(0, 4).join(', ')
            : course.shortTitle;

        return [
            {
                icon: 'monitor',
                title: 'Offline Computer Lab Sessions',
                description: `Instructor-guided classes paired with hands-on practical lab time at our Dhobina Chauraha, Fulauna Road, Hyderganj, Ayodhya center.`
            },
            {
                icon: 'cpu',
                title: 'Software & Tool Practice',
                description: `Direct hands-on workflows covering ${sampleTools}${course.tools && course.tools.length > 4 ? ', and related topics' : ''} across ${modCount} curriculum modules.`
            },
            {
                icon: 'folder-kanban',
                title: 'Lab Exercises & Projects',
                description: (entry.projects && entry.projects.length)
                    ? `Students complete ${entry.practicalExercises ? entry.practicalExercises.length : 'structured'} guided practical lab exercises and ${entry.projects.length} applied project build${entry.projects.length > 1 ? 's' : ''}.`
                    : `Structured lab assignments designed to turn concepts into reliable day-to-day execution.`
            },
            {
                icon: isNielit ? 'book-open-check' : 'clipboard-check',
                title: 'Final Assessment',
                description: entry.assessment || 'Includes course theory check, practical lab demonstration, and project review.'
            }
        ];
    }

    function buildCourseFaqs(course, formattedFee, eligibilityText) {
        const entry = getCourseSyllabusEntry(course);
        const isNielit = course.id === 'ccc' || course.id === 'o-level';
        const durationDesc = course.duration
            ? `The duration of ${course.title} is ${course.duration}.`
            : `Batch schedule and duration details for ${course.title} are confirmed during admission counselling at our center or via WhatsApp.`;
        const feeDesc = formattedFee
            ? `Current published course fee is ${formattedFee}.`
            : `Fee details for this program are shared upon enquiry so our team can clarify batch schedules and included modules.`;

        return [
            {
                question: `Who can join ${course.shortTitle || course.title}?`,
                answer: `${entry.prerequisites || eligibilityText}. Academy Hours — Monday – Saturday: 7:00 AM – 5:00 PM (Sunday: Closed) at Dhobina Chauraha, Fulauna Road, Hyderganj, Ayodhya, Uttar Pradesh, India.`
            },
            {
                question: `What are the duration and course fee details?`,
                answer: `${durationDesc} ${feeDesc} Call +91 8808800266 / +91 8808807636 or message on WhatsApp (+91 8808800266) for latest batch schedule.`
            },
            {
                question: `Is practical computer lab training included?`,
                answer: `Yes. Every student practices modules hands-on in our computer lab alongside instructor demonstrations, practical lab exercises, and guided project work.`
            },
            {
                question: isNielit
                    ? `How do the ${course.shortTitle} syllabus and certification work?`
                    : `What certificate or assessment details apply to this course?`,
                answer: isNielit
                    ? `The curriculum aligns strictly with the NIELIT ${course.shortTitle} syllabus outline. Examination registration, evaluation, and certificate recognition are governed by NIELIT norms—please confirm current center and exam procedures at the academy before enrolling.`
                    : `Students complete module practicals, exercises, and final evaluations (${entry.assessment || 'internal theory & lab assessment'}). Please confirm current academy certificate format and fee details directly during counselling.`
            },
            {
                question: `How can I download the course brochure or take admission?`,
                answer: `Click "Brochure Download" on this page to save a clean printable A4 Course Brochure PDF. For admission, click "Enquiry Now" to open the Online Admission Form or message us on WhatsApp (+91 8808800266).`
            }
        ];
    }

    function getRelatedCourses(currentCourse, allCourses) {
        if (!Array.isArray(allCourses)) return [];
        const enrich = getCourseEnrichment(currentCourse);
        const candidates = [];
        const seen = new Set([currentCourse.id]);

        for (const id of enrich.relatedIds) {
            if (!seen.has(id)) {
                const found = allCourses.find(c => c.id === id);
                if (found) {
                    candidates.push(found);
                    seen.add(found.id);
                }
            }
        }

        for (const candidate of allCourses) {
            if (candidates.length >= 3) break;
            if (!seen.has(candidate.id) && candidate.categoryId === currentCourse.categoryId) {
                candidates.push(candidate);
                seen.add(candidate.id);
            }
        }

        for (const candidate of allCourses) {
            if (candidates.length >= 3) break;
            if (!seen.has(candidate.id)) {
                candidates.push(candidate);
                seen.add(candidate.id);
            }
        }

        return candidates.slice(0, 3);
    }

    global.AcademyCourseDetails = {
        getCourseSyllabusEntry,
        buildCourseModules,
        getCourseEnrichment,
        getTrainingDetails,
        buildCourseFaqs,
        getRelatedCourses
    };
})(window);
