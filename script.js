
// --- SHARED DATA & UTILITIES ---
// (This data is used by both the To-Do calendar and the Schedule app)

/**
 * The full CSV data for the school year.
 * Defined once here to be used by both apps.
 */
const SCHOOL_EVENTS_CSV = `Date,DayOfWeek,CycleDay,Type,Events
2025-09-01,Monday,,Special Timetable,"School Opening Ceremony"
2025-09-02,Tuesday,A,,Summer Timetable
2025-09-03,Wednesday,C,,Summer Timetable
2025-09-04,Thursday,F,,Summer Timetable
2025-09-05,Friday,B,,Summer Timetable
2025-09-06,Saturday,,,
2025-09-07,Sunday,,,
2025-09-08,Monday,D,,Summer Timetable
2025-09-09,Tuesday,E,,Summer Timetable
2025-09-10,Wednesday,G,,Summer Timetable
2025-09-11,Thursday,H,,Summer Timetable
2025-09-12,Friday,A,,Summer Timetable
2025-09-13,Saturday,,,
2025-09-14,Sunday,,Special Timetable,"Education Sunday"
2025-09-15,Monday,B,,Summer Timetable
2025-09-16,Tuesday,C,,Summer Timetable
2025-09-17,Wednesday,D,,Summer Timetable
2025-09-18,Thursday,E,,Summer Timetable
2025-09-19,Friday,F,,Summer Timetable
2025-09-20,Saturday,,,
2025-09-21,Sunday,,,
2025-09-22,Monday,G,,Summer Timetable
2025-09-23,Tuesday,H,,Summer Timetable
2025-09-24,Wednesday,A,,
2025-09-25,Thursday,B,,
2025-09-26,Friday,C,,
2025-09-27,Saturday,,,
2025-09-28,Sunday,,,
2025-09-29,Monday,,,
2025-09-30,Tuesday,,,
2025-10-01,Wednesday,,School Holiday,"The National Day"
2025-10-02,Thursday,F,,
2025-10-03,Friday,G,,
2025-10-04,Saturday,,,
2025-10-05,Sunday,,,
2025-10-06,Monday,H,,
2025-10-07,Tuesday,,School Holiday,"The day following the Mid-Autumn Festival"
2025-10-08,Wednesday,A,,
2025-10-09,Thursday,B,,
2025-10-10,Friday,C,,
2025-10-11,Saturday,,,
2025-10-12,Sunday,,,
2025-10-13,Monday,D,,
2025-10-14,Tuesday,E,,
2025-10-15,Wednesday,F,,
2025-10-16,Thursday,G,,
2025-10-17,Friday,H,,
2025-10-18,Saturday,,,
2025-10-19,Sunday,,,
2025-10-20,Monday,,Special Timetable,"Swimming Gala"
2025-10-21,Tuesday,A,,"S6 Study Day; Staff Development (pm)"
2025-10-22,Wednesday,B,,"S6 First Examination"
2025-10-23,Thursday,C,,"S6 First Examination"
2025-10-24,Friday,D,Special Timetable,"S6 First Examination; PTA AGM cum S1-4 Parents' Meet (7:00 pm)"
2025-10-25,Saturday,,,
2025-10-26,Sunday,,,
2025-10-27,Monday,E,,"S6 First Examination; S1-3 Test Week"
2025-10-28,Tuesday,F,,"S6 First Examination; S1-3 Test Week"
2025-10-29,Wednesday,,School Holiday,"S6 First Examination; S1-3 Test Week; Chung Yeung Festival"
2025-10-30,Thursday,,,"S6 First Examination; S1-3 Test Week"
2E-10-31,Friday,H,,"S6 First Examination; S1-3 Test Week"
2025-11-01,Saturday,,,
2025-11-02,Sunday,,,
2025-11-03,Monday,B,,"S6 First Examination"
2025-11-04,Tuesday,C,,"S6 First Examination"
2025-11-05,Wednesday,D,,"S6 First Examination"
2025-11-06,Thursday,E,,
2025-11-07,Friday,A,,"Mind Your Mind (Mental Health Day)"
2025-11-08,Saturday,,,
2025-11-09,Sunday,,,
2025-11-10,Monday,F,,
2025-11-11,Tuesday,G,,
2025-11-12,Wednesday,H,,
2025-11-13,Thursday,B,,
2025-11-14,Friday,C,,
2025-11-15,Saturday,,,
2025-11-16,Sunday,,,
2025-11-17,Monday,D,,"Seasonal Influenza Vaccination"
2025-11-18,Tuesday,F,,
2025-11-19,Wednesday,A,,
2025-11-20,Thursday,,Special Timetable,"School Picnic"
2025-11-21,Friday,,Special Timetable,"Staff Development Day"
2025-11-22,Saturday,,Special Timetable,"S1 Admission Info Day"
2025-11-23,Sunday,,,
2025-11-24,Monday,,School Holiday,"School Holiday"
2025-11-25,Tuesday,E,,
2025-11-26,Wednesday,G,,
2025-11-27,Thursday,,,
2025-11-28,Friday,B,,"School Picnic (Reserve)"
2025-11-29,Saturday,,Special Timetable,"S6 Parents' Day"
2025-11-30,Sunday,,,
2025-12-01,Monday,A,,"Gospel Week"
2025-12-02,Tuesday,C,,"Gospel Week"
2025-12-03,Wednesday,D,,"Gospel Week"
2025-12-04,Thursday,E,,"Gospel Week"
2025-12-05,Friday,F,,"Gospel Week"
2025-12-06,Saturday,,,
2025-12-07,Sunday,,,
2025-12-08,Monday,,School Holiday,"The day following the Legislative Council General Election"
2025-12-09,Tuesday,G,,
2025-12-10,Wednesday,H,,
2025-12-11,Thursday,A,,
2025-12-12,Friday,B,,
2025-12-13,Saturday,,,
2025-12-14,Sunday,,,
2025-12-15,Monday,C,,
2025-12-16,Tuesday,D,,
2025-12-17,Wednesday,E,,
2025-12-18,Thursday,G,,
2025-12-19,Friday,F,Special Timetable,"Christmas Service"
2025-12-20,Saturday,,,
2025-12-21,Sunday,,,
2025-12-22,Monday,,Special Timetable,"Christmas Celebration"
2025-12-23,Tuesday,,School Holiday,"Christmas & New Year Holidays"
2025-12-24,Wednesday,,School Holiday,"Christmas & New Year Holidays"
2025-12-25,Thursday,,School Holiday,"Christmas & New Year Holidays"
2025-12-26,Friday,,School Holiday,"Christmas & New Year Holidays"
2025-12-27,Saturday,,School Holiday,"Christmas & New Year Holidays"
2025-12-28,Sunday,,School Holiday,"Christmas & New Year Holidays"
2025-12-29,Monday,,School Holiday,"Christmas & New Year Holidays"
2025-12-30,Tuesday,,School Holiday,"Christmas & New Year Holidays"
2025-12-31,Wednesday,,School Holiday,"Christmas & New Year Holidays"
2026-01-01,Thursday,,School Holiday,"Christmas & New Year Holidays"
2026-01-02,Friday,H,,
2026-01-03,Saturday,,,
2026-01-04,Sunday,,,
2026-01-05,Monday,,,"S1-5 First Examination; S6 Mock Examination"
2026-01-06,Tuesday,,,"S1-5 First Examination; S6 Mock Examination"
2026-01-07,Wednesday,,,"S1-5 First Examination; S6 Mock Examination"
2026-01-08,Thursday,,,"S1-5 First Examination; S6 Mock Examination"
2026-01-09,Friday,,,"S1-5 First Examination; S6 Mock Examination"
2026-01-10,Saturday,,,
2026-01-11,Sunday,,,
2026-01-12,Monday,,,"S1-5 First Examination; S6 Mock Examination"
2026-01-13,Tuesday,,,"S1-5 First Examination; S6 Mock Examination"
2026-01-14,Wednesday,,,"S1-5 First Examination; S6 Mock Examination"
2026-01-15,Thursday,,,"S1-5 First Examination; S6 Mock Examination"
2026-01-16,Friday,,,"S1-5 First Examination; S6 Mock Examination"
2026-01-17,Saturday,,,
2026-01-18,Sunday,,,
2026-01-19,Monday,A,,"S6 Mock Examination"
2026-01-20,Tuesday,B,,"S6 Mock Examination"
2026-01-21,Wednesday,C,,
2026-01-22,Thursday,D,,
2026-01-23,Friday,E,,
2026-01-24,Saturday,,,
2026-01-25,Sunday,,,
2026-01-26,Monday,F,,
2026-01-27,Tuesday,G,,
2026-01-28,Wednesday,,,
2026-01-29,Thursday,A,,
2026-01-30,Friday,B,,
2026-01-31,Saturday,,,
2026-02-01,Sunday,,,
2026-02-02,Monday,C,,
2026-02-03,Tuesday,D,,
2026-02-04,Wednesday,E,,
2026-02-05,Thursday,F,,
2026-02-06,Friday,,Special Timetable,"Sports Days"
2026-02-07,Saturday,,,
2026-02-08,Sunday,,,
2026-02-09,Monday,,Special Timetable,"Sports Days"
2026-02-10,Tuesday,,School Holiday,"The day following Sports Days"
2026-02-11,Wednesday,G,,
2026-02-12,Thursday,H,,
2026-02-13,Friday,A,,"Farewell Activities for S6; Last Normal School Day for S6"
2026-02-14,Saturday,,,
2026-02-15,Sunday,,,
2026-02-16,Monday,,School Holiday,"Lunar New Year Holiday"
2026-02-17,Tuesday,,School Holiday,"Lunar New Year Holiday"
2026-02-18,Wednesday,,School Holiday,"Lunar New Year Holiday"
2026-02-19,Thursday,,School Holiday,"Lunar New Year Holiday"
2026-02-20,Friday,,School Holiday,"Lunar New Year Holiday"
2026-02-21,Saturday,,School Holiday,"Lunar New Year Holiday"
2026-02-22,Sunday,,School Holiday,"Lunar New Year Holiday"
2026-02-23,Monday,,School Holiday,"Lunar New Year Holiday"
2026-02-24,Tuesday,B,,
2026-02-25,Wednesday,,,
2026-02-26,Thursday,,,
2026-02-27,Friday,F,,"S1-5 Parents' Days (pm)"
2026-02-28,Saturday,,Special Timetable,"S1-5 Parents' Days"
2026-03-01,Sunday,,,
2026-03-02,Monday,,School Holiday,"The day following Parents' Days"
2026-03-03,Tuesday,E,,
2026-03-04,Wednesday,G,,
2026-03-05,Thursday,H,,
2026-03-06,Friday,A,,
2026-03-07,Saturday,,,
2026-03-08,Sunday,,,
2026-03-09,Monday,B,,"English Week"
2026-03-10,Tuesday,,,"English Week"
2026-03-11,Wednesday,,,"English Week"
2026-03-12,Thursday,,,"English Week"
2026-03-13,Friday,,,,"Staff Development Day"
2026-03-14,Saturday,,,
2026-03-15,Sunday,,,
2026-03-16,Monday,,,
2026-03-17,Tuesday,G,,
2026-03-18,Wednesday,H,,
2026-03-19,Thursday,F,,
2026-03-20,Friday,A,,"S1-3 Test Week; Staff Development (pm)"
2026-03-21,Saturday,,,"S1-3 Test Week"
2026-03-22,Sunday,,,"S1-3 Test Week"
2026-03-23,Monday,B,,"S1-3 Test Week"
2026-03-24,Tuesday,C,,"S1-3 Test Week"
2026-03-25,Wednesday,D,,"S1-3 Test Week"
2026-03-26,Thursday,E,,
2026-03-27,Friday,F,Special Timetable,"Easter Service"
2026-03-28,Saturday,,,
2026-03-29,Sunday,,,
2026-03-30,Monday,,Special Timetable,"Other Learning Experiences (OLE) Days"
2026-03-31,Tuesday,,Special Timetable,"Other Learning Experiences (OLE) Days"
2026-04-01,Wednesday,,Special Timetable,"Other Learning Experiences (OLE) Days"
2026-04-02,Thursday,,School Holiday,"Easter Holiday"
2026-04-03,Friday,,School Holiday,"Easter Holiday"
2026-04-04,Saturday,,School Holiday,"Easter Holiday"
2026-04-05,Sunday,,School Holiday,"Easter Holiday"
2026-04-06,Monday,,School Holiday,"Easter Holiday; The day following Ching Ming Festival"
2026-04-07,Tuesday,,School Holiday,"Easter Holiday"
2026-04-08,Wednesday,,School Holiday,"Easter Holiday"
2026-04-09,Thursday,,School Holiday,"Easter Holiday"
2026-04-10,Friday,,School Holiday,"Easter Holiday"
2026-04-11,Saturday,,School Holiday,"Easter Holiday"
2026-04-12,Sunday,,,
2026-04-13,Monday,G,,
2026-04-14,Tuesday,H,,
2026-04-15,Wednesday,A,,
2026-04-16,Thursday,B,,
2026-04-17,Friday,C,,
2026-04-18,Saturday,,,
2026-04-19,Sunday,,,
2026-04-20,Monday,D,,
2026-04-21,Tuesday,E,,
2026-04-22,Wednesday,G,,
2026-04-23,Thursday,F,,
2026-04-24,Friday,,Special Timetable,"School Anniversary Celebration"
2026-04-25,Saturday,,,
2026-04-26,Sunday,,,
2026-04-27,Monday,H,,
2026-04-28,Tuesday,A,,
2026-04-29,Wednesday,B,,
2026-04-30,Thursday,C,,
2026-05-01,Friday,,School Holiday,"Labour Day"
2026-05-02,Saturday,,,
2026-05-03,Sunday,,,
2026-05-04,Monday,D,,
2026-05-05,Tuesday,E,,
2026-05-06,Wednesday,G,,
2026-05-07,Thursday,H,,
2026-05-08,Friday,A,,
2026-05-09,Saturday,,,
2026-05-10,Sunday,,,
2026-05-11,Monday,,,
2026-05-12,Tuesday,,,
202Choose-05-13,Wednesday,,,
2026-05-14,Thursday,,,
2026-05-15,Friday,F,,"Summer Timetable"
2026-05-16,Saturday,,Special Timetable,"Summer Timetable; Speech Day"
2026-05-17,Sunday,,,
2026-05-18,Monday,G,,"Summer Timetable"
2026-05-19,Tuesday,H,,"Summer Timetable"
2026-05-20,Wednesday,A,,"Summer Timetable"
2026-05-21,Thursday,B,,"Summer Timetable"
2026-05-22,Friday,C,,"Summer Timetable"
2026-05-23,Saturday,,,
2026-05-24,Sunday,,,
2026-05-25,Monday,,School Holiday,"Summer Timetable; The day following the Birthday of the Buddha"
2026-05-26,Tuesday,,,"Summer Timetable"
2026-05-27,Wednesday,,,"Summer Timetable"
2026-05-28,Thursday,,,"Summer Timetable"
2026-05-29,Friday,,,
2026-05-30,Saturday,,,
2026-05-31,Sunday,,,
2026-06-01,Monday,H,,
2026-06-02,Tuesday,A,,
2026-06-03,Wednesday,,,"S1-5 Final Examination"
2026-06-04,Thursday,,,"S1-5 Final Examination"
2026-06-05,Friday,,,"S1-5 Final Examination"
2026-06-06,Saturday,,,
2026-06-07,Sunday,,,
2026-06-08,Monday,,,"S1-5 Final Examination"
2026-06-09,Tuesday,,,"S1-5 Final Examination"
2026-06-10,Wednesday,,,"S1-5 Final Examination"
2026-06-11,Thursday,,,"S1-5 Final Examination"
2026-06-12,Friday,,,"S1-5 Final Examination"
2026-06-13,Saturday,,,
2026-06-14,Sunday,,,
2026-06-15,Monday,,,"S1-5 Final Examination"
2026-06-16,Tuesday,,,"S1-5 Final Examination"
2026-06-17,Wednesday,,,"S1-5 Final Examination; S3 TSA (written)"
2026-06-18,Thursday,,,"S1-5 Final Examination; S3 TSA (written)"
2026-06-19,Friday,,School Holiday,"Tuen Ng Festival"
2026-06-20,Saturday,,,
2026-06-21,Sunday,,,
2026-06-22,Monday,,Special Timetable,"S1-5 Final Examination (Reserve); Staff Development Day"
2026-06-23,Tuesday,,Special Timetable,"Markers' Meetings"
2026-06-24,Wednesday,,,"S3 TSA (written) (Reserve); S1-5 Post-Exam Feedback Days"
2026-06-25,Thursday,,,"S1-5 Post-Exam Feedback Days"
2026-06-26,Friday,,,"S1-5 Post-Exam Feedback Days"
2026-06-27,Saturday,,,
2026-06-28,Sunday,,,
2026-06-29,Monday,,Special Timetable,"Musical Rehearsal"
2026-06-30,Tuesday,,Special Timetable,"Musical Rehearsal"
2026-07-01,Wednesday,,School Holiday,"Musical Rehearsal; HKSAR Establishment Day"
2026-07-02,Thursday,,Special Timetable,"Musical Rehearsal; Teachers' Meetings / Promotion Meetings"
2026-07-03,Friday,,Special Timetable,"Musical Rehearsal; General Staff Meeting"
2026-07-04,Saturday,,,
2026-07-05,Sunday,,,
2026-07-06,Monday,,Special Timetable,"Musical Shows"
2026-07-07,Tuesday,,Special Timetable,"Musical Shows; Release of SSPA Results"
2026-07-08,Wednesday,,Special Timetable,"Musical Shows"
2026-07-09,Thursday,,,"Musical Shows (Reserve); S4-5 Supplementary Lessons/SBA"
2026-07-10,Friday,,,"S4-5 Supplementary Lessons/SBA"
2026-07-11,Saturday,,,
2026-07-12,Sunday,,,
2026-07-13,Monday,,Special Timetable,"School Closing Ceremony"
2026-07-14,Tuesday,,School Holiday,"Summer Vacation; School Closing Ceremony (Reserve); Pre-S1 Hong Kong Attainment Test; S4-5 Re-exam"
2026-07-15,Wednesday,,School Holiday,"Summer Vacation; S4-5 Re-exam; Release of HKDSE Exam Results (S6)"
2026-07-16,Thursday,,School Holiday,"Summer Vacation; Careers Counselling (S6); S4-5 SBA"
2026-07-17,Friday,,School Holiday,"Summer Vacation; S4-5 SBA (Reserve)"
2026-07-18,Saturday,,School Holiday,"Summer Vacation"
2026-07-19,Sunday,,School Holiday,"Summer Vacation"
2026-07-20,Monday,,School Holiday,"Summer Vacation"
2026-07-21,Tuesday,,School Holiday,"Summer Vacation"
2026-07-22,Wednesday,,School Holiday,"Summer Vacation"
2026-07-23,Thursday,,School Holiday,"Summer Vacation"
2026-07-24,Friday,,School Holiday,"Summer Vacation"
2026-07-25,Saturday,,School Holiday,"Summer Vacation"
2026-07-26,Sunday,,School Holiday,"Summer Vacation"
2026-07-27,Monday,,School Holiday,"Summer Vacation"
2026-07-28,Tuesday,,School Holiday,"Summer Vacation; Release of S3 Subject Selection Results (tentative)"
2026-07-29,Wednesday,,School Holiday,"Summer Vacation"
2026-07-30,Thursday,,School Holiday,"Summer Vacation"
2026-07-31,Friday,,School Holiday,"Summer Vacation"
2026-08-01,Saturday,,School Holiday,"Summer Vacation"
2026-08-02,Sunday,,School Holiday,"Summer Vacation"
2026-08-03,Monday,,School Holiday,"Summer Vacation"
2026-08-04,Tuesday,,School Holiday,"Summer Vacation"
2026-08-05,Wednesday,,School Holiday,"Summer Vacation"
2026-08-06,Thursday,,School Holiday,"Summer Vacation"
2026-08-07,Friday,,School Holiday,"Summer Vacation"
2026-08-08,Saturday,,School Holiday,"Summer Vacation"
2026-08-09,Sunday,,School Holiday,"Summer Vacation"
2026-08-10,Monday,,School Holiday,"Summer Vacation"
2026-08-11,Tuesday,,School Holiday,"Summer Vacation"
2026-08-12,Wednesday,,School Holiday,"Summer Vacation"
2026-08-13,Thursday,,School Holiday,"Summer Vacation"
2026-08-14,Friday,,School Holiday,"Summer Vacation"
2026-08-15,Saturday,,School Holiday,"Summer Vacation"
2026-08-16,Sunday,,School Holiday,"Summer Vacation"
2026-08-17,Monday,,School Holiday,"Summer Vacation"
2026-08-18,Tuesday,,School Holiday,"Summer Vacation"
2026-08-19,Wednesday,,School Holiday,"Summer Vacation"
2026-08-20,Thursday,,School Holiday,"Summer Vacation"
2026-08-21,Friday,,School Holiday,"Summer Vacation"
2026-08-22,Saturday,,School Holiday,"Summer Vacation"
2026-08-23,Sunday,,School Holiday,"Summer Vacation"
2026-08-24,Monday,,School Holiday,"Summer Vacation"
2026-08-25,Tuesday,,School Holiday,"Summer Vacation"
2026-08-26,Wednesday,,School Holiday,"Summer Vacation"
2026-08-27,Thursday,,School Holiday,"Summer Vacation"
2026-08-28,Friday,,School Holiday,"Summer Vacation"
2028-08-29,Saturday,,School Holiday,"Summer Vacation"
2026-08-30,Sunday,,School Holiday,"Summer Vacation"
2026-08-31,Monday,,School Holiday,"Summer Vacation"`;

