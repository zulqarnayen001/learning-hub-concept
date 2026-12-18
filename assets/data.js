/* Content for the Learning Hub concept prototype. Everything on screen comes from here, so wording changes never
   touch the page code. All people, agencies, dates and numbers are SAMPLE DATA unless a note says "seen in November". */
window.HUB = {
  me: { name: "Alex Morgan", initials: "AM", agency: "Sample Agency A", job: "Duty officer" },
  season: "April 15 (sample date)",
  roadsDemo: "https://zulqarnayen001.github.io/roads-practice-shift/",
  roadsJobAid: "https://zulqarnayen001.github.io/roads-practice-shift/job-aid.html",

  i18n: {
    en: { home: "Home", dashboard: "Dashboard", pathways: "Pathways", catalogue: "Catalogue", help: "Help" },
    fr: { home: "Accueil", dashboard: "Tableau de bord", pathways: "Parcours", catalogue: "Catalogue", help: "Aide" },
    es: { home: "Inicio", dashboard: "Área personal", pathways: "Rutas", catalogue: "Catálogo", help: "Ayuda" },
    iu: { home: "Home", dashboard: "Dashboard", pathways: "Pathways", catalogue: "Catalogue", help: "Help" }
  },

  areas: {
    roads: { name: "ROADS", color: "#17453d" }, ics: { name: "ICS Canada", color: "#93411d" },
    fb: { name: "Fire behaviour", color: "#85610d" }, sat: { name: "Remote sensing", color: "#1f4e79" },
    fs: { name: "FireSmart", color: "#2f6b2f" }, safe: { name: "Safety", color: "#4a4f6a" },
    intl: { name: "International", color: "#1b6a73" }
  },
  lives: {
    hub: { name: "On the Hub", chip: "ok" }, class: { name: "Classroom, with your agency", chip: "gold" },
    htc: { name: "Partner site: Alberta HTC Online", chip: "info" }, icsc: { name: "Partner site: ICS Canada", chip: "info" },
    fsc: { name: "Partner site: FireSmart Canada", chip: "info" }
  },

  courses: [
    { id: "roads-do", t: "ROADS for Agency Duty Officers", area: "roads", lives: "hub", aud: "Duty officers at member agencies", time: "About 4 hours", langs: "English. French and Spanish: planned", fmt: "Self-paced, with practice", access: "Enrol yourself with your Hub account", pre: "None", cert: "All 8 tasks done in the training environment, plus the scenario check at 80%", blurb: "Request, track and close out resources in ROADS, with practice in the training environment after every task.", prog: 62, page: true },
    { id: "roads-admin", t: "ROADS for Agency Administrators", area: "roads", lives: "hub", aud: "Agency administrators", time: "Under 1 hour", langs: "English", fmt: "Self-paced, with practice", access: "Enrol yourself with your Hub account", pre: "None", cert: "Three admin tasks practised", blurb: "Manage your agency's users, passwords, details and locations in ROADS." },
    { id: "roads-surge", t: "ROADS day one: surge duty officers", area: "roads", lives: "hub", aud: "Contract and surge duty officers", time: "About 45 minutes", langs: "English", fmt: "Short path and job aids", access: "Enrolled by the Coordination Centre", pre: "None", cert: "Sign-off checklist", blurb: "The few tasks you need on your first shift, with a one-page job aid for each.", proposed: true },
    { id: "sat", t: "An Introduction to Satellites in Wildfire Management", area: "sat", lives: "hub", aud: "Fire management staff", time: "About 4 hours", langs: "English, French, Spanish. Slides also in Plains Cree", fmt: "Self-paced, 11 lessons", access: "Open. Sign in to save progress and earn the certificate", pre: "None", cert: "All 11 lessons, plus the final check", blurb: "How satellite data supports fire detection, monitoring and response. Content by Natural Resources Canada.", prog: 64, page: true, partner: "Natural Resources Canada" },
    { id: "ics100", t: "ICS-100 self-study", area: "ics", lives: "icsc", aud: "Anyone new to ICS", time: "Set by ICS Canada", langs: "See ICS Canada", fmt: "Online self-study", access: "Register on ICS Canada's site. Your agency may have a group code", pre: "None", cert: "Issued by ICS Canada", blurb: "The starting point for the Incident Command System." },
    { id: "i100x", t: "I-100 final exam", area: "ics", lives: "hub", aud: "Learners who took I-100 in a classroom", time: "Exam only", langs: "English", fmt: "Exam", access: "Opens when your instructor confirms your course", pre: "I-100 course", cert: "Exam result recorded on the Hub", blurb: "The exam for classroom deliveries of I-100." },
    { id: "i200a", t: "I-200 Part A: self-study", area: "ics", lives: "icsc", aud: "ICS-100 graduates", time: "Set by ICS Canada", langs: "See ICS Canada", fmt: "Online self-study", access: "Register on ICS Canada's site", pre: "ICS-100", cert: "Issued by ICS Canada", blurb: "The online half of I-200. Finish it before your classroom day." },
    { id: "i200b", t: "I-200 Part B: classroom day", area: "ics", lives: "class", aud: "Learners who finished Part A", time: "One day", langs: "Set by your agency", fmt: "Instructor-led", access: "Booked through your agency's training contact", pre: "I-200 Part A", cert: "Attendance confirmed by your instructor", blurb: "Practice with an instructor. Your instructor sees who has finished Part A." },
    { id: "i200x", t: "I-200 final exam", area: "ics", lives: "hub", aud: "Learners who finished Parts A and B", time: "Exam only", langs: "English", fmt: "Exam", access: "Opens when your instructor confirms Part B", pre: "I-200 Parts A and B", cert: "Exam result recorded on the Hub", blurb: "The I-200 exam, on the Hub." },
    { id: "i300", t: "I-300: course and exam", area: "ics", lives: "class", aud: "I-200 graduates", time: "Set by your agency", langs: "Set by your agency", fmt: "Instructor-led, exam on the Hub", access: "Booked through your agency's training contact", pre: "I-200", cert: "Exam result recorded on the Hub", blurb: "Classroom course, then the exam on the Hub." },
    { id: "i400", t: "I-400: course and exam", area: "ics", lives: "class", aud: "I-300 graduates", time: "Set by your agency", langs: "Set by your agency", fmt: "Instructor-led, exam on the Hub", access: "Booked through your agency's training contact", pre: "I-300", cert: "Exam result recorded on the Hub", blurb: "Classroom course, then the exam on the Hub." },
    { id: "s131", t: "S-131 Module 3: Fire Behaviour Fundamentals", area: "fb", lives: "htc", aud: "Fire line staff", time: "See HTC Online", langs: "See HTC Online", fmt: "Online", access: "Register through the HTC Online help desk", pre: "None", cert: "Issued through HTC Online", blurb: "The fundamentals of how wildfire behaves." },
    { id: "s290", t: "S-290 Principles of Fire Behaviour", area: "fb", lives: "htc", aud: "Fire line and operations staff", time: "See HTC Online", langs: "See HTC Online", fmt: "Online", access: "Register through the HTC Online help desk", pre: "See the course sheet", cert: "Issued through HTC Online", blurb: "A CIFFC online course hosted on Alberta's training platform." },
    { id: "fwi", t: "Understanding the FWI System", area: "fb", lives: "htc", aud: "Fire behaviour and operations staff", time: "See HTC Online", langs: "See HTC Online", fmt: "Online", access: "Register through the HTC Online help desk", pre: "See the course sheet", cert: "Issued through HTC Online", blurb: "The Canadian Forest Fire Weather Index System." },
    { id: "fbp", t: "The Canadian Forest Fire Behaviour Prediction System", area: "fb", lives: "htc", aud: "Fire behaviour and operations staff", time: "See HTC Online", langs: "See HTC Online", fmt: "Online", access: "Register through the HTC Online help desk", pre: "See the course sheet", cert: "Issued through HTC Online", blurb: "Predicting fire behaviour with the FBP System." },
    { id: "s589", t: "S-589 Specialized Fire Behaviour Theory and Applications", area: "fb", lives: "hub", aud: "Selected participants in a scheduled delivery", time: "Set by the course delivery", langs: "English", fmt: "Supports an instructor-led delivery", access: "Restricted. Your instructor gives you a registration code", pre: "Set by the course delivery", cert: "Set by the course delivery", blurb: "Course space for a specific S-589 delivery.", restricted: true },
    { id: "danger", t: "Danger Tree Recognition", area: "safe", lives: "hub", aud: "Fire line staff", time: "To be confirmed", langs: "English first. French and Spanish under discussion", fmt: "Self-paced, with an exam", access: "Coming soon", pre: "None", cert: "Course and the 15-question exam", blurb: "A new online course built from the existing standard. In development with a contractor.", coming: true },
    { id: "fs1", t: "FireSmart Level 1: Ambassador", area: "fs", lives: "fsc", aud: "Community volunteers and staff", time: "About 3 hours", langs: "See FireSmart Canada", fmt: "Online, 4 modules", access: "Sign up on FireSmart Canada's training site", pre: "None", cert: "Issued by FireSmart Canada", blurb: "The first FireSmart level, for people who help their community prepare." },
    { id: "fs2", t: "FireSmart Level 2: NRP Specialist", area: "fs", lives: "fsc", aud: "Level 1 graduates", time: "See FireSmart Canada", langs: "See FireSmart Canada", fmt: "Online", access: "Needs an access code from FireSmart Canada", pre: "Level 1", cert: "Issued by FireSmart Canada", blurb: "The second FireSmart level." },
    { id: "fs3", t: "FireSmart Level 3: HIZ Specialist", area: "fs", lives: "class", aud: "Level 2 graduates", time: "See FireSmart Canada", langs: "See FireSmart Canada", fmt: "In person", access: "Booked through FireSmart Canada", pre: "Level 2", cert: "Issued by FireSmart Canada", blurb: "The in-person FireSmart level." },
    { id: "intl", t: "Working in Canada: orientation for international crews", area: "intl", lives: "hub", aud: "Crews arriving from partner countries", time: "About 30 minutes", langs: "English, French, Spanish", fmt: "Self-paced, works on a phone", access: "Link sent before deployment", pre: "None", cert: "Sign-off recorded before arrival", blurb: "How the system works here, the safety basics, and what to expect at your first briefing.", proposed: true }
  ],

  pathways: [
    { id: "roads-do", t: "ROADS: agency duty officer", area: "roads", who: "You place or fill resource requests for your agency.", time: "About 5 hours, then 15 minutes each spring",
      steps: [
        { t: "Get your Hub account", d: "Sign in with your work Microsoft account. Your account is linked to your agency, so your agency's training contact can see your progress.", lives: "hub", st: "done" },
        { t: "ROADS for Agency Duty Officers", d: "Eight tasks. For each one you watch a short demo, try it in a practice copy, then do it yourself in the training environment.", lives: "hub", st: "now", course: "roads-do", prog: 62 },
        { t: "Practice shift", d: "One sample fire from first request to demobilization, in the training environment. No real orders are placed.", lives: "hub", st: "locked", need: "Finish the eight tasks" },
        { t: "Scenario check and certificate", d: "Take one request from start to arrival confirmation. Pass at 80% to earn the certificate.", lives: "hub", st: "locked", need: "Finish the practice shift" },
        { t: "Pre-season refresher", d: "Fifteen minutes each spring on what changed in ROADS since last season. It keeps your certificate current.", lives: "hub", st: "locked", need: "Opens each March" }
      ] },
    { id: "ics", t: "Incident Command System", area: "ics", who: "You're working toward I-200, I-300 or I-400.", time: "Time depends on your level",
      steps: [
        { t: "I-100", d: "Take the self-study on ICS Canada's site, or a classroom course with your agency. Classroom learners write the exam on the Hub.", lives: "icsc", st: "done", note: "Certificate on file: uploaded Oct 3 (sample)" },
        { t: "I-200 Part A: self-study", d: "The online half of I-200, on ICS Canada's site. Upload your completion certificate here so your instructor can see it.", lives: "icsc", st: "done", note: "Certificate on file: uploaded Nov 12 (sample)" },
        { t: "I-200 Part B: classroom day", d: "Booked with your agency. Your instructor confirms attendance on the Hub the same day.", lives: "class", st: "now", note: "Booked: Jan 21, with Sample Agency A (sample)" },
        { t: "I-200 final exam", d: "Opens on the Hub as soon as your instructor confirms Part B.", lives: "hub", st: "locked", need: "Part B confirmed by your instructor", course: "i200x" },
        { t: "I-300: course and exam", d: "Classroom course with your agency, then the exam on the Hub.", lives: "class", st: "locked", need: "I-200 complete" },
        { t: "I-400: course and exam", d: "Classroom course with your agency, then the exam on the Hub.", lives: "class", st: "locked", need: "I-300 complete" }
      ] },
    { id: "fb", t: "Fire behaviour", area: "fb", who: "You're building fire behaviour knowledge, from fundamentals to specialist.", time: "Time depends on the course",
      steps: [
        { t: "S-131 Module 3: Fire Behaviour Fundamentals", d: "Hosted on Alberta's HTC Online. Register through their help desk.", lives: "htc", st: "open" },
        { t: "S-290 Principles of Fire Behaviour", d: "A CIFFC online course, hosted on HTC Online.", lives: "htc", st: "open" },
        { t: "Understanding the FWI System", d: "Hosted on HTC Online.", lives: "htc", st: "open" },
        { t: "The Canadian Forest Fire Behaviour Prediction System", d: "Hosted on HTC Online.", lives: "htc", st: "open" },
        { t: "S-589 Specialized Fire Behaviour", d: "A scheduled delivery. Your instructor gives you a registration code.", lives: "hub", st: "locked", need: "A registration code from your instructor" }
      ] },
    { id: "sat", t: "Satellites in wildfire management", area: "sat", who: "You use, or want to use, satellite data in fire management.", time: "About 4 hours",
      steps: [
        { t: "An Introduction to Satellites in Wildfire Management", d: "Eleven lessons in three modules. Content by Natural Resources Canada.", lives: "hub", st: "now", course: "sat", prog: 64 },
        { t: "Final check and certificate", d: "Ten questions drawn from a bank. One certificate for the whole course.", lives: "hub", st: "locked", need: "Finish all 11 lessons" }
      ] },
    { id: "fs", t: "FireSmart", area: "fs", who: "You help a community or a property owner prepare for wildfire.", time: "Time depends on the level",
      steps: [
        { t: "Level 1: Ambassador", d: "Online, on FireSmart Canada's training site.", lives: "fsc", st: "open" },
        { t: "Level 2: NRP Specialist", d: "Online. Needs an access code from FireSmart Canada.", lives: "fsc", st: "locked", need: "Level 1 and an access code" },
        { t: "Level 3: HIZ Specialist", d: "In person.", lives: "class", st: "locked", need: "Level 2" }
      ] },
    { id: "surge", t: "Surge duty officer: ready on day one", area: "roads", who: "You're joining the Coordination Centre for a busy stretch.", time: "About 45 minutes", proposed: true,
      steps: [
        { t: "The three tasks for your first shift", d: "Place a request, confirm an arrival, and find a request's status. Two-minute demo and practice for each.", lives: "hub", st: "open" },
        { t: "Job aids for your phone", d: "One page per task. They also work when you're offline.", lives: "hub", st: "open" },
        { t: "Sign-off with your shift lead", d: "A short checklist, and the name of the person to ask.", lives: "class", st: "locked", need: "Finish the three tasks" }
      ] },
    { id: "intl", t: "International crews: before you arrive", area: "intl", who: "You're deploying to Canada from a partner country.", time: "About 30 minutes", proposed: true,
      steps: [
        { t: "How wildfire response works in Canada", d: "Who does what, and how crews are requested and assigned.", lives: "hub", st: "open" },
        { t: "Safety basics and your first briefing", d: "What you'll hear on day one, and how to raise a concern.", lives: "hub", st: "open" },
        { t: "Sign-off", d: "Recorded before you travel, so the receiving agency can see it.", lives: "hub", st: "locked", need: "Finish both lessons" }
      ] }
  ],

  roads: {
    sections: [
      { t: "Start here", items: [
        { t: "How ROADS works", k: "Page, 5 min", st: "d" }, { t: "Logging in and the site tour", k: "Click-around tour", st: "d" },
        { t: "ROADS Training Guide and glossary", k: "PDF and glossary", st: "d" } ] },
      { t: "Receiving agency: you need resources", tasks: [
        { n: 1, t: "Request personnel", st: ["d", "d", "d"], lesson: true }, { n: 2, t: "Request aircraft or equipment", st: ["d", "d", "d"] },
        { n: 3, t: "Review, update or cancel a request", st: ["d", "d", "d"] }, { n: 4, t: "Confirm arrival", st: ["d", "d", "d"] },
        { n: 5, t: "Extend, reassign or demobilize", st: ["d", "n", ""] } ] },
      { t: "Lending agency: you're sending resources", tasks: [
        { n: 6, t: "Respond to an availability request", st: ["", "", ""] }, { n: 7, t: "Build a mobilization plan", st: ["", "", ""] },
        { n: 8, t: "Confirm arrival as the lending agency", st: ["", "", ""] } ] }
    ],
    quick: [
      { q: "You saved a personnel request an hour ago, but no lending agency has seen it. What's the most likely reason?",
        o: [["It's still a draft. Saved isn't the same as submitted.", true, "Right. A saved request stays with you until you submit it."],
            ["Lending agencies only see requests the next morning.", false, "Not quite. Check the request's status first: a saved request stays with you until you submit it."],
            ["Personnel requests need a phone call before they appear.", false, "Not quite. Check the request's status first: a saved request stays with you until you submit it."]] },
      { q: "After you submit, the date the crew is needed moves up by a day. What do you do?",
        o: [["Submit a second request with the new date.", false, "That would leave two open requests for the same crew. Send a change request on the one you already submitted."],
            ["Send a change request, so everyone sees the new date.", true, "Right. You can't edit a submitted request, so a change request keeps the one request current for the lending agencies."],
            ["Leave it, and tell the crew when they arrive.", false, "The lending agency plans travel from the request. Send a change request so they see the new date."]] }
    ],
    scenario: [
      { s: "Sample Fire 042 has grown overnight. Your agency needs a 20-person crew by Thursday.", q: "What do you start in ROADS?",
        o: [["A personnel request", true], ["An equipment request", false], ["An availability response", false]] },
      { s: "You saved the request before lunch. At 3 p.m. no lending agency has responded, and the status still reads Draft.", q: "What's the first thing to do?",
        o: [["Phone each lending agency about it.", false], ["Open the draft and submit it.", true], ["Create the request again from scratch.", false]] },
      { s: "The request is submitted. Then the incident team tells you they need the crew a day earlier, on Wednesday.", q: "How do you handle the new date?",
        o: [["Send a change request with the new date.", true], ["Submit a second request for Wednesday.", false], ["Wait, and tell the crew when they arrive.", false]] },
      { s: "A lending agency has filled the order. This morning the crew checked in at the staging area.", q: "What do you do in ROADS now?",
        o: [["Nothing. The lending agency closes it out.", false], ["Confirm the crew's arrival on the order.", true], ["Submit a new request to show they arrived.", false]] },
      { s: "Two weeks later the fire is contained, and the crew's assignment ends tomorrow.", q: "Which step comes next?",
        o: [["Extend the personnel", false], ["Cancel the original request", false], ["Start demobilization for the crew", true]] }
    ]
  },

  sat: { modules: [
    { t: "Module 1: Satellites and remote sensing", l: [["1.1 Introduction", "d"], ["1.2 Remote sensing", "d"], ["1.3 Understanding satellite data", "d"], ["1.4 Delays in getting data", "d"], ["1.5 Satellites used in Canada", "d"]] },
    { t: "Module 2: Satellite data in fire management", l: [["2.1 Satellite data for fire management", "d"], ["2.2 Hotspots", "d"], ["2.3 Emissions and burned areas", "n"], ["2.4 Incident activities and limitations", ""]] },
    { t: "Module 3: Using it on the job", l: [["3.1 Preparedness and situational awareness", ""], ["3.2 Response, dispatch and communication", ""]] } ] },

  people: [
    ["Alex Morgan", "Duty officer", "62%", "I-200 Part B booked", "n"], ["Priya Nair", "Duty officer", "Certified", "I-200", "d"],
    ["Marc Tremblay", "Duty officer", "Certified", "I-300", "d"], ["Dana Whitefeather", "Agency administrator", "Certified (admin)", "I-100", "d"],
    ["Luis Ortega", "Duty officer", "Not started", "I-100", "x"], ["Sam Okafor", "Duty officer", "38%", "I-200", "n"],
    ["Jordan Lee", "Surge duty officer", "Day-one path done", "I-100", "d"], ["Élise Roy", "Duty officer", "Refresher due", "I-300", "w"]
  ],
  agencies: [["Agency A", 86], ["Agency B", 74], ["Agency C", 92], ["Agency D", 58], ["Agency E", 67], ["Agency F", 81]],

  standard: [
    { t: "Template and look", i: ["Uses the Hub course template: start here, tasks, check, certificate", "Brand package applied. No text inside images", "Course card filled in: audience, time, languages, access, certificate rule"] },
    { t: "Package and settings", i: ["SCORM 1.2, tested on the Hub's test site", "One completion and one score reported per package", "Opens full screen on a phone. Tested on a phone and a desktop"] },
    { t: "Completion and certificate", i: ["The certificate depends on the content and the check, not on the survey", "Pass mark agreed with the course owner and written on the course card", "Feedback survey included, alongside the certificate"] },
    { t: "Accessibility", i: ["Alt text on every image that carries meaning", "Captions on every video, and a transcript for audio", "Keyboard access and contrast checked against WCAG 2.1 AA"] },
    { t: "Languages", i: ["English text frozen before translation starts", "Translated by a translator, then checked by a native reviewer", "Titles, course card, captions and certificate checked in each language"] },
    { t: "Review gates", i: ["Storyboard signed off by subject experts before the build", "Prototype tested by more than one agency", "Training Working Group review before release"] }
  ],
  health: [
    ["ROADS for Agency Duty Officers", "18 videos without captions. 44 of 61 screenshots without alt text", "No quiz or practice task. Certificate opens after the survey", "English only"],
    ["ROADS for Agency Administrators", "3 videos without captions. 2 of 3 images without alt text", "No check. Certificate opens after the last page", "English only"],
    ["Satellites in Wildfire Management", "About 97 of 259 images without alt text (some may be decorative). 4 of 11 videos without captions", "Quiz pass mark shows 0%. 11 separate completions", "English, French, Spanish"],
    ["S-589 Specialized Fire Behaviour", "Not seen (restricted)", "Not seen (restricted)", "Course card has no description fields"]
  ],

  langRows: [
    ["Hub pages and menus", "ok:Live", "ok:Live", "ok:Live", "warn:Moodle's language pack is incomplete"],
    ["Satellites in Wildfire Management", "ok:Live", "ok:Live", "ok:Live", "info:Slides in Plains Cree"],
    ["ROADS for Agency Duty Officers", "ok:Live", "warn:Title only, needs native review", "lock:Not started", "lock:Not planned"],
    ["ROADS for Agency Administrators", "ok:Live", "warn:Title only, needs native review", "lock:Not started", "lock:Not planned"],
    ["Danger Tree Recognition", "info:In development", "lock:Under discussion", "lock:Under discussion", "lock:Not planned"],
    ["Orientation for international crews", "info:Proposed", "info:Proposed", "info:Proposed", "lock:Not planned"]
  ],

  inventory: [
    ["ROADS for Agency Duty Officers", "Hub", "CIFFC", "Improve in place", "Add practice, a check, captions and alt text"],
    ["ROADS for Agency Administrators", "Hub", "CIFFC", "Improve in place", "Add a short practice task and a season checklist"],
    ["Satellites in Wildfire Management", "Hub", "NRCan", "Keep. Suggest changes to NRCan", "Roll 11 completions into one certificate"],
    ["I-100 to I-400 final exams", "Hub", "ICS Canada", "Keep. Add to the ICS pathway", "Exam opens when the instructor confirms the course"],
    ["ICS-100 and I-200 Part A self-study", "ICS Canada's site", "ICS Canada", "Link from the pathway", "Ask how a purchase could become a Hub record"],
    ["S-290, FWI, FBP, S-131 Module 3", "Alberta HTC Online", "CIFFC with Alberta", "Link now. Ask about moving", "There may be good reasons they sit in Alberta"],
    ["S-589 Specialized Fire Behaviour", "Hub (restricted)", "CIFFC", "Keep. Fill in the course card", "Add a line on how to get access"],
    ["Danger Tree Recognition", "In development", "CIFFC, with a contractor", "First course built to the standard", "Test the package on the Hub before release"],
    ["FireSmart Levels 1 to 3", "FireSmart Canada's site", "FireSmart Canada", "Link from the pathway", "FireSmart is a CIFFC program with its own site"],
    ["Courses on the old platform", "Being moved", "CIFFC", "To be listed with the team", "Move, rebuild or retire, one course at a time"]
  ],

  build: [
    ["One front door: home page with role tiles", "Site home with a text block and links to pathway pages", "core", "Small", "Layout uses the theme's own styles. No custom code."],
    ["The Hub's look (colours, cards, spacing)", "Boost theme with a custom preset", "theme", "Small", "One stylesheet kept by the developers. Survives upgrades."],
    ["Pathway pages with steps and locks", "A pathway is a course. Each step is an activity with 'Restrict access' on the step before it", "plugin", "Medium", "Restrict access is built in. Locking a step on another course's completion needs the Subcourse or 'Restriction by course completion' add-on."],
    ["Pathway progress on the dashboard", "Course overview block, plus the Completion Progress block", "plugin", "Small", "Completion Progress is a widely used add-on. The core dashboard already shows course progress."],
    ["Programs with due dates and recertification", "Open-source Programs and Certifications add-ons, or Moodle Workplace", "tech", "To evaluate", "Core Moodle has no programs feature. Worth a look only if the simple pathway course isn't enough."],
    ["Steps that live on a partner's site", "A link step, plus 'upload your certificate' as an assignment the training contact approves", "core", "Small", "No integration needed. A direct feed from a partner would be a later project with them."],
    ["Classroom steps", "An 'attendance' assignment the instructor marks, or a grade import from a spreadsheet", "core", "Small", "The exam opens when the instructor marks the classroom step."],
    ["One catalogue for every course", "Course categories plus custom course fields (audience, languages, where it lives, access)", "core", "Small", "Partner-hosted courses are listed as short 'signpost' courses that link out."],
    ["Catalogue filters", "Depends on the theme. Core search covers titles and descriptions", "tech", "To evaluate", "Filtering by custom field needs a small add-on or theme work."],
    ["Watch, Try, Do course layout", "Topics format with a subsection per task (built in from Moodle 5.0), holding Page, video, URL, assignment and quiz activities", "core", "Medium", "On Moodle 4.x, each task can be its own section instead."],
    ["Captions and transcripts", "Caption files added to each video in Moodle's media player", "content", "Medium", "Content work, not platform work. 21 ROADS recordings."],
    ["Quick checks and the scenario check", "Quiz with a question bank, or H5P Branching Scenario", "core", "Medium", "Both are built in. Random questions, pass mark and attempts are quiz settings."],
    ["Certificate that depends on the check", "Custom certificate add-on, restricted to 'scenario check passed'", "plugin", "Small", "The Hub already issues certificates. This changes the rule, not the tool."],
    ["Certificate that expires or needs a refresher", "Badge with an expiry date, or re-enrolment in a yearly refresher", "core", "To evaluate", "Core certificates don't expire by themselves. Badges can."],
    ["Agency view: my people's progress", "A cohort per agency, and a custom report limited to that cohort", "core", "Medium", "Report builder is built in. How people are placed in their agency's cohort depends on the sign-in set-up."],
    ["Instructor view and most-missed questions", "Groups per delivery, the activity completion report and quiz statistics", "core", "Small", "All built in."],
    ["Operations measures", "Custom reports, scheduled by email each week before the season", "core", "Medium", "Charts would be drawn outside Moodle from the report's export."],
    ["French and Spanish course text", "Separate course copies per language, or the multi-language filter for short text", "core", "Medium", "The Hub already runs French and Spanish. The work is the review process."],
    ["Inuktitut on key pages", "Custom language strings for the home page and menus", "core", "To evaluate", "Needs community reviewers. Moodle's own pack is incomplete."],
    ["Guided tour on first visit", "User tours, one short tour per page, starting on a learner's first visit", "core", "Small", "Built in. Each page has a 'Reset user tour on this page' link to replay it."],
    ["Practice in the ROADS training environment", "A link from each task to the training environment CIFFC already has", "tech", "To ask", "Depends on who can use the training environment today."]
  ],
  notDoing: [
    "No custom Moodle code. Everything here is settings, content, a theme preset or a well-known add-on.",
    "No automatic course recommendations. The role tiles and pathways do that job with no upkeep.",
    "No live dashboards inside Moodle. Scheduled reports are simpler, and they're easier to trust.",
    "No single sign-on to partner sites on day one. Links and uploaded certificates work now. Integration can follow with each partner.",
    "No change to any standard or exam. Those belong to the committees and to ICS Canada."
  ],

  feas: [
    ["Home page", "theme", "The site home page with a Text area: photo, heading, two buttons and six links to pathway courses. The dark fade over the photo and the tile layout are a few lines of theme CSS."],
    ["Top menu, language menu, sign-in", "yes", "Custom menu items in the primary navigation. The language menu comes from the installed language packs."],
    ["Pathways list", "yes", "Each pathway is a course in a Pathways category, with a course image and custom fields."],
    ["Pathway page", "addon", "Steps are activities locked with Restrict access, which writes the 'Not available unless' lines. Locking a step on a whole other course needs the Subcourse or 'Restriction by course completion' add-on. The numbered line down the left is theme CSS."],
    ["Catalogue", "addon", "Categories, course images, custom fields and search are built in. The Area and 'Where it lives' filters need a small add-on or theme work."],
    ["Course page (ROADS, satellites)", "yes", "Course index, sections, collapsible subsections (Moodle 5.0 and later), activity icons, Done and To do labels, and restriction notes are all Moodle's own. The bar in the course header needs the Completion Progress block or theme work."],
    ["Lesson page", "yes", "One Page activity in two columns, using the editor's Bootstrap classes. Moodle's media player shows captions, and the transcript is a collapsible section."],
    ["Quick check and scenario check", "yes", "A Quiz with a grade to pass, or H5P (including Branching Scenario). Completion can require a passing grade."],
    ["Certificate", "addon", "Custom certificate, or Moodle's own Course certificate add-on. Both have a code-check page. Staying current is a badge with an expiry date."],
    ["Dashboard", "plain", "Course overview and Timeline blocks, plus badges. Same information, in Moodle's own card style."],
    ["My agency report", "plain", "Report builder: a summary table and a list, with filters, downloads and email schedules, shared with each agency's training contacts."],
    ["Instructor view", "plain", "Groups, completion that a teacher can mark, and Restrict access on the exam. The most-missed questions come from the quiz statistics report, as a table, not bars."],
    ["Operations measures", "out", "The numbers come from Report builder. The charts would be drawn in Excel or Power BI from the weekly export."],
    ["Course standard, Languages, Inventory", "out", "Team documents, not learner pages: a Page in a staff-only course, or a shared file the team already uses."],
    ["Help and support", "yes", "A Page for the questions, and the built-in Contact site support form. A category list on the form needs a Feedback activity."],
    ["Guided tour", "yes", "User tours are built in and start on a learner's first visit. In Moodle a tour belongs to one page, so this would be one short tour per page, with a link to replay it."],
    ["View as menu, design notes, grey banner", "proto", "Devices for this demo only. In Moodle, an admin uses 'Log in as' or 'Switch role to' to see another person's view."]
  ],

  /* Guided tour. Each stop: what you're looking at (see), what it builds on in today's Hub (adds),
     how I see it working (how), and the Moodle feature (m). Order follows the interview guide, section C3. */
  walk: [
    { r: "#/home", sel: ".roles", t: "Home: one place to start",
      see: "This is the home page. It asks one question: what's your job? Each tile opens the pathway for that job.",
      adds: "Training connected to CIFFC sits on four sites today. Nothing has to move. This page links to every course, wherever it lives.",
      how: "I wrote the tiles in people's own words. A duty officer is looking for “I'm a duty officer”. They aren't looking for a course code.",
      m: "The site home page, with a text area and a little theme CSS." },
    { r: "#/pathway/ics", sel: "#path-steps", t: "A pathway: ICS from I-100 to I-400",
      see: "This is the ICS route, step by step. Each step says where it lives. The self-study is on ICS Canada's site, the classroom day is with the agency, and the exam is here on the Hub.",
      adds: "It builds on the four ICS exams the Hub already holds. The grey “Not available unless” lines are Moodle's own wording for a locked step.",
      how: "A learner should always see the next step, where it is and what unlocks it. Here, the exam opens once the instructor confirms the classroom day. I pieced the route together from public pages, so I'd confirm every step with ICS Canada first.",
      m: "Each step is an activity with Restrict access. Locking a step on a whole other course needs a small add-on." },
    { r: "#/catalogue", sel: "#cat .ccard", t: "One catalogue",
      see: "This is one catalogue for every course. Each card answers the same four questions. Who is it for? How long does it take? Which languages? How do you get in?",
      adds: "The Hub's catalogue already does most of this well. Most cards give the audience, the length and the languages. I made it the same on every card, and I added the courses on partner sites, with a link out.",
      how: "Someone can search in one place and find the course, even when it lives on another site.",
      m: "Course categories, course images and custom course fields. The two filters need a small add-on or theme work." },
    { r: "#/course/roads-do", sel: "#task1", t: "ROADS for Agency Duty Officers",
      see: "This is the Duty Officer course on Moodle's own course page. The content is grouped into eight tasks, in the order the work happens. Each task has three steps: watch a short demo, try it in a practice copy, then do it alone in the training environment.",
      adds: "The current course is thorough: 38 pages, 18 screen recordings and a detailed PDF guide. I kept all of that content. I added practice after each task and a one-page job aid for the season.",
      how: "Watching gives people a picture of the task. Trying it with help builds confidence, and doing it alone shows they can really do it. The job aids are for July, when people won't open a course but will open one page on their phone.",
      x: "After the tour, open “Practice shift” on this page to see what the Try step could feel like.",
      m: "Course index, sections and a collapsible subsection for each task (Moodle 5.0 and later)." },
    { r: "#/lesson/roads-1", sel: ".lesson3 > .card", t: "Task 1: one lesson, built for ROADS releases",
      see: "This is one task on one page. The video has captions and a transcript, and the screen steps are written out as text. Two quick questions follow, about real situations, like a request that's saved but never submitted.",
      adds: "It builds on the course's screen recordings and its click-to-learn request screens, which already work well.",
      how: "When a ROADS release changes a screen, you edit a line of text. You don't have to record a whole new video. For a small team, that makes a big difference.",
      m: "One Page activity in columns, with Moodle's media player and a caption file." },
    { r: "#/check/roads-do", sel: "#scn-card", t: "The scenario check and the certificate",
      see: "This short scenario follows one sample request, from the first order through to demobilization. There are five decisions, and the pass mark is 80%. Each answer explains why it's right or wrong.",
      adds: "Today, the certificate opens after the feedback survey. Here, it opens after this check. The survey stays. It just doesn't unlock the certificate anymore.",
      how: "I see a certificate as a promise to an agency. So it says what the person can do, and which ROADS release it matches.",
      x: "After the tour, try the five decisions yourself.",
      m: "A Quiz with a grade to pass. The certificate needs a well-known add-on." },
    { r: "#/dashboard", sel: "#dash-timeline", t: "The learner's dashboard",
      see: "This is what Alex, a sample duty officer, sees when they come back. They can continue where they left off, see what's due before the season and find their certificates.",
      adds: "These are Moodle's own blocks, called Course overview and Timeline. They come with Moodle, so this is mostly setup.",
      how: "Most people come back once or twice a year. So the first screen should answer two questions. What do I still need to do? And by when?",
      m: "Course overview and Timeline blocks, plus badges." },
    { r: "#/agency", sel: "#agency-report .rb-b > .tw", role: "contact", t: "My agency: what a training contact sees",
      see: "A training contact at Sample Agency A sees their own people, and nobody else's. The summary counts who's ready, who's part-way and who hasn't started. The list beside it names them.",
      adds: "Moodle already has the parts for this. Report builder makes the reports, and filters, downloads and a weekly email are built in.",
      how: "Agencies own their people's readiness. That's their call. The Hub should give them a clear list, and then let them make the decision.",
      m: "A cohort for each agency and two Report builder reports." },
    { r: "#/operations", sel: "#ops-stats", role: "team", t: "Operations: training readiness",
      see: "This page keeps to a few measures: readiness by agency, how many duty officers are trained, and the support questions coming in. The numbers are made up.",
      adds: "Moodle's reports are tables. So the charts would come from the exported data, in Excel or Power BI. The note at the top of the page says so.",
      how: "Before the season, I think Operations really needs to know one thing. Are people ready? Everything else is detail they can ask for.",
      m: "Report builder, sent by email each week. The charts sit outside Moodle." },
    { r: "#/standard", sel: "#std-list", role: "team", t: "One course standard",
      see: "This is one checklist for every course, whether the team builds it or a contractor does. It has review points along the way. The table below it shows what I saw as a learner in November.",
      adds: "The Danger Tree request for proposals already asks for the right things: SCORM 1.2, captions, phone-friendly courses and the source files. This turns them into a standing list.",
      how: "Contractors build most of the courses, so the standard is where quality gets decided. If it's written down before the contract, nobody has to argue about it after delivery. I wrote templates like this at Johnson & Johnson, for a team of fifteen.",
      m: "A team document: a course template plus a one-page checklist." },
    { r: "#/languages", sel: ".flow", role: "team", t: "Languages",
      see: "This page is a workflow and a priority list for course text. It runs from freezing the English, through translation and native review, to a check inside the course.",
      adds: "The Hub's menus already come in four languages. The course text is the bigger job, and this builds on what's there.",
      how: "French matters for a national organization, and Spanish matters for the Latin America work. I'd run the process and the checks. Native speakers own the words, so I wouldn't write the French myself.",
      m: "A team document. Each language is its own copy of the course, the way the satellites course already works." },
    { r: "#/build", sel: "#feas-intro", role: "team", t: "How it's built in Moodle",
      see: "This page checks every screen against Moodle 5. Most of it is built in. Below that, every idea is mapped to a Moodle feature, and a few are marked “ask the developers”.",
      adds: "It builds on Moodle, the platform the Hub team chose, with no custom code. Two pieces need a well-known add-on: the certificate, and a step that stays locked until another course is finished. The charts and team pages sit outside Moodle, and they're labelled that way.",
      how: "I didn't want to show anything the Hub can't do. So the test for every idea was simple: can we do this with what Moodle already has? I can't see how the Hub is set up from the outside, so I'd go through this page with the developers.",
      m: "This page is for the training team, not for learners." },
    { r: "#/home", sel: ".dock", t: "Thank you for taking the tour",
      b: ["You can explore on your own now. “View as”, at the top, shows the Hub as a learner, an agency contact, an instructor or the training team. “Design notes” shows what I noticed on each screen.",
        "Moodle has a tour like this built in, called User tours. On the real Hub, it would be one short tour per page.",
        "I built this from the outside, from public pages, a guest preview and a learner account. Some of it will be wrong, and I'd like to hear where."] }
  ]
};