/**
 * Parses a simple CSV string into an array of objects.
 * Handles quoted fields containing commas.
 * @param {string} csvText - The CSV content.
 * @returns {Array<Object>} An array of event objects.
 */
function parseCSV(csvText) {
    const lines = csvText.trim().split('\n');
    const headers = lines[0].split(',');
    const data = [];
    for (let i = 1; i < lines.length; i++) {
        // Regex to split on commas, but not those inside double quotes
        const values = lines[i].split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/); 
        if (values.length === headers.length) {
            const entry = {};
            for (let j = 0; j < headers.length; j++) {
                entry[headers[j]] = values[j].replace(/"/g, ''); // Clean up quotes
            }
            data.push(entry);
        }
    }
    return data;
}

// Parse the CSV data *once* into a global variable for both apps to use
const ALL_SCHOOL_EVENTS = parseCSV(SCHOOL_EVENTS_CSV);


// --- TO-DO APP LOGIC ---
document.addEventListener('DOMContentLoaded', () => {
    
    // --- COMBINED TAB SWITCHING LOGIC ---
    const showTodoBtn = document.getElementById('show-todo-btn');
    const showScheduleBtn = document.getElementById('show-schedule-btn');
    const showFocusBtn = document.getElementById('show-focus-btn');
    
    const todoWrapper = document.getElementById('todo-view-wrapper');
    const scheduleWrapper = document.getElementById('schedule-view-wrapper');
    const focusWrapper = document.getElementById('focus-view-wrapper');

    function setActiveTab(activeBtn) {
        // Hide all wrappers
        todoWrapper.style.display = 'none';
        scheduleWrapper.style.display = 'none';
        focusWrapper.style.display = 'none';
        
        // Remove active class from all buttons
        showTodoBtn.classList.remove('active');
        showScheduleBtn.classList.remove('active');
        showFocusBtn.classList.remove('active');
        
        // Show the correct wrapper and set active class
        if (activeBtn === showTodoBtn) {
            todoWrapper.style.display = 'flex';
            showTodoBtn.classList.add('active');
        } else if (activeBtn === showScheduleBtn) {
            scheduleWrapper.style.display = 'block';
            showScheduleBtn.classList.add('active');
            
            // Logic to show class modal if schedule is clicked and no class is set
            const savedClass = localStorage.getItem('userClass');
            if (!savedClass) {
                document.getElementById('class-modal').style.display = 'flex';
            }
        } else if (activeBtn === showFocusBtn) {
            focusWrapper.style.display = 'block';
            showFocusBtn.classList.add('active');
            // Re-initialize map layout in case it was hidden
            if (planningMap) {
                planningMap.invalidateSize();
            }
        }
    }

    showTodoBtn.addEventListener('click', () => setActiveTab(showTodoBtn));
    showScheduleBtn.addEventListener('click', () => setActiveTab(showScheduleBtn));
    showFocusBtn.addEventListener('click', () => setActiveTab(showFocusBtn));

    // --- TUTORIAL LOGIC ---
    const tutorialOverlay = document.getElementById('tutorial-overlay');
    if (tutorialOverlay) {
        const hasVisited = localStorage.getItem('hasVisitedBefore');

        if (!hasVisited) {
            const spotlight = document.getElementById('tutorial-spotlight');
            const tooltip = document.getElementById('tutorial-tooltip');
            const tutorialText = document.getElementById('tutorial-text');
            const stepCounter = document.getElementById('tutorial-step-counter');
            const nextBtn = document.getElementById('tutorial-next-btn');
            const skipBtn = document.getElementById('tutorial-skip-btn');
            
            let currentStep = 0;

            const steps = [
                {
                    element: null, 
                    text: "Welcome to your Dashboard! Let's take a quick tour of the features.",
                    position: 'center'
                },
                {
                    element: '.app-nav',
                    text: "Use these tabs to switch between your 'To-Do List', 'School Schedule', and 'Flight Focus' timer.",
                    position: 'bottom'
                },
                {
                    element: '#task-form',
                    text: "Here you can add new tasks. Just type a name, pick a deadline, and click 'Add Task'.",
                    position: 'bottom'
                },
                {
                    element: '.view-switcher',
                    text: "You can view your tasks as a simple list or on a full calendar.",
                    position: 'bottom'
                },
                {
                    element: '.top-controls',
                    text: "Use these buttons to share your to-do list in real-time or transfer files with a peer.",
                    position: 'bottom'
                },
                {
                    element: '#show-schedule-btn',
                    text: "Now, let's check the Schedule app. Click 'Next' and we'll switch over.",
                    position: 'bottom',
                    action: () => setActiveTab(showScheduleBtn) // Use new tab function
                },
                {
                    element: '#schedule-view-wrapper .container',
                    text: "The first time you visit, you'll be asked for your class (e.g., 5D) to fetch the correct timetable.",
                    position: 'top'
                },
                 {
                    element: '#show-focus-btn',
                    text: "This tab opens the 'Flight Focus' timer, which helps you concentrate on tasks.",
                    position: 'bottom',
                    action: () => setActiveTab(showFocusBtn) // Use new tab function
                },
                {
                    element: '#seating-screen',
                    text: "When you start a flight, you can pick a task from your to-do list. Completing the flight will complete the task!",
                    position: 'center',
                    action: () => {
                        // Can't easily show this screen, so just switch back to to-do
                        setActiveTab(showTodoBtn);
                    }
                },
                {
                    element: null,
                    text: "That's it! You're all set. Enjoy using your dashboard.",
                    position: 'center'
                }
            ];

            function endTutorial() {
                tutorialOverlay.classList.remove('active');
                tooltip.classList.remove('active');
                setTimeout(() => {
                    tutorialOverlay.style.display = 'none';
                }, 500);
                localStorage.setItem('hasVisitedBefore', 'true');
                
                const savedClass = localStorage.getItem('userClass');
                if (!savedClass && showScheduleBtn.classList.contains('active')) { // Only show if on schedule tab
                    document.getElementById('class-modal').style.display = 'flex';
                }
            }

            function showStep(stepIndex) {
                if (stepIndex >= steps.length) {
                    endTutorial();
                    return;
                }
                
                const step = steps[stepIndex];
                
                if (step.action) {
                    step.action();
                }

                tooltip.classList.remove('active');
                
                const targetElement = step.element ? document.querySelector(step.element) : null;

                if(targetElement) {
                     targetElement.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
                } else {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }
                
                setTimeout(() => {
                    tutorialText.innerHTML = step.text;
                    stepCounter.textContent = `${stepIndex + 1} / ${steps.length}`;
                    
                    if (stepIndex === steps.length - 1) {
                        nextBtn.textContent = 'Finish';
                    } else {
                        nextBtn.textContent = 'Next';
                    }
                    
                    if (targetElement) {
                        const rect = targetElement.getBoundingClientRect();
                        
                        spotlight.style.display = 'block';
                        spotlight.style.width = `${rect.width + 20}px`;
                        spotlight.style.height = `${rect.height + 20}px`;
                        spotlight.style.top = `${rect.top - 10}px`;
                        spotlight.style.left = `${rect.left - 10}px`;
                        
                        let tooltipTop, tooltipLeft;

                        if (step.position === 'bottom') {
                            tooltipTop = rect.bottom + 20;
                        } else if (step.position === 'top') {
                            tooltipTop = rect.top - tooltip.offsetHeight - 20;
                        } else {
                            tooltipTop = rect.top + rect.height / 2 - tooltip.offsetHeight / 2;
                        }
                        
                        if (step.position !== 'center') {
                           tooltipLeft = rect.left + rect.width / 2 - tooltip.offsetWidth / 2;
                        } else {
                            tooltipLeft = '50%';
                            tooltipTop = '50%';
                        }


                        if (tooltipLeft < 10) tooltipLeft = 10;
                        if (tooltipLeft + tooltip.offsetWidth > window.innerWidth - 10) {
                            tooltipLeft = window.innerWidth - tooltip.offsetWidth - 10;
                        }
                        if (tooltipTop < 10) tooltipTop = 10;
                        if (tooltipTop + tooltip.offsetHeight > window.innerHeight - 10) {
                            tooltipTop = window.innerHeight - tooltip.offsetHeight - 10;
                        }
                        
                        tooltip.style.top = `${tooltipTop}px`;
                        tooltip.style.left = `${tooltipLeft}px`;

                        if(step.position === 'center') {
                             tooltip.style.transform = 'translate(-50%, -50%)';
                        } else {
                            tooltip.style.transform = 'translate(0, 0)';
                        }

                    } else { 
                        spotlight.style.display = 'none';
                        tooltip.style.top = '50%';
                        tooltip.style.left = '50%';
                        tooltip.style.transform = 'translate(-50%, -50%)';
                    }
                    tooltip.classList.add('active');
                }, 600); 
            }

            nextBtn.onclick = () => {
                currentStep++;
                showStep(currentStep);
            };

            skipBtn.onclick = endTutorial;
            
            setTimeout(() => {
                 tutorialOverlay.style.display = 'block';
                 setTimeout(() => { 
                    tutorialOverlay.classList.add('active');
                    showStep(currentStep);
                 }, 10);
            }, 500);
        }
    }

    
    // --- TO-DO APP SELECTORS ---
    const taskForm = document.getElementById('task-form');
    if (!taskForm) return;
    
    const taskNameInput = document.getElementById('task-name-input');
    const taskDeadlineInput = document.getElementById('task-deadline-input');
    const taskFinishDateInput = document.getElementById('task-finish-date-input');
    const taskList = document.getElementById('task-list');
    const timerElement = document.getElementById('timer');
    const timerDateElement = document.getElementById('timer-date');
    const notificationElement = document.getElementById('notification');
    const themeCheckbox = document.getElementById('theme-checkbox');
    const searchInput = document.getElementById('search-input');
    const mainView = document.getElementById('main-view');
    const sharingView = document.getElementById('sharing-view');
    const fileTransferView = document.getElementById('file-transfer-view');
    const toggleSharingButton = document.getElementById('toggle-sharing-button');
    const toggleFileTransferButton = document.getElementById('toggle-file-transfer-button');
    const backButtons = document.querySelectorAll('.back-button');
    const topControls = document.querySelector('.top-controls');
    const myPeerIdInput = document.getElementById('my-peer-id-input');
    const setPeerIdButton = document.getElementById('set-peer-id-button');
    const activePeerIdElement = document.getElementById('active-peer-id');
    const remotePeerIdInput = document.getElementById('remote-peer-id-input');
    const connectButton = document.getElementById('connect-button');
    const connectionStatusElement = document.getElementById('connection-status');
    const peerSelect = document.getElementById('peer-select');
    const fileInput = document.getElementById('file-input');
    const sendFileButton = document.getElementById('send-file-button');
    const receivedFilesList = document.getElementById('received-files-list');

    // --- Calendar Elements ---
    const showListViewBtn = document.getElementById('show-list-view-btn');
    const showCalendarViewBtn = document.getElementById('show-calendar-view-btn');
    const listView = document.getElementById('list-view');
    const calendarView = document.getElementById('calendar-view');
    const monthYearHeader = document.getElementById('month-year-header');
    const prevMonthBtn = document.getElementById('prev-month-btn');
    const nextMonthBtn = document.getElementById('next-month-btn');
    const calendarGrid = document.getElementById('calendar-grid');
    let calendarDate = new Date();

    let peer;
    const connections = [];

    // --- PeerJS & WebRTC Logic ---
    function getRecentPeers() { const p = localStorage.getItem('recentPeerIds'); return p ? JSON.parse(p) : []; }
    function addRecentPeer(peerId) { let p = getRecentPeers().filter(id => id !== peerId); p.unshift(peerId); if (p.length > 5) p.pop(); localStorage.setItem('recentPeerIds', JSON.stringify(p)); localStorage.setItem('lastConnectedPeerId', peerId); }
    function initializePeer(requestedId) { if (peer) peer.destroy(); peer = new Peer(requestedId); peer.on('open', (id) => { activePeerIdElement.textContent = id; activePeerIdElement.onclick = () => { navigator.clipboard.writeText(id); showNotification('Your active ID has been copied!', 'info'); }; const recent = getRecentPeers(); if (recent.length > 0) setTimeout(() => { showNotification('Reconnecting to recent peers...', 'info'); recent.forEach(connectToPeer); }, 500); }); peer.on('connection', (conn) => { showNotification(`Incoming connection from ${conn.peer}`, 'info'); setupConnection(conn); }); peer.on('error', (err) => { console.error('PeerJS error:', err); showNotification(err.type === 'unavailable-id' ? `ID "${requestedId}" is taken.` : `Connection error: ${err.message}`); activePeerIdElement.textContent = 'Error'; }); }
    setPeerIdButton.onclick = () => { const id = myPeerIdInput.value.trim(); if (!id) { showNotification('Please enter a persistent ID.'); return; } localStorage.setItem('myPeerId', id); showNotification(`Setting ID to "${id}"...`, 'info'); initializePeer(id); };
    const savedPeerId = localStorage.getItem('myPeerId');
    if (savedPeerId) { myPeerIdInput.value = savedPeerId; initializePeer(savedPeerId); } else { activePeerIdElement.textContent = "Set an ID to connect"; }
    function setupConnection(conn) { conn.on('open', () => { if (connections.some(c => c.peer === conn.peer)) { conn.close(); return; } connections.push(conn); updateConnectionStatus(); updatePeerSelectDropdown(); if (conn.metadata.isInitiator) addRecentPeer(conn.peer); conn.send({ type: 'SYNC_ALL', tasks: getTasks() }); }); conn.on('data', handleRemoteData); conn.on('close', () => { const index = connections.findIndex(c => c.peer === conn.peer); if (index > -1) connections.splice(index, 1); updateConnectionStatus(); updatePeerSelectDropdown(); showNotification(`Disconnected from ${conn.peer}`, 'info'); }); }
    function connectToPeer(remoteId) { if (!peer || peer.disconnected) { showNotification('You must set your ID before connecting.', 'error'); return; } if (!remoteId || remoteId === peer.id || connections.some(c => c.peer === remoteId)) return; showNotification(`Attempting to connect to ${remoteId}...`, 'info'); const conn = peer.connect(remoteId, { metadata: { isInitiator: true } }); setupConnection(conn); }
    connectButton.onclick = () => connectToPeer(remotePeerIdInput.value.trim());
    function updateConnectionStatus() { if (connections.length > 0) { const ids = connections.map(c => c.peer).join(', '); connectionStatusElement.innerHTML = `<strong>Connected to:</strong> ${ids}`; connectionStatusElement.className = 'connected'; } else { connectionStatusElement.textContent = 'Status: Not Connected'; connectionStatusElement.className = 'disconnected'; } }
    function broadcast(data) { connections.forEach(conn => { if (conn.open) conn.send(data); }); }
    function handleRemoteData(data) { if (data.type === 'FILE_TRANSFER') { handleReceivedFile(data); return; } let tasks = getTasks(); let updated = false; let index; switch (data.type) { case 'ADD_TASK': if (!tasks.some(t => t.id === data.task.id)) { tasks.push(data.task); updated = true; } break; case 'TOGGLE_COMPLETE': index = tasks.findIndex(t => t.id == data.taskId); if (index > -1) { Object.assign(tasks[index], { isCompleted: data.isCompleted, finishDate: data.finishDate }); updated = true; } break; case 'SOFT_DELETE_TASK': index = tasks.findIndex(t => t.id == data.taskId); if (index > -1) { tasks[index].isDeleted = true; tasks[index].deletedTimestamp = data.timestamp; updated = true; } break; case 'UPDATE_TASK': index = tasks.findIndex(t => t.id == data.taskId); if (index > -1) { Object.assign(tasks[index], data.updatedFields); updated = true; } break; case 'SYNC_ALL': const map = new Map(tasks.map(t => [t.id, t])); data.tasks.forEach(rt => map.set(rt.id, rt)); tasks = Array.from(map.values()); updated = true; break; } if (updated) { saveTasks(tasks); loadTasks(); renderCalendar(); } }
    const lastPeerId = localStorage.getItem('lastConnectedPeerId'); if (lastPeerId) remotePeerIdInput.value = lastPeerId;
    function updatePeerSelectDropdown() { peerSelect.innerHTML = ''; if (connections.length === 0) { peerSelect.innerHTML = '<option>No peers connected</option>'; peerSelect.disabled = true; sendFileButton.disabled = true; } else { connections.forEach(conn => { peerSelect.innerHTML += `<option value="${conn.peer}">${conn.peer}</option>`; }); peerSelect.disabled = false; sendFileButton.disabled = false; } }
    sendFileButton.onclick = () => { const peerId = peerSelect.value; const file = fileInput.files[0]; if (!peerId || peerId === 'No peers connected') { showNotification('Please select a peer.'); return; } if (!file) { showNotification('Please select a file.'); return; } const conn = connections.find(c => c.peer === peerId); if (!conn) { showNotification('Connection lost.'); return; } const reader = new FileReader(); reader.onload = (event) => { conn.send({ type: 'FILE_TRANSFER', file: event.target.result, fileName: file.name, fileType: file.type }); showNotification(`Sending ${file.name} to ${peerId}...`, 'info'); }; reader.readAsArrayBuffer(file); };
    function handleReceivedFile({ file, fileName, fileType }) { const blob = new Blob([file], { type: fileType }); const url = URL.createObjectURL(blob); receivedFilesList.innerHTML += `<li><span>${fileName}</span><a href="${url}" download="${fileName}" class="download-link">Download</a></li>`; showNotification(`You received a file: ${fileName}`, 'info'); }
    
    // --- UI & View Logic ---
    function showView(viewToShow) { [mainView, sharingView, fileTransferView].forEach(v => v.style.display = 'none'); viewToShow.style.display = 'block'; topControls.style.display = (viewToShow === mainView) ? 'flex' : 'none'; }
    toggleSharingButton.onclick = () => showView(sharingView);
    toggleFileTransferButton.onclick = () => showView(fileTransferView);
    backButtons.forEach(button => button.onclick = () => showView(mainView));
    searchInput.oninput = (e) => { const term = e.target.value.toLowerCase(); taskList.querySelectorAll('.task-item').forEach(task => { const name = task.querySelector('.task-name').textContent.toLowerCase(); task.classList.toggle('hidden', !name.includes(term)); }); };
    function setTheme(theme) { document.body.classList.toggle('dark-mode', theme === 'dark'); themeCheckbox.checked = theme === 'dark'; localStorage.setItem('theme', theme); }
    themeCheckbox.onchange = () => setTheme(themeCheckbox.checked ? 'dark' : 'light');
    const savedTheme = localStorage.getItem('theme'); const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches; setTheme(savedTheme || (prefersDark ? 'dark' : 'light'));
    function showNotification(message, type = 'error') { notificationElement.textContent = message; notificationElement.className = `notification ${type} show`; setTimeout(() => { notificationElement.className = `notification ${type}`; }, 4000); }
    
    // --- Timer & Reminder Logic ---
    function updateTimer() { const now = new Date(); timerDateElement.textContent = now.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }); timerElement.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }); }
    updateTimer(); setInterval(updateTimer, 1000);
    function checkReminders() { const tasks = getTasks().filter(t => !t.isDeleted); const now = new Date(); now.setHours(0, 0, 0, 0); const reminded = JSON.parse(sessionStorage.getItem('remindedTasks')) || []; let delay = 0; tasks.forEach(task => { if (!task.isCompleted && !reminded.includes(task.id)) { const deadline = new Date(task.deadline + 'T00:00:00'); if (now.getTime() === deadline.getTime()) { setTimeout(() => { const name = escapeHTML(task.name).substring(0, 30) + (task.name.length > 30 ? '...' : ''); showNotification(`Reminder: "${name}" is due today!`, 'reminder'); }, delay); delay += 500; reminded.push(task.id); } } }); sessionStorage.setItem('remindedTasks', JSON.stringify(reminded)); }
    
    // --- Task CRUD Logic (Shared with Flight Focus) ---
    function truncateText(text, maxLength) { if (text.length <= maxLength) { return text; } return text.slice(0, maxLength) + '...'; }
    taskForm.onsubmit = (e) => { e.preventDefault(); const name = taskNameInput.value.trim(); const deadline = taskDeadlineInput.value; const finishDate = taskFinishDateInput.value; if (name === '' || deadline === '') { showNotification('Task name and deadline are required.'); return; } const task = { id: Date.now(), name, deadline, isCompleted: false, finishDate: finishDate || null, isDeleted: false, deletedTimestamp: null }; let tasks = getTasks(); tasks.push(task); saveTasks(tasks); loadTasks(); renderCalendar(); broadcast({ type: 'ADD_TASK', task }); taskForm.reset(); taskNameInput.focus(); };
    taskList.onchange = (e) => { if (e.target.classList.contains('complete-checkbox')) { toggleComplete(Number(e.target.closest('.task-item').dataset.id)); } };
    taskList.onclick = (e) => { const item = e.target.closest('.task-item'); if (!item) return; const id = Number(item.dataset.id); if (e.target.closest('.deadline-text')) { item.style.transition = 'opacity 0.3s ease, transform 0.3s ease'; item.style.opacity = '0'; item.style.transform = 'translateX(-20px)'; setTimeout(() => deleteTask(id), 300); } else if (e.target.classList.contains('task-name')) makeEditable(e.target, id, 'name'); };
    function makeEditable(element, id, field) { const original = getTaskById(id)[field]; const input = document.createElement('input'); input.type = 'text'; input.value = original; input.className = 'edit-input-field'; element.replaceWith(input); input.focus(); const save = () => { const newValue = input.value.trim(); if (newValue && newValue !== original) { updateTask(id, { [field]: newValue }); } else { loadTasks(); renderCalendar(); } }; input.onblur = save; input.onkeydown = (e) => { if (e.key === 'Enter') input.blur(); if (e.key === 'Escape') { loadTasks(); renderCalendar(); } }; }
    function addTaskToDOM(task) { const li = document.createElement('li'); li.className = `task-item ${task.isCompleted ? 'completed' : ''}`; li.dataset.id = task.id; const deadline = new Date(task.deadline + 'T00:00:00'); let status = ''; if (!task.isCompleted) { const now = new Date(); now.setHours(0, 0, 0, 0); const diff = Math.ceil((deadline - now) / 864e5); if (diff > 0) status = `<span class="deadline-status future">${diff} day${diff === 1 ? '' : 's'} left</span>`; else if (diff === 0) status = `<span class="deadline-status today">Due today</span>`; else { const overdue = Math.abs(diff); status = `<span class="deadline-status overdue">Overdue by ${overdue} day${overdue === 1 ? '' : 's'}</span>`; } } li.innerHTML = `<input type="checkbox" class="complete-checkbox" ${task.isCompleted ? 'checked' : ''}><div class="task-details"><div class="task-name" title="Click to edit">${escapeHTML(task.name)}</div><div class="task-info"><span class="deadline-text" title="Click to delete"><strong>Deadline:</strong> <span>${deadline.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</span></span> ${status} | <strong>Finished:</strong> <span>${task.finishDate ? new Date(task.finishDate.includes('T') ? task.finishDate : task.finishDate + 'T00:00:00').toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : 'Pending'}</span></div></div>`; taskList.appendChild(li); }
    
    function getTasks() { try { return JSON.parse(localStorage.getItem('tasks')) || []; } catch (e) { return []; } }
    function getTaskById(id) { return getTasks().find(task => task.id === id); }
    function saveTasks(tasks) { localStorage.setItem('tasks', JSON.stringify(tasks)); }
    
    function loadTasks() { const tasks = getTasks().filter(t => !t.isDeleted); tasks.sort((a, b) => new Date(a.deadline) - new Date(b.deadline)); taskList.innerHTML = ''; tasks.forEach(addTaskToDOM); }
    function updateTask(id, fields) { let tasks = getTasks(); const index = tasks.findIndex(t => t.id == id); if (index > -1) { tasks[index] = { ...tasks[index], ...fields }; saveTasks(tasks); broadcast({ type: 'UPDATE_TASK', taskId: id, updatedFields: fields }); } loadTasks(); renderCalendar(); }
    function toggleComplete(id) { const tasks = getTasks(); const index = tasks.findIndex(t => t.id == id); if (index > -1) { const task = tasks[index]; task.isCompleted = !task.isCompleted; if (task.isCompleted) task.finishDate = task.finishDate || new Date().toISOString().split('T')[0]; saveTasks(tasks); broadcast({ type: 'TOGGLE_COMPLETE', taskId: id, isCompleted: task.isCompleted, finishDate: task.finishDate }); } loadTasks(); renderCalendar(); }
    
    function deleteTask(id) { let tasks = getTasks(); const index = tasks.findIndex(t => t.id == id); const timestamp = Date.now(); if (index > -1) { tasks[index].isDeleted = true; tasks[index].deletedTimestamp = timestamp; saveTasks(tasks); broadcast({ type: 'SOFT_DELETE_TASK', taskId: id, timestamp: timestamp }); loadTasks(); renderCalendar(); } }

    function cleanupOldDeletedTasks() { const tasks = getTasks(); const now = Date.now(); const tenDaysAgo = now - (10 * 24 * 60 * 60 * 1000); const tasksToKeep = tasks.filter(task => { return !task.isDeleted || (task.isDeleted && task.deletedTimestamp > tenDaysAgo); }); if (tasksToKeep.length < tasks.length) { console.log(`Garbage collected ${tasks.length - tasksToKeep.length} old deleted tasks.`); saveTasks(tasksToKeep); } }

    function escapeHTML(str) { const div = document.createElement('div'); div.textContent = str; return div.innerHTML; }
    
    // --- Calendar Logic ---
    calendarGrid.addEventListener('click', (e) => {
        const target = e.target.closest('.calendar-task, .calendar-event');
        if (target) {
            const fullName = target.getAttribute('title');
            if (fullName) {
                showNotification(fullName, 'info');
            }
        }
    });

    function renderCalendar() {
        calendarGrid.innerHTML = '';
        const year = calendarDate.getFullYear();
        const month = calendarDate.getMonth();
        monthYearHeader.textContent = `${calendarDate.toLocaleString('default', { month: 'long' })} ${year}`;

        const firstDayOfMonth = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        
        const tasks = getTasks().filter(t => !t.isDeleted); 
        const today = new Date();

        const generateDayElement = (date, isCurrentMonth) => {
            const dayEl = document.createElement('div');
            dayEl.className = 'calendar-day';
            if (!isCurrentMonth) {
                dayEl.classList.add('other-month');
            }
            if (date.toDateString() === today.toDateString()) {
                dayEl.classList.add('current-day');
            }

            const tasksForDay = tasks.filter(task => {
                const taskDeadline = new Date(task.deadline + 'T00:00:00');
                return taskDeadline.toDateString() === date.toDateString();
            });
            
            let tasksHtml = tasksForDay.map(task => 
                `<div class="calendar-task ${task.isCompleted ? 'completed' : ''}" title="${escapeHTML(task.name)}">${escapeHTML(truncateText(task.name, 8))}</div>`
            ).join('');

            const y = date.getFullYear();
            const m = (date.getMonth() + 1).toString().padStart(2, '0');
            const d = date.getDate().toString().padStart(2, '0');
            const lookupDate = `${y}-${m}-${d}`;

            const eventForDay = ALL_SCHOOL_EVENTS.find(e => e.Date === lookupDate);
            
            let cycleDayHtml = '';
            let holidayClass = '';
            let eventsHtml = '';
            const dayOfWeek = date.getDay(); 

            if (eventForDay) {
                if(eventForDay.CycleDay) {
                     cycleDayHtml = `<div class="cycle-day">${eventForDay.CycleDay}</div>`;
                }
                if(eventForDay.Type.includes('Holiday') || eventForDay.Events.includes('Holiday')) {
                    holidayClass = ' holiday';
                }
                if(eventForDay.Events) {
                    eventsHtml = eventForDay.Events.split(';').map(event => {
                        const trimmedEvent = event.trim();
                        if (trimmedEvent) {
                            return `<div class="calendar-event" title="${escapeHTML(trimmedEvent)}">${escapeHTML(truncateText(trimmedEvent, 8))}</div>`;
                        }
                        return '';
                    }).join('');
                }
            }
            
            if (dayOfWeek === 0 || dayOfWeek === 6) {
                holidayClass = ' holiday';
            }

            dayEl.innerHTML = `<div class="day-number${holidayClass}">${date.getDate()}</div>
                               ${cycleDayHtml}
                               <div class="calendar-tasks">${eventsHtml}${tasksHtml}</div>`;
            
            return dayEl;
        };

        // Days from previous month
        const prevMonth = new Date(year, month, 0);
        const prevMonthDays = prevMonth.getDate();
        for (let i = firstDayOfMonth; i > 0; i--) {
            const day = prevMonthDays - i + 1;
            calendarGrid.appendChild(generateDayElement(new Date(year, month - 1, day), false));
        }

        // Days from current month
        for (let i = 1; i <= daysInMonth; i++) {
            calendarGrid.appendChild(generateDayElement(new Date(year, month, i), true));
        }

        // Days from next month
        const lastDayOfMonth = new Date(year, month, daysInMonth).getDay();
        const daysToFill = 6 - lastDayOfMonth;
         if (lastDayOfMonth !== 6) { // Only fill if month doesn't end on Saturday
            for (let i = 1; i <= daysToFill; i++) {
                calendarGrid.appendChild(generateDayElement(new Date(year, month + 1, i), false));
            }
         }
    }

    showListViewBtn.onclick = () => {
        listView.style.display = 'block';
        calendarView.style.display = 'none';
        showListViewBtn.classList.add('active');
        showCalendarViewBtn.classList.remove('active');
    };

    showCalendarViewBtn.onclick = () => {
        listView.style.display = 'none';
        calendarView.style.display = 'flex';
        showListViewBtn.classList.remove('active');
        showCalendarViewBtn.classList.add('active');
        renderCalendar();
    };

    prevMonthBtn.onclick = () => {
        calendarDate.setMonth(calendarDate.getMonth() - 1);
        renderCalendar();
    };

    nextMonthBtn.onclick = () => {
        calendarDate.setMonth(calendarDate.getMonth() + 1);
        renderCalendar();
    };

    // Initial Load for To-Do
    loadTasks();
    checkReminders(); 
    cleanupOldDeletedTasks();

    
    // --- SCHEDULE APP LOGIC (IIFE) ---
    (function() {
        const API_URL = 'https://iot.spyc.hk/timetable';
        let classTimetableData = null; 

        const modal = document.getElementById('class-modal');
        const classForm = document.getElementById('class-form');
        const classInput = document.getElementById('class-input');
        const scheduleSubtitle = document.getElementById('schedule-subtitle');

        function formatDisplayDate(date) { return date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }); }
        function formatLookupDate(date) { 
            const y = date.getFullYear();
            const m = (date.getMonth() + 1).toString().padStart(2, '0');
            const d = date.getDate().toString().padStart(2, '0');
            return `${y}-${m}-${d}`;
        }
        function renderEvents(element, eventsForDay) { if (!eventsForDay || eventsForDay.length === 0) { element.innerHTML = '<p class="text-gray-500 italic">No events scheduled.</p>'; return; } const event = eventsForDay[0]; let html = ''; if (event.CycleDay) { html += `<div class="flex items-center bg-gray-50 p-3 rounded-lg"><span class="bg-gray-200 text-gray-700 text-sm font-bold mr-3 px-2.5 py-1 rounded-full">Cycle Day</span><span class="text-gray-800 font-semibold">${event.CycleDay}</span></div>`; } if (event.Type) { html += `<div class="flex items-center bg-blue-50 p-3 rounded-lg"><span class="bg-blue-100 text-blue-800 text-sm font-bold mr-3 px-2.5 py-1 rounded-full">Type</span><span class="text-gray-800">${event.Type}</span></div>`; } if (event.Events) { const eventItems = event.Events.split(';').map(e => e.trim()).join('<br>'); html += `<div class="flex items-start bg-green-50 p-3 rounded-lg"><span class="bg-green-100 text-green-800 text-sm font-bold mr-3 px-2.5 py-1 rounded-full whitespace-nowWarp">Events</span><span class="text-gray-800">${eventItems}</span></div>`; } element.innerHTML = html || '<p class="text-gray-500 italic">No specific events listed.</p>'; }
        
        function renderTimetable(element, eventData) {
            if (!eventData || !eventData.CycleDay || !classTimetableData || !classTimetableData[eventData.CycleDay]) {
                element.innerHTML = ''; return;
            }
            const cycleDay = eventData.CycleDay;
            const schedule = classTimetableData[cycleDay];
            let tableHtml = `<h3 class="text-xl font-bold text-gray-700 mt-6 mb-3">Timetable (Day ${cycleDay})</h3><div class="overflow-x-auto rounded-lg border border-gray-200"><table class="min-w-full divide-y divide-gray-200"><thead class="bg-gray-50"><tr><th scope="col" class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th></tr></thead><tbody class="bg-white divide-y divide-gray-200">`;
            
            schedule.forEach(item => {
                let subject = item.subject || "";
                const match = subject.match(/\[([1-3]X)\]/);
                if (match) {
                    subject = match[1];
                }
                if (subject.toLowerCase().includes('recess') || subject.toLowerCase().includes('lunch')) {
                    tableHtml += `<tr><td class="px-4 py-2 text-center bg-gray-100 font-medium text-sm text-gray-600">${subject}</td></tr>`;
                } else {
                    tableHtml += `<tr><td class="px-4 py-3 whitespace-pre-wrap text-sm text-gray-600">${subject}</td></tr>`;
                }
            });
            tableHtml += `</tbody></table></div>`;
            element.innerHTML = tableHtml;
        }

        async function fetchAndRenderSchedule(userClass) {
            scheduleSubtitle.textContent = `Loading schedule for class ${userClass}...`;
            try {
                const response = await fetch(API_URL);
                if (!response.ok) throw new Error(`Network response error`);
                const data = await response.json();

                if (!data[userClass]) {
                    console.error(`Class "${userClass}" not found.`);
                    localStorage.removeItem('userClass');
                    modal.style.display = 'flex';
                    scheduleSubtitle.textContent = `Class "${userClass}" not found. Please try again.`;
                    return;
                }
                classTimetableData = data[userClass];
                scheduleSubtitle.textContent = `Showing Timetable for class ${userClass}.`;
                
                const today = new Date(); 
                const tomorrow = new Date();
                tomorrow.setDate(today.getDate() + 1);

                document.getElementById('today-date').textContent = formatDisplayDate(today);
                document.getElementById('tomorrow-date').textContent = formatDisplayDate(tomorrow);

                const todaysEvents = ALL_SCHOOL_EVENTS.filter(e => e.Date === formatLookupDate(today));
                const tomorrowsEvents = ALL_SCHOOL_EVENTS.filter(e => e.Date === formatLookupDate(tomorrow));

                renderEvents(document.getElementById('today-events'), todaysEvents);
                renderTimetable(document.getElementById('today-timetable'), todaysEvents.length > 0 ? todaysEvents[0] : null);

                renderEvents(document.getElementById('tomorrow-events'), tomorrowsEvents);
                renderTimetable(document.getElementById('tomorrow-timetable'), tomorrowsEvents.length > 0 ? tomorrowsEvents[0] : null);

            } catch (error) {
                console.error('Failed to fetch timetable:', error);
                scheduleSubtitle.textContent = "Could not load schedule. Please try again later.";
            }
        }

        classForm.onsubmit = (e) => {
            e.preventDefault();
            const userClass = classInput.value.trim().toUpperCase();
            if (userClass) {
                localStorage.setItem('userClass', userClass);
                modal.style.display = 'none';
                fetchAndRenderSchedule(userClass);
            }
        };
        
        // Initial check for saved class
        const savedClass = localStorage.getItem('userClass');
        const hasVisited = localStorage.getItem('hasVisitedBefore');

        if (savedClass) {
            fetchAndRenderSchedule(savedClass);
        } else if (hasVisited) {
            scheduleSubtitle.textContent = "Please enter your class to begin.";
        } else {
            scheduleSubtitle.textContent = "Please enter your class to begin.";
        }
    })(); // End Schedule IIFE


    // =================================
    // --- FLIGHT FOCUS APP LOGIC ---
    // =================================
    
    // --- DOM Elements ---
    const focusScreens = {
        planning: document.getElementById('planning-screen'),
        seating: document.getElementById('seating-screen'),
        inflight: document.getElementById('inflight-screen'),
        ticket: document.getElementById('ticket-animation-screen'),
        passport: document.getElementById('passport-screen')
    };
    const allScreens = document.querySelectorAll('#focus-view-wrapper .screen');
    
    const boardingPassContainer = document.getElementById('boarding-pass-container');
    const ticketTop = document.getElementById('ticket-top');
    const ticketBottom = document.getElementById('ticket-bottom');

    const planningMapEl = document.getElementById('map-planning');
    const inflightMapEl = document.getElementById('map-inflight');
    const planningInstructions = document.getElementById('planning-instructions');
    const flightInfoPlanning = document.getElementById('flight-info-planning');
    const nextToSeatingBtn = document.getElementById('next-to-seating-btn');
    const viewPassportBtn = document.getElementById('view-passport-btn');
    const focusBackToTodoBtn = document.getElementById('focus-back-to-todo-btn');
    
    const seatMapContainer = document.getElementById('seat-map');
    const seatMapTitle = document.getElementById('seat-map-title');
    const taskSelectDropdown = document.getElementById('task-select-dropdown');
    const focusTaskInput = document.getElementById('focus-task-input');
    const seatInfo = document.getElementById('seat-info');
    const startFocusBtn = document.getElementById('start-focus-btn');
    
    const inflightDashboardItems = document.querySelectorAll('#inflight-dashboard > div');
    const timeLeftEl = document.getElementById('time-left');
    const routeInfoEl = document.getElementById('route-info');
    const distanceInfoEl = document.getElementById('distance-info');
    const endFlightBtn = document.getElementById('end-flight-btn');
    
    const passportList = document.getElementById('passport-list');
    const backToPlanningBtn = document.getElementById('back-to-planning-btn');
    const backToPlanningBtn1 = document.getElementById('back-to-planning1-btn'); // Reset button

    // --- State Management ---
    let flightState = {
        airports: [],
        currentScreen: 'planning',
        departure: null,
        arrival: null,
        selectedSeat: null,
        focusTask: '',
        selectedTaskId: null, // <-- NEW: To store ID from to-do list
        selectedTaskName: '', // <-- NEW: To store name from to-do list
        flightDistance: 0,
        focusDuration: 0,
        timerInterval: null,
        startTime: null,
        passport: [],
        isLongHaul: false
    };
    
    // --- Maps ---
    let planningMap, inflightMap;
    let airportMarkers = [];
    let routeLine, planeMarker;

    // --- Passport Functions ---
    function saveFlightToPassport(completed) {
        const focusedTime = Date.now() - flightState.startTime;
        const flightCode = `FC ${Math.floor(Math.random() * 900) + 100}`;
        const flightRecord = {
            id: Date.now(),
            flightCode: flightCode,
            departure: flightState.departure,
            arrival: flightState.arrival,
            task: flightState.focusTask,
            seat: flightState.selectedSeat,
            aircraft: flightState.isLongHaul ? 'B777' : 'A320',
            duration: completed ? flightState.focusDuration : focusedTime,
            distance: flightState.flightDistance,
            completed: completed,
            date: new Date().toISOString()
        };
        flightState.passport.push(flightRecord);
        localStorage.setItem('flightFocusPassport', JSON.stringify(flightState.passport));
    }
    
    function loadPassport() {
        const savedPassport = localStorage.getItem('flightFocusPassport');
        if (savedPassport) {
            flightState.passport = JSON.parse(savedPassport);
        }
    }

    function displayPassport(highlightNew = false, newFlightId = null) {
        passportList.innerHTML = '';
        if (flightState.passport.length === 0) {
            passportList.innerHTML = '<p class="text-gray-400 text-center col-span-1 sm:col-span-2">No flights recorded yet.</p>';
            return;
        }
        // Show newest first
        flightState.passport.slice().reverse().forEach((flight, index) => {
            const entry = document.createElement('div');
            entry.classList.add('passport-entry', 'text-gray-800');
            if (highlightNew && flight.id === newFlightId) {
                entry.classList.add('stamp-animation');
            } else {
                entry.style.animation = `fadeInUp 0.5s ease forwards ${index * 0.1}s`;
            }
            entry.innerHTML = `
                <div class="flex justify-between items-center mb-2">
                    <span class="text-xs font-bold">${new Date(flight.date).toLocaleDateString()}</span>
                    <span class="text-xs font-semibold ${flight.completed ? 'text-green-600' : 'text-yellow-600'}">
                        ${flight.completed ? 'COMPLETED' : 'DIVERTED'}
                    </span>
                </div>
                <p class="text-sm font-bold">${flight.flightCode}</p>
                <p class="text-sm font-bold">${flight.departure.code} → ${flight.arrival.code}</p>
                <p class="text-xs truncate" title="${escapeHTML(flight.task)}">Task: ${escapeHTML(flight.task)}</p>
                <p class="text-xs">Seat: ${flight.seat}</p>
                <p class="text-xs">Aircraft: ${flight.aircraft}</p>
                <p class="text-xs">Duration: ${formatTime(flight.duration)}</p>
                <p class="text-xs">Distance: ${Math.round(flight.distance)} km</p>
            `;
            passportList.appendChild(entry);
        });
    }

    // --- Utility Functions ---
    function switchFocusScreen(screenName) {
        const newScreen = focusScreens[screenName];
        if (!newScreen) return;

        allScreens.forEach(s => s.classList.remove('is-active'));
        newScreen.classList.add('is-active');
        flightState.currentScreen = screenName;
        
        if (screenName === 'seating') {
            populateTaskDropdown(); // <-- NEW: Populate tasks
            generateSeatMap();
            const seats = document.querySelectorAll('#seat-map > button');
            seats.forEach((seat, index) => {
                seat.style.opacity = 0;
                seat.style.animation = `fadeInUp 0.5s ease forwards ${index * 0.005}s`;
            });
        } else if (screenName === 'inflight') {
            inflightDashboardItems.forEach((item, index) => {
                item.style.opacity = 0;
                item.style.animation = `fadeInUp 0.6s ease forwards ${0.2 + index * 0.2}s`;
            });
        } else if (screenName === 'passport') {
            displayPassport();
        } else if (screenName === 'planning') {
            resetFlightPlan();
        }
    }

    // --- NEW: Function to populate task dropdown ---
    function populateTaskDropdown() {
        const tasks = getTasks().filter(t => !t.isCompleted && !t.isDeleted);
        taskSelectDropdown.innerHTML = '<option value="">--- Select a task from your list ---</option>';
        if (tasks.length > 0) {
            tasks.forEach(task => {
                const option = document.createElement('option');
                option.value = task.id;
                option.textContent = task.name;
                taskSelectDropdown.appendChild(option);
            });
        }
        taskSelectDropdown.innerHTML += '<option value="new">--- Or type a new task below ---</option>';
        focusTaskInput.value = '';
        focusTaskInput.style.display = 'none'; // Hide by default
    }
    
    function calculateDistance(lat1, lon1, lat2, lon2) {
        const R = 6371;
        const dLat = deg2rad(lat2 - lat1);
        const dLon = deg2rad(lon2 - lon2);
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }

    function deg2rad(deg) {
        return deg * (Math.PI / 180);
    }
    
    function calculateFlightTime(distance) {
        const averageSpeedKmh = 850;
        const hours = distance / averageSpeedKmh;
        return hours * 60 * 60 * 1000;
    }
    
    function formatTime(ms) {
        if (ms < 0) ms = 0;
        const totalSeconds = Math.floor(ms / 1000);
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }
    
    // --- Initialization ---
    function initFlightFocus() {
        loadPassport();
        parseAirportData();
        initPlanningMap();
        addFlightFocusEventListeners();
        switchFocusScreen('planning');
    }

    function parseAirportData() {
        // This is a long string of CSV data.
        const csvText = `name,code,lat,lng
Hartsfield-Jackson Atlanta Int'l,ATL,33.6407,-84.4277
Beijing Capital Int'l,PEK,40.0801,116.5845
Dubai Int'l,DXB,25.2532,55.3657
Los Angeles Int'l,LAX,33.9416,-118.4085
Tokyo Haneda Airport,HND,35.5494,139.7798
O'Hare Int'l Airport,ORD,41.9742,-87.9073
London Heathrow Airport,LHR,51.4700,-0.4543
Hong Kong Int'l Airport,HKG,22.3080,113.9185
Shanghai Pudong Int'l,PVG,31.1444,121.8053
Paris-Charles de Gaulle Airport,CDG,49.0097,2.5479
Amsterdam Airport Schiphol,AMS,52.3105,4.7683
Dallas/Fort Worth Int'l,DFW,32.8998,-97.0403
Guangzhou Baiyun Int'l,CAN,23.3924,113.2988
Frankfurt Airport,FRA,50.0379,8.5622
Istanbul Airport,IST,41.2753,28.7519
Indira Gandhi Int'l Airport,DEL,28.5562,77.1000
Soekarno-Hatta Int'l,CGK,-6.1256,106.6559
Singapore Changi Airport,SIN,1.3644,103.9915
Suvarnabhumi Airport,BKK,13.6900,100.7501
Incheon Int'l Airport,ICN,37.4602,126.4407
Denver Int'l Airport,DEN,39.8561,-104.6737
John F. Kennedy Int'l Airport,JFK,40.6413,-73.7781
Kuala Lumpur Int'l Airport,KUL,2.7456,101.7072
Madrid Barajas Airport,MAD,40.4983,-3.5676
San Francisco Int'l Airport,SFO,37.6213,-122.3790
Chengdu Shuangliu Int'l,CTU,30.5785,103.9483
Shenzhen Bao'an Int'l,SZX,22.6393,113.8113
Chhatrapati Shivaji Maharaj Int'l,BOM,19.0896,72.8656
Toronto Pearson Int'l Airport,YYZ,43.6777,-79.6248
Seattle-Tacoma Int'l Airport,SEA,47.4502,-122.3088
McCarran Int'l Airport,LAS,36.0840,-115.1537
Orlando Int'l Airport,MCO,28.4312,-81.3081
Mexico City Int'l Airport,MEX,19.4363,-99.0721
Sydney Airport,SYD,-33.9399,151.1753
Munich Airport,MUC,48.3537,11.7861
Leonardo da Vinci-Fiumicino Airport,FCO,41.8003,12.2388
Taiwan Taoyuan Int'l Airport,TPE,25.0805,121.2328
Sao Paulo-Guarulhos Int'l Airport,GRU,-23.4356,-46.4731
Vancouver Int'l Airport,YVR,49.1967,-123.1815
Hamad Int'l Airport,DOH,25.2731,51.6081
Ninoy Aquino Int'l Airport,MNL,14.5086,121.0194
Dublin Airport,DUB,53.4264,-6.2499
Zurich Airport,ZRH,47.4515,8.5619
Copenhagen Airport,CPH,55.6180,12.6508
Oslo Airport, Gardermoen,OSL,60.1976,11.1004
Stockholm Arlanda Airport,ARN,59.6519,17.9186
Helsinki-Vantaa Airport,HEL,60.3172,24.9633
Vienna Int'l Airport,VIE,48.1103,16.5697
Brussels Airport,BRU,50.9014,4.4844
Athens Int'l Airport,ATH,37.9364,23.9444
Lisbon Portela Airport,LIS,38.7742,-9.1342
Warsaw Chopin Airport,WAW,52.1657,20.9671
Prague Vaclav Havel Airport,PRG,50.1008,14.2631
Budapest Ferenc Liszt Int'l Airport,BUD,47.4399,19.2550
Jomo Kenyatta Int'l Airport,NBO,-1.3192,36.9275
Cape Town Int'l Airport,CPT,-33.9648,18.6017
O. R. Tambo Int'l Airport,JNB,-26.1392,28.2461
Cairo Int'l Airport,CAI,30.1219,31.4056
Murtala Muhammed Int'l Airport,LOS,6.5774,3.3211
King Abdulaziz Int'l Airport,JED,21.6796,39.1565
Ben Gurion Airport,TLV,32.0095,34.8769
Queen Alia Int'l Airport,AMM,31.7226,35.9932
Bogota El Dorado Int'l Airport,BOG,4.7016,-74.1469
Santiago Int'l Airport,SCL,-33.3930,-70.7858
Buenos Aires-Ezeiza Int'l Airport,EZE,-34.8222,-58.5358
Lima Jorge Chavez Int'l Airport,LIM,-12.0219,-77.1143
Auckland Airport,AKL,-37.0082,174.7917
Christchurch Int'l Airport,CHC,-43.4894,172.5322
Perth Airport,PER,-31.9403,115.9669
Brisbane Airport,BNE,-27.3842,153.1175
Melbourne Airport,MEL,-37.6733,144.8433
Adelaide Airport,ADL,-34.9450,138.5306
Calgary Int'l Airport,YYC,51.1215,-114.0133
Montreal-Pierre Elliott Trudeau Int'l Airport,YUL,45.4706,-73.7408
Edmonton Int'l Airport,YEG,53.3097,-113.5797
Halifax Stanfield Int'l Airport,YHZ,44.8808,-63.5086
Ottawa Macdonald-Cartier Int'l Airport,YOW,45.3225,-75.6692
Winnipeg James Armstrong Richardson Int'l Airport,YWG,49.9100,-97.2399
LaGuardia Airport,LGA,40.7769,-73.8740
Newark Liberty Int'l Airport,EWR,40.6895,-74.1745
Boston Logan Int'l Airport,BOS,42.3656,-71.0096
Philadelphia Int'l Airport,PHL,39.8722,-75.2424
Charlotte Douglas Int'l Airport,CLT,35.2144,-80.9431
Miami Int'l Airport,MIA,25.7959,-80.2870
Phoenix Sky Harbor Int'l Airport,PHX,33.4343,-112.0116
Detroit Metropolitan Airport,DTW,42.2125,-83.3533
Minneapolis-Saint Paul Int'l Airport,MSP,44.8820,-93.2218
Salt Lake City Int'l Airport,SLC,40.7884,-111.9778
Portland Int'l Airport,PDX,45.5898,-122.5951
San Diego Int'l Airport,SAN,32.7338,-117.1933
Tampa Int'l Airport,TPA,27.9755,-82.5332
Honolulu Daniel K. Inouye Int'l Airport,HNL,21.3187,-157.9224
Anchorage Ted Stevens Int'l Airport,ANC,61.1744,-149.9983
Narita Int'l Airport,NRT,35.7647,140.3863
Kansai Int'l Airport,KIX,34.4272,135.2442
Fukuoka Airport,FUK,33.5862,130.4507
New Chitose Airport,CTS,42.7753,141.6923
Naha Airport,OKA,26.1958,127.6458
Gimhae Int'l Airport,PUS,35.1794,128.9381
Jeju Int'l Airport,CJU,33.5114,126.4928
Gimpo Int'l Airport,GMP,37.5583,126.7906
Tan Son Nhat Int'l Airport,SGN,10.8189,106.6519
Noi Bai Int'l Airport,HAN,21.2212,105.8072
Da Nang Int'l Airport,DAD,16.0439,108.1994
Phuket Int'l Airport,HKT,8.1132,98.3169
Chiang Mai Int'l Airport,CNX,18.7669,98.9625
Kota Kinabalu Int'l Airport,BKI,5.9364,116.0503
Penang Int'l Airport,PEN,5.2972,100.2769
Brunei Int'l Airport,BWN,4.9442,114.9283
Yangon Int'l Airport,RGN,16.9073,96.1332
Phnom Penh Int'l Airport,PNH,11.5466,104.8441
Wattay Int'l Airport,VTE,17.9881,102.5633
Tribhuvan Int'l Airport,KTM,27.6967,85.3592
Paro Airport,PBH,27.4032,89.4246
Velana Int'l Airport,MLE,4.1918,73.5291
Bandaranaike Int'l Airport,CMB,7.1802,79.8847
Cochin Int'l Airport,COK,10.1520,76.4019
Kempegowda Int'l Airport,BLR,13.1986,77.7063
Chennai Int'l Airport,MAA,12.9941,80.1809
Netaji Subhas Chandra Bose Int'l Airport,CCU,22.6547,88.4467
Islamabad Int'l Airport,ISB,33.5492,72.8256
Jinnah Int'l Airport,KHI,24.9073,67.1608
Allama Iqbal Int'l Airport,LHE,31.5216,74.4036
Shahjalal Int'l Airport,DAC,23.8433,90.4005
Muscat Int'l Airport,MCT,23.5933,58.2844
Abu Dhabi Int'l Airport,AUH,24.4330,54.6511
Sharjah Int'l Airport,SHJ,25.3286,55.5172
Bahrain Int'l Airport,BAH,26.2708,50.6336
Kuwait Int'l Airport,KWI,29.2267,47.9689
King Khalid Int'l Airport,RUH,24.9576,46.6988
King Fahd Int'l Airport,DMM,26.4712,49.7979
Doha Int'l Airport,DIA,25.2611,51.5650
London Gatwick Airport,LGW,51.1537,-0.1821
Manchester Airport,MAN,53.3537,-2.2749
Berlin Brandenburg Airport,BER,52.3667,13.5033
Barcelona-El Prat Airport,BCN,41.2974,2.0833
Palma de Mallorca Airport,PMI,39.5517,2.7388
Malaga Airport,AGP,36.6749,-4.4991
Geneva Airport,GVA,46.2382,6.1089
Milan Malpensa Airport,MXP,45.6306,8.7281
Rome Ciampino Airport,CIA,41.7994,12.5949
Antalya Airport,AYT,36.8987,30.8005
Sabiha Gokcen Int'l Airport,SAW,40.8986,29.3092
Keflavik Int'l Airport,KEF,63.9850,-22.6056
Reykjavik Airport,RKV,64.1300,-21.9406
Baltimore/Washington Int'l Airport,BWI,39.1774,-76.6684
Washington Dulles Int'l Airport,IAD,38.9531,-77.4565
Ronald Reagan Washington National Airport,DCA,38.8512,-77.0402
Fort Lauderdale-Hollywood Int'l Airport,FLL,26.0726,-80.1528
George Bush Intercontinental Airport,IAH,29.9902,-95.3368
Chicago Midway Int'l Airport,MDW,41.7868,-87.7522
Nashville Int'l Airport,BNA,36.1263,-86.6774
Austin-Bergstrom Int'l Airport,AUS,30.1975,-97.6664
Dallas Love Field,DAL,32.8471,-96.8518
Houston Hobby Airport,HOU,29.6454,-95.2789
St. Louis Lambert Int'l Airport,STL,38.7487,-90.3700
Kansas City Int'l Airport,MCI,39.2976,-94.7139
Indianapolis Int'l Airport,IND,39.7173,-86.2944
Cleveland Hopkins Int'l Airport,CLE,41.4117,-81.8498
Pittsburgh Int'l Airport,PIT,40.4915,-80.2329
Cincinnati/Northern Kentucky Int'l Airport,CVG,39.0488,-84.6678
Raleigh-Durham Int'l Airport,RDU,35.8776,-78.7875
San Jose Int'l Airport,SJC,37.3639,-121.9289
Oakland Int'l Airport,OAK,37.7126,-122.2197
Sacramento Int'l Airport,SMF,38.6954,-121.5908
John Wayne Airport, Orange County,SNA,33.6763,-117.8675
Albuquerque Int'l Sunport,ABQ,35.0402,-106.6091
El Paso Int'l Airport,ELP,31.8071,-106.3776
Louis Armstrong New Orleans Int'l Airport,MSY,29.9934,-90.2592
Cancun Int'l Airport,CUN,21.0365,-86.8771
Guadalajara Int'l Airport,GDL,20.5218,-103.3111
Monterrey Int'l Airport,MTY,25.7785,-100.1169
Tijuana Int'l Airport,TIJ,32.5411,-116.9702
Rio de Janeiro-Galeao Int'l Airport,GIG,-22.8100,-43.2505
Brasilia Int'l Airport,BSB,-15.8711,-47.9186
Recife/Guararapes-Gilberto Freyre Int'l Airport,REC,-8.1265,-34.9230
Salvador-Deputado Luis Eduardo Magalhaes Int'l Airport,SSA,-12.9112,-38.3311
Addis Ababa Bole Int'l Airport,ADD,8.9779,38.7993
Algiers Houari Boumediene Airport,ALG,36.6910,3.2154
Casablanca Mohammed V Int'l Airport,CMN,33.3675,-7.5899
Marrakech-Menara Airport,RAK,31.6069,-8.0363
Tunis-Carthage Int'l Airport,TUN,36.8510,10.2272
Tripoli Int'l Airport,TIP,32.6635,13.1593
Wellington Int'l Airport,WLG,-41.3272,174.8052
Queenstown Airport,ZQN,-45.0212,168.7390
Nadi Int'l Airport,NAN,-17.7554,177.4436
Papeete Faa'a Int'l Airport,PPT,-17.5564,-149.6067
Nice Cote d'Azur Airport,NCE,43.6653,7.2150
Lyon-Saint Exupery Airport,LYS,45.7256,5.0811
Marseille Provence Airport,MRS,43.4367,5.2150
Toulouse-Blagnac Airport,TLS,43.6350,1.3639
Bordeaux-Merignac Airport,BOD,44.8283,-0.6914
Nantes Atlantique Airport,NTE,47.1532,-1.6107
Lille Airport,LIL,50.5633,3.0869
Strasbourg Airport,SXB,48.5422,7.6281
Hamburg Airport,HAM,53.6304,9.9882
Dusseldorf Airport,DUS,51.2895,6.7668
Cologne Bonn Airport,CGN,50.8659,7.1427
Stuttgart Airport,STR,48.6899,9.2219
Hannover Airport,HAJ,52.4611,9.6851
Nuremberg Airport,NUE,49.4987,11.0669
Leipzig/Halle Airport,LEJ,51.4239,12.2364
Dresden Airport,DRS,51.1328,13.7672
Bremen Airport,BRE,53.0475,8.7867
Dortmund Airport,DTM,51.5183,7.6122
Frankfurt-Hahn Airport,HHN,49.9487,7.2639
Edinburgh Airport,EDI,55.9500,-3.3725
Glasgow Airport,GLA,55.8719,-4.4325
Belfast Int'l Airport,BFS,54.6575,-6.2158
Birmingham Airport,BHX,52.4539,-1.7480
Bristol Airport,BRS,51.3827,-2.7191
London Stansted Airport,STN,51.8850,0.2350
London Luton Airport,LTN,51.8747,-0.3683
London City Airport,LCY,51.5053,0.0553
Liverpool John Lennon Airport,LPL,53.3336,-2.8497
Leeds Bradford Airport,LBA,53.8658,-1.6606
Newcastle Int'l Airport,NCL,55.0375,-1.6917
Aberdeen Airport,ABZ,57.2019,-2.1978
Inverness Airport,INV,57.5425,-4.0475
Cork Airport,ORK,51.8413,-8.4911
Shannon Airport,SNN,52.7020,-8.9248
Ibiza Airport,IBZ,38.8729,1.3731
Alicante-Elche Airport,ALC,38.2822,-0.5581
Valencia Airport,VLC,39.4893,-0.4816
Seville Airport,SVQ,37.4180,-5.8931
Bilbao Airport,BIO,43.3011,-2.9106
Tenerife South Airport,TFS,28.0445,-16.5725
Gran Canaria Airport,LPA,27.9319,-15.3866
Lanzarote Airport,ACE,28.9455,-13.6052
Fuerteventura Airport,FUE,28.4527,-13.8638
Porto Airport,OPO,41.2481,-8.6814
Faro Airport,FAO,37.0144,-7.9659
Madeira Airport,FNC,32.6979,-16.7745
Ponta Delgada Airport,PDL,37.7412,-25.6979
Malta Int'l Airport,MLA,35.8575,14.4775
Larnaca Int'l Airport,LCA,34.8751,33.6249
Paphos Int'l Airport,PFO,34.7180,32.4857
Heraklion Int'l Airport,HER,35.3397,25.1804
Thessaloniki Airport,SKG,40.5197,22.9709
Rhodes Int'l Airport,RHO,36.4049,28.0861
Corfu Int'l Airport,CFU,39.6019,19.9117
Mykonos Airport,JMK,37.4351,25.3481
Santorini (Thira) Int'l Airport,JTR,36.3992,25.4793
Split Airport,SPU,43.5389,16.2981
Dubrovnik Airport,DBV,42.5614,18.2682
Zagreb Airport,ZAG,45.7429,16.0688
Belgrade Nikola Tesla Airport,BEG,44.8184,20.3091
Sofia Airport,SOF,42.6950,23.4114
Bucharest Henri Coanda Int'l Airport,OTP,44.5711,26.0850
Kiev Boryspil Int'l Airport,KBP,50.3450,30.8947
Lviv Danylo Halytskyi Int'l Airport,LWO,49.8125,23.9561
Minsk National Airport,MSQ,53.8824,28.0307
Riga Int'l Airport,RIX,56.9236,23.9711
Vilnius Airport,VNO,54.6341,25.2858
Tallinn Airport,TLL,59.4133,24.8328
Pulkovo Airport,LED,59.8003,30.2625
Domodedovo Int'l Airport,DME,55.4088,37.9063
Sheremetyevo Int'l Airport,SVO,55.9726,37.4146
Vnukovo Int'l Airport,VKO,55.5915,37.2615
Kazan Int'l Airport,KZN,55.6062,49.2787
Sochi Int'l Airport,AER,43.4499,39.9571
Koltsovo Airport,SVX,56.7431,60.8027
Tolmachevo Airport,OVB,55.0128,82.6507
Krasnoyarsk Int'l Airport,KJA,56.1731,92.4920
Irkutsk Int'l Airport,IKT,52.2678,104.3561
Khabarovsk Novy Airport,KHV,48.5280,135.1880
Vladivostok Int'l Airport,VVO,43.3831,132.1492
Manas Int'l Airport,FRU,43.0613,74.4776
Almaty Int'l Airport,ALA,43.3521,77.0405
Nursultan Nazarbayev Int'l Airport,NQZ,51.0222,71.4669
Tashkent Int'l Airport,TAS,41.2575,69.2813
Heydar Aliyev Int'l Airport,GYD,40.4675,50.0467
Tbilisi Int'l Airport,TBS,41.6692,44.9547
Zvartnots Int'l Airport,EVN,40.1472,44.3959
Baghdad Int'l Airport,BGW,33.2625,44.2345
Tehran Imam Khomeini Int'l Airport,IKA,35.4161,51.1522
Erbil Int'l Airport,EBL,36.2375,43.9632
Beirut-Rafic Hariri Int'l Airport,BEY,33.8209,35.4884
Damascus Int'l Airport,DAM,33.4106,36.5146
Amman Civil Airport,ADJ,31.9744,35.9903
Aqaba King Hussein Int'l Airport,AQJ,29.6117,35.0181
Sharm El Sheikh Int'l Airport,SSH,27.9772,34.3947
Hurghada Int'l Airport,HRG,27.1785,33.8000
Luxor Int'l Airport,LXR,25.6709,32.7065
Bole Int'l Airport,ADD,8.9779,38.7993
Accra Kotoka Int'l Airport,ACC,5.6052,-0.1667
Dakar Blaise Diagne Int'l Airport,DSS,14.6725,-17.0753
Abidjan Port Bouet Airport,ABJ,5.2614,-3.9263
Nairobi Wilson Airport,WIL,-1.3217,36.8142
Kilimanjaro Int'l Airport,JRO,-3.4294,37.0744
Zanzibar Abeid Amani Karume Int'l Airport,ZNZ,-6.2220,39.2249
Dar es Salaam Julius Nyerere Int'l Airport,DAR,-6.8781,39.2025
Maputo Int'l Airport,MPM,-25.9208,32.5726
Harare Robert Gabriel Mugabe Int'l Airport,HRE,-17.9318,31.0929
Lusaka Kenneth Kaunda Int'l Airport,LUN,-15.3308,28.4526
Gaborone Sir Seretse Khama Int'l Airport,GBE,-24.5552,25.9182
Windhoek Hosea Kutako Int'l Airport,WDH,-22.4799,17.4710
Luanda Quatro de Fevereiro Airport,LAD,-8.8583,13.2312
Kinshasa N'djili Airport,FIH,-4.3858,15.4447
Lagos Murtala Muhammed Airport,LOS,6.5774,3.3211
Abuja Nnamdi Azikiwe Int'l Airport,ABV,9.0068,7.2632
Kano Mallam Aminu Kano Int'l Airport,KAN,12.0475,8.5246
Port Harcourt Int'l Airport,PHC,5.0155,6.9497
Ouagadougou Airport,OUA,12.3533,-1.5124
Bamako-Senou Int'l Airport,BKO,12.5336,-7.9500
Conakry Int'l Airport,CKY,9.5769,-13.6120
Freetown Lungi Int'l Airport,FNA,8.6164,-13.1956
Monrovia Roberts Int'l Airport,ROB,6.2338,-10.3622
Banjul Int'l Airport,BJL,13.3380,-16.6522
Praia Nelson Mandela Int'l Airport,RAI,14.9245,-23.4935
Sao Tome Int'l Airport,TMS,0.3781,6.7121
Malabo Int'l Airport,SSG,3.7553,8.7086
Douala Int'l Airport,DLA,4.0061,9.7196
Yaounde Nsimalen Int'l Airport,NSI,3.7225,11.5531
Libreville Leon M'ba Int'l Airport,LBV,0.4586,9.4122
Brazzaville Maya-Maya Airport,BZV,-4.2517,15.2528
Pointe-Noire Airport,PNR,-4.8142,11.8867
N'Djamena Int'l Airport,NDJ,12.1337,15.0342
Bangui M'Poko Int'l Airport,BGF,4.3982,18.5191
Djibouti-Ambouli Int'l Airport,JIB,11.5472,43.1592
Asmara Int'l Airport,ASM,15.2919,38.9108
Khartoum Int'l Airport,KRT,15.5895,32.5532
Juba Int'l Airport,JUB,4.8720,31.6011
Entebbe Int'l Airport,EBB,0.0424,32.4435
Kigali Int'l Airport,KGL,-1.9686,30.1394
Bujumbura Int'l Airport,BJM,-3.3238,29.3185
Lilongwe Kamuzu Int'l Airport,LLW,-13.7889,33.7808
Antananarivo Ivato Int'l Airport,TNR,-18.7969,47.4788
Mauritius Sir Seewoosagur Ramgoolam Int'l Airport,MRU,-20.4302,57.6836
Saint-Denis Roland Garros Airport,RUN,-20.8873,55.5130
Moroni Prince Said Ibrahim Int'l Airport,HAH,-11.5333,43.2719
Victoria Seychelles Int'l Airport,SEZ,-4.6743,55.5219`;
        try {
            const lines = csvText.trim().split('\n');
            lines.shift();
            flightState.airports = lines.map(line => {
                const values = line.split(',');
                const lng = parseFloat(values.pop());
                const lat = parseFloat(values.pop());
                const code = values.pop();
                const name = values.join(',');
                return { name, code, lat, lng };
            });
        } catch (error) {
            console.error("Failed to parse airport data:", error);
            planningInstructions.textContent = "Error: Could not load airport data.";
        }
    }

    let circle; // Make circle accessible for removal
    function initPlanningMap() {
        planningMap = L.map('map-planning').setView([20, 0], 2);
        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
            subdomains: 'abcd',
            maxZoom: 19
        }).addTo(planningMap);

        const airportIcon = L.divIcon({
            html: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" style="color: #3b82f6; width: 32px; height: 32px; filter: drop-shadow(0 2px 2px rgba(0,0,0,0.5));">
                <path fill-rule="evenodd" d="M12 2.25c-3.996 0-7.25 3.254-7.25 7.25 0 4.38 3.585 9.15 6.463 11.932a.75.75 0 001.074 0C15.665 18.65 19.25 13.88 19.25 9.5c0-3.996-3.254-7.25-7.25-7.25zM12 11a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" clip-rule="evenodd" />
            </svg>`,
            className: '',
            iconSize: [32, 32],
            iconAnchor: [16, 32]
        });

        flightState.airports.forEach(airport => {
            const marker = L.marker([airport.lat, airport.lng], { icon: airportIcon })
                .addTo(planningMap)
                .bindPopup(`<b>${airport.name} (${airport.code})</b>`)
                .bindTooltip(airport.name, { direction: 'top', offset: L.point(0, -32) })
                .on('click', () => onAirportClick(airport));
            airportMarkers.push(marker);
        });
    }
    
    function initInflightMap() {
        if (inflightMap) {
            inflightMap.remove();
            inflightMap = null;
        }
        inflightMap = L.map('map-inflight');
        inflightMap.invalidateSize();
        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
            subdomains: 'abcd',
            maxZoom: 19
        }).addTo(inflightMap);

        const bounds = L.latLngBounds([
            [flightState.departure.lat, flightState.departure.lng],
            [flightState.arrival.lat, flightState.arrival.lng]
        ]);
        inflightMap.fitBounds(bounds, { padding: [50, 50] });
        
        const inflightAirportIcon = L.divIcon({
            html: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" style="color: #38bdf8; filter: drop-shadow(0 1px 1px rgba(0,0,0,0.7));">
                <path fill-rule="evenodd" d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.1.42-.25.692-.455.272-.204.58-.479.869-.819.289-.34.546-.72.758-1.139.213-.419.35-.882.414-1.393.065-.512.074-1.043.028-1.598a8.94 8.94 0 00-.424-2.22c-.228-.556-.52-1.07-.88-1.532-.36-.463-.785-.875-1.255-1.22a.75.75 0 00-.968-.065A8.94 8.94 0 005 8.5c0 .555.01.11.028.166.064.511.2.974.414 1.393.212.419.47.799.758 1.139.289-.34.597.615.869-.819.272.205.506.355.692.455a5.741 5.741 0 00.281.14l.018.008.006.003zM10 11.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" clip-rule="evenodd" />
            </svg>`,
            className: '', iconSize: [20, 20], iconAnchor: [10, 20]
        });
        
        [flightState.departure, flightState.arrival].forEach(airport => {
            L.marker([airport.lat, airport.lng], { icon: inflightAirportIcon })
                .addTo(inflightMap)
                .bindTooltip(`${airport.code}`, { permanent: true, direction: 'top', offset: L.point(0, -20), className: 'inflight-tooltip' });
        });

        routeLine = L.polyline([[flightState.departure.lat, flightState.departure.lng], [flightState.arrival.lat, flightState.arrival.lng]], { color: '#3b82f6', weight: 3 }).addTo(inflightMap);
        
        const a320SvgUrl = 'https://hufung.github.io/images/A320.svg';
        const b777SvgUrl = 'https://hufung.github.io/images/B777.svg';
        const isLongHaul = flightState.isLongHaul;
        const airplaneSvgUrl = isLongHaul ? b777SvgUrl : a320SvgUrl;
        const planeIconHtml = `
            <div style="transform: rotate(0deg); width: 50px; height: 50px;" id="plane-icon-div">
                <img src="${airplaneSvgUrl}" style="transform: rotate(180deg);width: 50px; height: 50px; position: absolute; top: 17px;filter: drop-shadow(0 1px 1px rgba(0,0,0,0.7));" />
                <span style="font-size: 10px; position: absolute; top: 0px; left: 50%; transform: translateX(-50%);transform: rotate(180deg); color: #ffffff; font-family: 'Roboto Mono', monospace;">
                    ${isLongHaul ? 'B777' : 'A320'}
                </span>
            </div>`;
        
        const planeIcon = L.divIcon({
            html: planeIconHtml,
            className: '',
            iconSize: [50, 50],
            iconAnchor: [20, 20]
        });
        planeMarker = L.marker([flightState.departure.lat, flightState.departure.lng], { icon: planeIcon }).addTo(inflightMap);
    }
    
    function generateSeatMap() {
        seatMapContainer.innerHTML = '';
        const isLongHaul = flightState.isLongHaul;
        const rows = isLongHaul ? 40 : 30; // B777: 40 rows, A320: 30 rows
        const seatLetters = isLongHaul 
            ? ['A', 'B', 'C', '', 'D', 'E', 'F', '', 'G', 'H', 'J'] // B777: 3-3-3 with two aisles
            : ['A', 'B', 'C', '', 'D', 'E', 'F']; // A320: 3-3 with one aisle
        seatMapTitle.textContent = isLongHaul ? 'B777 Cabin' : 'A320 Cabin';
        seatMapContainer.className = 'grid gap-1.5 justify-items-center ' + (isLongHaul ? 'grid-cols-11' : 'grid-cols-7');
        
        for (let i = 1; i <= rows; i++) {
            seatLetters.forEach(letter => {
                if (letter === '') {
                    const aisle = document.createElement('div');
                    aisle.textContent = i;
                    aisle.classList.add('text-gray-500', 'text-xs', 'flex', 'items-center', 'justify-center', 'w-6', 'h-6');
                    seatMapContainer.appendChild(aisle);
                } else {
                    const seat = document.createElement('button');
                    const seatId = `${i}${letter}`;
                    seat.id = `seat-${seatId}`;
                    seat.dataset.seatId = seatId;
                    seat.textContent = seatId;
                    seat.classList.add('w-6', 'h-6', 'rounded-md', 'text-xs', 'font-mono', 'opacity-0', 'flex', 'items-center', 'justify-center');
                    seat.addEventListener('click', () => onSeatSelect(seatId));
                    seatMapContainer.appendChild(seat);
                }
            });
        }
    }
    
    // --- Event Handlers & Logic ---
    function onAirportClick(airport) {
        if (!flightState.departure) {
            flightState.departure = airport;
            planningInstructions.textContent = `Departure: ${airport.code}. Now select an arrival airport.`;
            flightInfoPlanning.textContent = `From: ${airport.name}`;
            if (circle) {
                planningMap.removeLayer(circle);
            }
            circle = L.circle([flightState.departure.lat, flightState.departure.lng], { radius: 850000, color: 'blue', fillColor: '#30f', fillOpacity: 0.1 }).addTo(planningMap);
        } else if (!flightState.arrival && airport.code !== flightState.departure.code) {
            flightState.arrival = airport;
            planningInstructions.textContent = `Flight planned: ${flightState.departure.code} → ${flightState.arrival.code}. Ready to proceed.`;
            flightState.flightDistance = calculateDistance(flightState.departure.lat, flightState.departure.lng, flightState.arrival.lat, flightState.arrival.lng);
            flightState.focusDuration = calculateFlightTime(flightState.flightDistance);
            flightState.isLongHaul = flightState.focusDuration > 18000000; // 5 hours in milliseconds
            flightInfoPlanning.textContent = `Route: ${flightState.departure.code} to ${flightState.arrival.code} | ${Math.round(flightState.flightDistance)} km | ${formatTime(flightState.focusDuration)} | ${flightState.isLongHaul ? 'B777' : 'A320'}`;
            nextToSeatingBtn.disabled = false;
        }
    }

    function onSeatSelect(seatId) {
        if (flightState.selectedSeat) {
            const prevSeat = document.getElementById(`seat-${flightState.selectedSeat}`);
            if (prevSeat) {
                prevSeat.classList.remove('selected-seat');
            }
        }
        flightState.selectedSeat = seatId;
        const seatEl = document.getElementById(`seat-${seatId}`);
        seatEl.classList.add('selected-seat');
        seatInfo.textContent = `Seat ${seatId} selected.`;
        updateStartButtonState();
    }

    function updateStartButtonState() {
        const selectedTask
