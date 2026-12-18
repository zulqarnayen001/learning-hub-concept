/* Learning Hub concept prototype: page code. Plain JavaScript, no libraries, works when the file is double-clicked.
   Content lives in data.js. Keys: N = design notes, T = guided tour, arrows = tour steps, Esc = end the tour.
   First visit: a welcome box offers the tour (add ?tour=0 to the address to skip it, ?tour=1 to force it). */
(function () {
  "use strict";
  var H = window.HUB, $ = function (s, r) { return (r || document).querySelector(s); };
  var S = { role: "learner", lang: "en", notes: false, quick: {}, scn: { i: 0, score: 0, done: false, picked: null }, passed: false, att: {} };
  try { var saved = JSON.parse(sessionStorage.getItem("hubproto") || "null"); if (saved) for (var k in saved) S[k] = saved[k]; } catch (e) {}
  if (/[?&]notes=1/.test(location.search)) S.notes = true;
  function save() { try { sessionStorage.setItem("hubproto", JSON.stringify(S)); } catch (e) {} }

  /* ---------- small helpers ---------- */
  function course(id) { return H.courses.filter(function (c) { return c.id === id; })[0]; }
  function pathway(id) { return H.pathways.filter(function (p) { return p.id === id; })[0]; }
  function chip(cls, text) { return '<span class="chip ' + cls + '">' + text + "</span>"; }
  function livesChip(key) { var l = H.lives[key]; return chip(l.chip, l.name); }
  function bar(pct, cls) { return '<div class="bar-p ' + (cls || "") + '" role="img" aria-label="' + pct + ' percent complete"><i style="width:' + pct + '%"></i></div>'; }
  function tag(kind) { var n = { core: "Built in", plugin: "Add-on", theme: "Theme", tech: "Ask the developers", content: "Content work" }[kind]; return '<span class="tag ' + kind + '">' + n + "</span>"; }
  function note(o) {
    var rows = "";
    if (o.seen) rows += "<dt>What I noticed</dt><dd>" + o.seen + "</dd>";
    if (o.idea) rows += "<dt>The idea</dt><dd>" + o.idea + "</dd>";
    if (o.build) rows += "<dt>In Moodle</dt><dd>" + o.build.map(function (b) { return tag(b[0]) + b[1]; }).join("<br>") + "</dd>";
    if (o.ask) rows += "<dt>I'd ask</dt><dd>" + o.ask + "</dd>";
    return '<aside class="note" aria-label="Design note"><h4>Design note</h4><dl>' + rows + "</dl></aside>";
  }
  var PIMG = { "roads-do": "roads-surge", ics: "ics-map", fb: "s589", sat: "sat", fs: "fs2", surge: "roads-admin", intl: "intl" };
  function pic(name) { return '<img src="assets/img/' + name + '.jpg" alt="" loading="lazy" decoding="async">'; }
  var ICON = { video: ["content", "▶", "Video"], page: ["content", "▤", "Page"], url: ["content", "↗", "Link"], assign: ["assess", "✎", "Assignment"], quiz: ["assess", "✓", "Quiz"], file: ["content", "⎙", "File"], scorm: ["inter", "◈", "SCORM package"], h5p: ["inter", "◈", "Interactive content (H5P)"], feedback: ["collab", "☰", "Feedback"], cert: ["admin", "★", "Certificate"] };
  function act(type, name, href, status, x) {
    x = x || {}; var ic = ICON[type], ext = /^http/.test(href || "");
    var link = href ? '<a href="' + href + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + name + (ext ? " ↗" : "") + "</a>" : x.toast ? '<button class="lnkbtn" data-toast="' + x.toast + '">' + name + "</button>" : "<b>" + name + "</b>";
    var b = status === "d" ? '<span class="badge ok">✓ Done</span>' : status === "t" ? '<span class="badge todo">To do</span>' : "<span></span>";
    return '<li class="act"><span class="ai ' + ic[0] + '" aria-hidden="true">' + ic[1] + '</span><span class="an">' + link + "<small>" + ic[2] + (x.info ? " · " + x.info : "") + "</small>" + (x.lock ? '<span class="restrict">Not available unless: ' + x.lock + "</span>" : "") + "</span>" + b + "</li>";
  }
  function toast(msg) { var o = document.querySelector(".toast"); if (o) o.remove(); var t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2600); }
  function crumbs(list) { return '<div class="crumbs">' + list.map(function (c) { return c[1] ? '<a href="' + c[1] + '">' + c[0] + "</a>" : c[0]; }).join(" / ") + "</div>"; }
  function ccard(c, mine) {
    var a = H.areas[c.area], href = "#/course/" + c.id, st = "";
    if (c.proposed) st = chip("gold", "Proposed"); else if (c.coming) st = chip("info", "Coming soon"); else if (c.restricted) st = chip("lock", "Restricted");
    else if (mine && c.prog) st = '<div style="flex:1;max-width:9rem">' + bar(c.prog) + '<span class="meta">' + c.prog + "% done</span></div>";
    return '<article class="ccard" data-area="' + c.area + '" data-lives="' + c.lives + '" data-text="' + (c.t + " " + c.blurb + " " + c.aud + " " + c.langs).toLowerCase() + '">' +
      '<div class="art">' + pic(c.id) + '<span class="where">' + livesChip(c.lives) + "</span></div><div class=\"b\">" +
      '<div class="chips">' + chip("", a.name) + "</div><h3><a href=\"" + href + '">' + c.t + "</a></h3><p class=\"meta\" style=\"margin:0\">" + c.blurb + "</p>" +
      '<dl class="kv" style="grid-template-columns:5.2rem 1fr;font-size:.84rem"><dt>For</dt><dd>' + c.aud + "</dd><dt>Time</dt><dd>" + c.time + "</dd><dt>Languages</dt><dd>" + c.langs + "</dd><dt>Access</dt><dd>" + c.access + "</dd></dl>" +
      '<div class="foot">' + (st || "<span></span>") + '<a class="btn sm ' + (mine && c.prog ? "" : "alt") + '" href="' + href + '">' + (mine && c.prog ? "Continue" : "View") + "</a></div></div></article>";
  }

  /* ---------- pages ---------- */
  var P = {};
  P.home = function () {
    var roles = [["🧭", "I'm a duty officer", "ROADS requests, from first order to demobilization", "#/pathway/roads-do"], ["🗂️", "I manage ROADS for my agency", "Users, passwords and locations", "#/course/roads-admin"],
      ["🎖️", "I'm working through ICS", "I-100 to I-400: courses, classroom days and exams", "#/pathway/ics"], ["🔥", "I work with fire behaviour", "Fundamentals through to S-589", "#/pathway/fb"],
      ["🏡", "I help communities prepare", "FireSmart levels 1 to 3", "#/pathway/fs"], ["🌎", "I'm deploying to Canada", "Orientation for international crews", "#/pathway/intl"]];
    return '<div class="hero"><img class="land" src="assets/img/hero.jpg" alt="">' +
      '<div class="in"><h1 tabindex="-1">One place to start your training</h1><p>Find your pathway, pick up where you left off, and see what you need before the season. Every course is listed here, wherever it lives.</p>' +
      '<div class="actions"><a class="btn hot" href="#/pathways">See all pathways</a><a class="btn light" href="#/catalogue">Browse the catalogue</a></div></div></div>' +
      '<div class="roles">' + roles.map(function (r) { return '<a class="role" href="' + r[3] + '"><span class="ic" aria-hidden="true">' + r[0] + "</span><span><b>" + r[1] + "</b><span>" + r[2] + "</span></span></a>"; }).join("") + "</div>" +
      note({ seen: "Training connected to CIFFC sits on four sites: the Hub, Alberta's HTC Online, ICS Canada's self-study site and FireSmart Canada's training site. Each has its own way in.", idea: "One front door. The home page asks what your job is, and each tile opens a pathway. Nothing has to move for this to work.", build: [["core", "The site home page: a Text area holds the photo, heading, buttons and the six links to pathway courses."], ["theme", "The dark fade over the photo and the tile layout are a few lines of theme CSS (Boost, Raw SCSS)."]], ask: "Is one starting place the direction the team wants?" }) +
      '<section><div class="sec-h"><h2>Pick up where you left off</h2><a href="#/dashboard">Open your dashboard</a></div><div class="grid g3">' + [course("roads-do"), course("sat")].map(function (c) { return ccard(c, true); }).join("") +
      '<div class="card"><h3>Before the season</h3><p class="meta">Your agency asks duty officers to be current by ' + H.season + ".</p>" +
      '<p style="margin:.3rem 0"><b>ROADS: agency duty officer</b></p>' + bar(62, "amber") + '<p class="meta">3 tasks, the practice shift and the scenario check to go.</p><a class="btn sm" href="#/pathway/roads-do">Open the pathway</a></div></div></section>' +
      '<section><div class="sec-h"><h2>Pathways</h2><a href="#/pathways">All pathways</a></div><div class="grid g4">' + ["roads-do", "ics", "fb", "fs"].map(function (k) { return pcard(pathway(k)); }).join("") + "</div></section>" +
      '<section><h2>Where courses live</h2><p class="lede">Some courses are on the Hub. Others are with a partner or in a classroom. Each one is listed here, with a link to where it lives.</p><div class="grid g4">' +
      [["hub", "CIFFC's Learning Hub", "ROADS, satellites, ICS exams, S-589"], ["htc", "Alberta HTC Online", "S-290, FWI, FBP, S-131 Module 3"], ["icsc", "ICS Canada", "ICS-100 and I-200 Part A self-study"], ["fsc", "FireSmart Canada", "Levels 1 to 3"]].map(function (x) {
        return '<div class="card flat">' + livesChip(x[0]) + '<h3 style="margin-top:.5rem">' + x[1] + '</h3><p class="meta" style="margin:0">' + x[2] + "</p></div>"; }).join("") + "</div></section>";
  };
  function pcard(p) {
    var a = H.areas[p.area], lives = {}, done = 0; p.steps.forEach(function (s) { lives[s.lives] = 1; if (s.st === "done") done++; });
    var pct = Math.round(done / p.steps.length * 100), started = p.steps.some(function (s) { return s.st === "done" || s.st === "now"; });
    return '<article class="ccard"><div class="art pa">' + pic(PIMG[p.id] || "hero") + '</div><div class="b pcard"><div class="chips">' + chip("", a.name) + (p.proposed ? chip("gold", "Proposed") : "") + "</div>" +
      '<h3><a href="#/pathway/' + p.id + '">' + p.t + '</a></h3><p class="meta" style="margin:0">' + p.who + "</p>" +
      (started ? bar(pct) + '<p class="meta" style="margin:0">' + done + " of " + p.steps.length + " steps done</p>" : '<p class="meta" style="margin:0">' + p.steps.length + " steps. " + p.time + "</p>") +
      '<div class="chips">' + Object.keys(lives).map(livesChip).join("") + '</div><div class="foot"><span></span><a class="btn sm ' + (started ? "" : "alt") + '" href="#/pathway/' + p.id + '">' + (started ? "Continue" : "Open") + "</a></div></div></article>";
  }
  var PATHBUILD = note({ build: [["core", "A pathway is a course. Each step is an activity, locked with Restrict access until the step before it is done. 'Not available unless' is Moodle's own wording."], ["plugin", "A step that is a whole course, like ROADS for Agency Duty Officers, needs the Subcourse add-on or the 'Restriction by course completion' add-on. Core Moodle can't lock a step on another course's completion."], ["theme", "The numbered line down the left is theme CSS on pathway courses. Without it, the same steps show as Moodle's normal activity list."]] });
  P.pathways = function () {
    return crumbs([["Home", "#/home"], ["Pathways"]]) + '<h1 tabindex="-1">Pathways</h1><p class="lede">A pathway lays out every step for one job, in order. Each step says where it lives and what unlocks it.</p>' +
      note({ seen: "A single course page doesn't tell you what comes next. For ICS, the self-study, the classroom day and the exam sit in different places.", idea: "One page per pathway: the steps in order, the prerequisites, and where the record ends up.", build: [["core", "A pathway is a course, so it shows on the Dashboard with Moodle's own progress bar."], ["tech", "Programs with due dates and recertification need an add-on (or Moodle Workplace). I'd start with the simple version."]] }) +
      '<div class="grid g3">' + H.pathways.map(pcard).join("") + "</div>";
  };
  P.pathway = function (id) {
    var p = pathway(id); if (!p) return P.pathways();
    var a = H.areas[p.area], n = 0;
    var steps = p.steps.map(function (s) {
      n++; var cls = s.st === "done" ? "done" : s.st === "now" ? "now" : s.st === "locked" ? "locked" : "", st, btn = "";
      st = s.st === "done" ? chip("ok", "Done") : s.st === "now" ? chip("hot", "In progress") : s.st === "locked" ? chip("lock", "Locked") : chip("info", "Open");
      if (s.st !== "locked") {
        if (s.course && course(s.course) && course(s.course).page) btn = '<a class="btn sm" href="#/course/' + s.course + '">' + (s.st === "now" ? "Continue" : "Open") + "</a>";
        else if (s.lives === "hub") btn = '<button class="btn sm alt" data-toast="This step opens on the Hub. Not built in this prototype.">Open</button>';
        else if (s.lives === "class") btn = '<button class="btn sm alt" data-toast="Your agency&#39;s training contact books this. The prototype stops here.">How to book</button>';
        else btn = '<button class="btn sm alt" data-toast="This would open the partner&#39;s site in a new tab.">Go to partner site ↗</button>' + (s.st !== "done" ? '<button class="btn sm alt" data-toast="You&#39;d upload your certificate here. Your training contact approves it.">Upload certificate</button>' : "");
      }
      return '<li class="' + cls + '"><span class="dot" aria-hidden="true">' + (s.st === "done" ? "✓" : n) + '</span><div class="step"><div class="row"><div><h3>' + s.t + '</h3><div class="chips">' + livesChip(s.lives) + st + '</div></div><div class="actions">' + btn + "</div></div><p>" + s.d + "</p>" +
        (s.prog ? bar(s.prog) + '<p class="meta" style="margin:.2rem 0 0">' + s.prog + "% done</p>" : "") + (s.note ? '<p class="meta" style="margin:0">' + s.note + "</p>" : "") + (s.need ? '<span class="restrict">Not available unless: ' + s.need + "</span>" : "") + "</div></li>";
    }).join("");
    var notes = { ics: note({ seen: "The four ICS exams are on the Hub. The self-study is sold on ICS Canada's site, and the classroom days run with each agency. I didn't open the exams.", idea: "Show the whole route in one place. The exam opens when the instructor confirms the classroom day, and the record sits where the agency can see it.", build: [["core", "Partner step: a link, plus an 'upload your certificate' assignment the training contact approves."], ["core", "Classroom step: an attendance assignment the instructor marks. The exam is restricted until it's marked."]], ask: "Is this the route as ICS Canada sees it? I read it from public pages, and I'd confirm every step with them before building it." }),
      "roads-do": note({ seen: "The Duty Officer course is thorough and organized by role. The certificate opens after the feedback survey, and the lessons don't send learners into the training environment.", idea: "A pathway with practice built in, a scenario check before the certificate, and a short refresher each spring when ROADS changes.", build: [["core", "Course completion and 'Restrict access' handle the order."], ["core", "The spring refresher is a short course that reopens each March. A badge with an expiry date shows who's current."]], ask: "Who can use the ROADS training environment today?" }),
      fb: note({ seen: "The CIFFC online fire behaviour courses sit on Alberta's HTC Online, with registration through their help desk.", idea: "List them here with a link, so people find them from one place. The order shown is only an example. The working group sets the prerequisites.", build: [["core", "Each partner course is a short 'signpost' course on the Hub that links out."]], ask: "Are these courses meant to stay in Alberta? There may be good reasons." }),
      surge: note({ seen: "In a busy season CIFFC brings in contract duty officers. Nobody has time for a four-hour course in July.", idea: "A 45-minute path with only the day-one tasks, job aids that work on a phone, and a sign-off with the shift lead.", build: [["core", "A short course built from the same task pages. Nothing is written twice."]], ask: "What does a new duty officer need on their first shift? I'd build this with the Coordination Centre." }),
      intl: note({ seen: "CIFFC works with partner countries, and crews arrive mid-season.", idea: "A 30-minute orientation they take before they travel, in their own language, on a phone.", build: [["core", "One course per language. The sign-off is a short quiz, with a report for the receiving agency."]], ask: "What do crews most often get wrong in their first days here?" }) };
    return crumbs([["Home", "#/home"], ["Pathways", "#/pathways"], [p.t]]) + '<div class="chead"><div class="art">' + pic(PIMG[p.id] || "hero") + '</div><div class="in"><div class="chips">' + chip("", a.name) + (p.proposed ? chip("gold", "Proposed pathway") : "") + '</div><h1 tabindex="-1" style="margin-top:.4rem">' + p.t + '</h1><p class="lede" style="margin:0">' + p.who + " " + p.time + ".</p></div></div>" +
      (notes[id] || "") + PATHBUILD + '<div class="split" style="margin-top:1.2rem"><ol class="path" id="path-steps">' + steps + '</ol><div><div class="card"><h3>How your record works</h3><p class="meta">Steps on the Hub are recorded as you finish them. For a partner site, upload your certificate. For a classroom day, your instructor confirms it.</p><p class="meta" style="margin:0">Your agency\'s training contact can see this pathway for their own people.</p></div>' +
      '<div class="card" style="margin-top:1rem"><h3>Need help?</h3><p class="meta">Your agency\'s training contact books classroom days.</p><a href="#/help">Help and support</a></div></div></div>';
  };
  P.catalogue = function () {
    var areas = Object.keys(H.areas).map(function (k) { return '<option value="' + k + '">' + H.areas[k].name + "</option>"; }).join("");
    var lives = Object.keys(H.lives).map(function (k) { return '<option value="' + k + '">' + H.lives[k].name + "</option>"; }).join("");
    return crumbs([["Home", "#/home"], ["Catalogue"]]) + '<h1 tabindex="-1">Catalogue</h1><p class="lede">Every course, wherever it lives. Each card answers the same questions: who it\'s for, how long it takes, which languages, and how to get in.</p>' +
      note({ seen: "The catalogue is clean, and most cards show audience, time and languages. S-589 has no description fields, and the licence field is blank on the ROADS cards. Courses on partner sites aren't listed.", idea: "The same fields on every card, a line on how to get access, and partner-hosted courses listed with a link out.", build: [["core", "Course categories, the course image and custom course fields (audience, time, languages, access). Moodle shows visible custom fields on its course listings."], ["core", "Search is built in. Progress bars belong on the Dashboard, so they're left off here."], ["plugin", "The Area and 'Where it lives' filters need a small add-on or theme work."]] }) +
      '<div class="filters" role="search"><label>Search<input id="f-q" type="search" placeholder="Course or keyword"></label><label>Area<select id="f-area"><option value="">All areas</option>' + areas + '</select></label><label>Where it lives<select id="f-lives"><option value="">Anywhere</option>' + lives + '</select></label><span class="meta" id="f-count" aria-live="polite"></span></div>' +
      '<div class="grid g3" id="cat" style="margin-top:1rem">' + H.courses.map(function (c) { return ccard(c); }).join("") + '</div><p id="f-empty" class="callout" hidden>No courses match. Try a shorter search, or clear a filter.</p>';
  };
  P.course = function (id) {
    if (id === "roads-do") return roadsCourse(); if (id === "sat") return satCourse();
    var c = course(id); if (!c) return P.catalogue();
    var a = H.areas[c.area], onHub = c.lives === "hub";
    return crumbs([["Home", "#/home"], ["Catalogue", "#/catalogue"], [c.t]]) + '<div class="chead"><div class="art">' + pic(c.id) + '</div><div class="in"><div class="chips">' + chip("", a.name) + livesChip(c.lives) + (c.proposed ? chip("gold", "Proposed") : "") + (c.coming ? chip("info", "Coming soon") : "") + (c.restricted ? chip("lock", "Restricted") : "") +
      '</div><h1 tabindex="-1" style="margin-top:.4rem">' + c.t + '</h1><p class="lede">' + c.blurb + "</p>" +
      '<dl class="kv"><dt>Who it\'s for</dt><dd>' + c.aud + "</dd><dt>Time</dt><dd>" + c.time + "</dd><dt>Languages</dt><dd>" + c.langs + "</dd><dt>Format</dt><dd>" + c.fmt + "</dd><dt>Before you start</dt><dd>" + c.pre + "</dd><dt>How to get access</dt><dd>" + c.access + "</dd><dt>Certificate</dt><dd>" + c.cert + "</dd><dt>Where it lives</dt><dd>" + H.lives[c.lives].name + "</dd></dl>" +
      '<p style="margin-top:1rem"><button class="btn" data-toast="' + (onHub ? "This course isn't built out in the prototype." : "This would open the partner's site in a new tab.") + '">' + (c.coming ? "Tell me when it opens" : c.restricted ? "Enter registration code" : onHub ? "Enrol" : "Go to partner site ↗") + "</button></p></div></div>" +
      note({ idea: "Every course gets the same page, even one that lives somewhere else. A learner always sees who it's for, what it takes, and how to get in.", build: [["core", "A short 'signpost' course with the custom fields filled in, and one link out."]] });
  };
  function roadsCourse() {
    var R = H.roads, idx = "", body = "", TS = "Only Task 1 is built out in this prototype.";
    R.sections.forEach(function (s, si) {
      idx += "<h4>" + s.t.split(":")[0] + "</h4>";
      body += '<section class="msec"><h2>' + s.t + "</h2>";
      if (s.items) body += '<ul class="acts boxed">' + s.items.map(function (i, k) { idx += '<a href="#/course/roads-do"><span class="s d"></span>' + i.t + "</a>"; return act(["page", "h5p", "file", "page"][k % 4], i.t, null, "d", { info: i.k, toast: "This part of the course isn&#39;t built out in this prototype." }); }).join("") + "</ul>";
      (s.tasks || []).forEach(function (t) {
        var done = t.st.filter(function (x) { return x === "d"; }).length, all = done === 3, some = t.st.join("") !== "";
        var L = t.lesson ? "#/lesson/roads-1" : null, o = t.lesson ? {} : { toast: TS }, st = function (i) { return t.st[i] === "d" ? "d" : "t"; };
        idx += '<a href="' + (L || "#/course/roads-do") + '"><span class="s ' + (all ? "d" : some ? "n" : "") + '"></span>Task ' + t.n + ": " + t.t + "</a>";
        body += '<details class="subsec"' + ((some && !all) || t.lesson ? " open" : "") + (t.lesson ? ' id="task1"' : "") + '><summary><span class="sn">Task ' + t.n + ": " + t.t + '</span><span class="meta">' + done + ' of 3 done</span></summary><ul class="acts">' +
          act("video", "Watch: the short demo", L, st(0), { info: "2 to 3 minutes, captioned", toast: o.toast }) +
          act("url", "Try: guided practice copy", L, st(1), { info: "Practice copy, sample data", toast: o.toast }) +
          act("assign", "Do: on your own in the training environment", L, st(2), { info: "Two quick questions after", toast: o.toast }) +
          act("file", "Job aid (1 page)", null, "", { info: "PDF, works on a phone", toast: "The job aid opens as a one-page PDF." }) + "</ul></details>";
      });
      body += "</section>";
    });
    idx += '<h4>Show you can do it</h4><a href="' + H.roadsDemo + '" target="_blank" rel="noopener"><span class="s"></span>Practice shift ↗</a><a href="#/check/roads-do"><span class="s ' + (S.passed ? "d" : "") + '"></span>Scenario check</a><a href="#/certificate"><span class="s ' + (S.passed ? "d" : "") + '"></span>Certificate</a>';
    body += '<section class="msec" id="show-it"><h2>Show you can do it</h2><ul class="acts boxed">' +
      act("url", "Practice shift: Sample Fire 042", H.roadsDemo, "t", { info: "One sample fire, start to finish" }) +
      act("quiz", "Scenario check", "#/check/roads-do", S.passed ? "d" : "t", { info: "Grade to pass: 80%" }) +
      act("feedback", "Course feedback (optional)", null, "", { info: "No longer unlocks the certificate", toast: "The feedback survey stays. It no longer unlocks the certificate." }) +
      act("cert", "Certificate", S.passed ? "#/certificate" : null, S.passed ? "d" : "", { lock: S.passed ? "" : "The activity Scenario check is complete and passed", toast: S.passed ? "" : "The certificate opens when you pass the scenario check." }) + "</ul></section>";
    return crumbs([["Home", "#/home"], ["Pathways", "#/pathways"], ["ROADS: agency duty officer", "#/pathway/roads-do"], ["ROADS for Agency Duty Officers"]]) +
      '<div class="course"><nav class="cindex" id="cindex" aria-label="Course index"><p class="ci-h">Course index</p>' + idx + '</nav><div><div class="chead"><div class="art">' + pic("roads-do") + '</div><div class="in"><div class="chips">' + chip("", "ROADS") + livesChip("hub") + chip("info", "Matches ROADS release 2026.2 (sample)") + "</div>" +
      '<h1 tabindex="-1" style="margin-top:.4rem">ROADS for Agency Duty Officers</h1><p class="lede">Eight tasks. For each one: watch a short demo, try it in a practice copy, then do it yourself in the training environment.</p>' + bar(62) + '<p class="meta">5 of 8 tasks done. About 90 minutes to go.' + (S.passed ? " Scenario check passed in this demo." : "") + "</p>" +
      '<div class="callout ok"><b>What the certificate means:</b> the holder practised all eight tasks in the training environment and passed the scenario check at 80% or higher.</div></div></div>' +
      note({ seen: "The course is thorough: 38 pages in the order the work happens, 18 screen recordings, a detailed PDF guide and two click-around tours. Each page completes when it's viewed. There's no practice task or check yet.", idea: "Keep the content. Group it into eight tasks, and give each task the same three steps: Watch, Try, Do. Add a one-page job aid per task, drawn from the PDF guide.", build: [["core", "Moodle's own course page: the course index on the left, sections, and a collapsible subsection for each task (subsections are built in from Moodle 5.0). Completion is set on each activity."], ["plugin", "The progress bar in the course header is the Completion Progress block, or theme work. Without it, the same bar shows on the Dashboard."], ["content", "Captions and short titles for the 18 recordings. Alt text for the screenshots."], ["tech", "'Do' uses the training environment CIFFC already has."]], ask: "The training environment's description says it's used to teach new users. How is it used today?" }) +
      body + "</div></div>";
  }
  P.lesson = function () {
    var R = H.roads;
    var qs = R.quick.map(function (q, qi) {
      var picked = S.quick[qi];
      return '<div class="q"><fieldset><legend>' + (qi + 1) + ". " + q.q + "</legend>" + q.o.map(function (o, oi) {
        var cls = picked === undefined ? "" : oi === picked ? (o[1] ? "right" : "wrong") : (o[1] && q.o[picked] && q.o[picked][1] === false ? "" : "");
        return '<button class="opt ' + cls + '" data-quick="' + qi + "," + oi + '" aria-pressed="' + (picked === oi) + '">' + o[0] + "</button>"; }).join("") +
        (picked !== undefined ? '<div class="fb ' + (q.o[picked][1] ? "ok" : "no") + '" role="status">' + q.o[picked][2] + "</div>" : "") + "</fieldset></div>"; }).join("");
    return crumbs([["Home", "#/home"], ["ROADS for Agency Duty Officers", "#/course/roads-do"], ["Task 1: Request personnel"]]) +
      '<div class="chips">' + chip("", "Receiving agency") + chip("info", "Task 1 of 8") + chip("ok", "About 12 minutes") + '</div><h1 tabindex="-1" style="margin-top:.4rem">Task 1: Request personnel</h1><p class="lede">By the end, you can place a personnel request for an incident and tell whether the lending agencies can see it.</p>' +
      note({ seen: "The recordings are raw screen captures with file names like \"Recording 2025-12-15\", and none have captions. The request screens already have good click-to-learn hotspots.", idea: "One task per page, in three steps. Watch: a short captioned video. Try: guided practice in a safe copy, with the steps as text, so a ROADS release is a quick edit. Do: the same task alone, in the training environment. Then two questions about real situations.", build: [["core", "One Page activity, laid out in columns with Bootstrap classes in the editor. The video plays in Moodle's media player with a caption file."], ["core", "The quick check is a tracked H5P or quiz activity placed right after the Page."], ["tech", "The practice copy is a small web page, like the one linked here. The developers would decide where it's hosted."], ["content", "The steps shown here are examples. The real ones come from the ROADS Training Guide."]] }) +
      '<div class="lesson3" id="lesson-wtd" style="margin-top:1rem"><div class="card"><h2>1. Watch</h2><div class="video" id="vid"><div class="screen"><b>New request: Personnel</b><div class="f s"></div><div class="f"></div><div class="f h"></div><div class="f s"></div></div><div class="cap" id="cap">Pick the incident first. The need date and the delivery location come next.</div>' +
      '<div class="ctl"><span aria-hidden="true">▶ 0:42 / 2:10</span><button data-cap aria-pressed="true">Captions</button></div></div><details style="margin-top:.6rem"><summary>Transcript</summary><p>To request personnel, start a new request and choose Personnel. Pick the incident first. The need date and the delivery location come next. Add each position you need. Then save, check it, and submit.</p></details><p class="meta">Sample screen. Not a real ROADS recording.</p></div>' +
      '<div class="card"><h2>2. Try</h2><p class="meta" style="margin:0 0 .3rem">Guided, in a practice copy.</p><ol style="padding-left:1.1rem;margin:.2rem 0 .7rem"><li>Open the practice copy.</li><li>Start a new personnel request for <b>Sample Fire 042</b>.</li><li>Ask for one 20-person crew, needed Thursday.</li><li>Save it, and look at its status.</li><li>Submit it, and look at the status again.</li></ol><a class="btn" href="' + H.roadsDemo + '" target="_blank" rel="noopener">Open the practice copy ↗</a><p class="meta" style="margin-top:.5rem">Practice copy. Sample data. Not connected to ROADS.</p><p><a href="' + H.roadsJobAid + '" target="_blank" rel="noopener">Job aid: request personnel (1 page) ↗</a></p></div>' +
      '<div class="card"><h2>3. Do</h2><p class="meta" style="margin:0 0 .3rem">On your own, in the ROADS training environment. No steps this time.</p><p style="margin:.2rem 0 .5rem">Place a personnel request for <b>Sample Fire 042</b>: two 5-person crews, needed Friday.</p><p class="meta">You\'ll know it worked when the status reads Submitted.</p><button class="btn hot" data-toast="This would open CIFFC\'s ROADS training environment. It isn\'t linked in this prototype.">Open the training environment ↗</button></div>' +
      '<div class="card"><h2>Quick check</h2><div class="grid g2">' + qs + '</div></div></div><div class="actions" style="margin-top:1rem"><a class="btn alt" href="#/course/roads-do">← Back to the course</a><button class="btn" data-toast="Only Task 1 is built out in this prototype.">Next: Task 2 →</button></div>';
  };
  P.check = function () {
    var sc = H.roads.scenario, s = S.scn, html;
    if (s.done) {
      var pct = Math.round(s.score / sc.length * 100), ok = pct >= 80;
      html = '<div class="card" id="scn-card" style="max-width:760px"><h2>' + (ok ? "You passed" : "Not yet") + '</h2><p style="font-size:1.1rem">You got <b>' + s.score + " of " + sc.length + "</b> (" + pct + "%). The pass mark is 80%.</p>" +
        (ok ? "<p>Your certificate is ready.</p>" : "<p>Review the tasks you missed, then try again. There's no limit on attempts.</p>") + '<div class="actions">' + (ok ? '<a class="btn hot" href="#/certificate">View your certificate</a>' : "") + '<button class="btn alt" data-scn-reset>Try the check again</button></div></div>';
    } else {
      var q = sc[s.i];
      html = '<div class="card" id="scn-card" style="max-width:760px"><p class="meta">Decision ' + (s.i + 1) + " of " + sc.length + "</p>" + bar(Math.round(s.i / sc.length * 100)) + '<p style="font-size:1.08rem;margin-top:.8rem">' + q.s + '</p><div class="q" style="border:0;padding:0"><fieldset><legend>' + q.q + "</legend>" +
        q.o.map(function (o, oi) { var cls = s.picked === null ? "" : (oi === s.picked ? (o[1] ? "right" : "wrong") : (o[1] ? "right" : "")); return '<button class="opt ' + cls + '" data-scn="' + oi + '"' + (s.picked !== null ? " disabled" : "") + ">" + o[0] + "</button>"; }).join("") + "</fieldset></div>" +
        (s.picked !== null ? '<button class="btn" data-scn-next>' + (s.i + 1 === sc.length ? "See your result" : "Next decision") + "</button>" : "") + "</div>";
    }
    return crumbs([["Home", "#/home"], ["ROADS for Agency Duty Officers", "#/course/roads-do"], ["Scenario check"]]) + '<h1 tabindex="-1">Scenario check: one request, start to finish</h1><p class="lede">Sample Fire 042. Five decisions. Pass at 80% to earn your certificate.</p><p class="meta">In the real course, this opens after the practice shift. It\'s open here so you can try it.</p>' +
      note({ seen: "Today the Duty Officer certificate opens once the feedback survey is done. So it doesn't yet tell an agency who can place a request.", idea: "A short scenario before the certificate. It follows one request from the first order to demobilization. The survey stays, alongside it.", build: [["core", "A quiz with a grade to pass, or an H5P Branching Scenario. Completion needs a passing grade, and the certificate is restricted until then."], ["content", "These five decisions are examples. A duty officer would review the real ones."]], ask: "What should a ROADS certificate tell an agency?" }) + html;
  };
  P.certificate = function () {
    return crumbs([["Home", "#/home"], ["ROADS for Agency Duty Officers", "#/course/roads-do"], ["Certificate"]]) + '<h1 tabindex="-1">Certificate</h1>' +
      (S.passed ? "" : '<p class="callout warn">Preview. This certificate opens when you pass the scenario check. <a href="#/check/roads-do">Start the check</a></p>') +
      '<div class="cert" id="cert" style="margin-top:1rem' + (S.passed ? "" : ";opacity:.75") + '"><p class="meta">Learning Hub concept prototype. Sample certificate.</p><h2>Certificate of completion</h2><p>This certifies that</p><p class="nm">' + H.me.name + "</p><p>practised all eight tasks in the ROADS training environment<br>and passed the scenario check at 80% or higher.</p><p><b>ROADS for Agency Duty Officers</b></p>" +
      '<p class="meta">Matches ROADS release 2026.2 (sample). Issued Dec 18 (sample).<br>Current until the next pre-season refresher. Check code: SAMPLE-0000</p></div>' +
      note({ idea: "The certificate says what the person can do, which ROADS release it matches, and how long it stays current. A check code lets an agency confirm it.", build: [["plugin", "A certificate add-on (Custom certificate, or Moodle's own Course certificate). Both have a page where anyone can check a code."], ["core", "Staying current: a badge with an expiry date, renewed by the spring refresher."]] });
  };
  function satCourse() {
    var idx = "", body = "", TS = "Lessons aren&#39;t built out in this prototype.";
    H.sat.modules.forEach(function (m) {
      idx += "<h4>" + m.t.split(":")[0] + "</h4>"; body += '<section class="msec"><h2>' + m.t + '</h2><ul class="acts boxed">';
      m.l.forEach(function (l) { idx += '<a href="#/course/sat"><span class="s ' + l[1] + '"></span>' + l[0] + "</a>";
        body += act("scorm", l[0], null, l[1] === "d" ? "d" : "t", { info: "Lesson, with a quick check inside", toast: TS }); });
      body += "</ul></section>";
    });
    body += '<section class="msec"><h2>Finish</h2><ul class="acts boxed">' + act("quiz", "Final check", null, "", { info: "10 questions from a bank. Pass mark agreed with NRCan", lock: "All 11 lessons are marked complete", toast: TS }) +
      act("cert", "Certificate", null, "", { lock: "The activity Final check is complete and passed", toast: TS }) + "</ul></section>";
    idx += '<h4>Finish</h4><a href="#/course/sat"><span class="s"></span>Final check</a><a href="#/course/sat"><span class="s"></span>Certificate</a>';
    return crumbs([["Home", "#/home"], ["Catalogue", "#/catalogue"], ["An Introduction to Satellites in Wildfire Management"]]) + '<div class="course"><nav class="cindex" aria-label="Course index"><p class="ci-h">Course index</p>' + idx + '</nav><div>' +
      '<div class="chead"><div class="art">' + pic("sat") + '</div><div class="in"><div class="chips">' + chip("", "Remote sensing") + livesChip("hub") + chip("info", "English · Français · Español") + chip("", "Open licence: CC BY-NC 4.0") + "</div>" +
      '<h1 tabindex="-1" style="margin-top:.4rem">An Introduction to Satellites in Wildfire Management</h1><p class="lede">Content by Natural Resources Canada. Hosted by CIFFC.</p>' + bar(64) + '<p class="meta">7 of 11 lessons done. One progress bar and one certificate for the whole course.</p>' +
      '<div class="callout"><b>Who does what:</b> Natural Resources Canada provides and updates the content. CIFFC hosts it, manages accounts and issues the certificate.</div></div></div>' +
      note({ seen: "It's a strong course. Several lessons open on a real Canadian fire, and it comes in three languages. Each of the 11 lessons is its own package, so Moodle tracks 11 separate completions. The quiz pass mark shows 0%. About 97 of 259 images have no alt text (some may be decorative), and 4 of 11 videos have no captions.", idea: "Everything here is a suggestion to take to the NRCan partners. One roll-up of progress. A quick check inside each lesson. A final check with a real pass mark, if the certificate is meant to show knowledge.", build: [["core", "Course completion set to 'all 11 lessons plus the final check'. One certificate, restricted to course completion."], ["core", "The final check is a Moodle quiz drawing 10 questions from a bank."], ["content", "Alt text, captions and the two leftover template titles are edits in the source files, which NRCan owns."]], ask: "What is the satellites certificate meant to say: completion, or demonstrated knowledge?" }) + body +
      '<section><h2>Ideas to take to the NRCan partners</h2><div class="steps3"><div class="card"><h3>Quick checks in each lesson</h3><p class="meta">One or two questions along the way, so learners can test themselves before the end.</p></div>' +
      '<div class="card"><h3>Decide, from a field story</h3><p class="meta">The lessons already tell real stories, like Fire 379 near Chibougamau in June 2023. A story can end with a decision: what data would you check first? NRCan\'s experts would write and check the options.</p></div>' +
      '<div class="card"><h3>A real pass mark</h3><p class="meta">Today the quiz pass mark shows 0%. If the certificate should show knowledge, NRCan sets a pass mark, and it goes on the course card.</p></div></div></section></div></div>';
  }
  P.dashboard = function () {
    var tl = [["Jan 10", "Task 5: Extend, reassign or demobilize", "ROADS for Agency Duty Officers", "#/course/roads-do"], ["Jan 21", "I-200 Part B: classroom day", "Incident Command System pathway", "#/pathway/ics"], ["Mar 14", "Scenario check", "ROADS for Agency Duty Officers", "#/check/roads-do"], ["Apr 15", "Pre-season refresher", "ROADS: agency duty officer pathway", "#/pathway/roads-do"]];
    return crumbs([["Home", "#/home"], ["Dashboard"]]) + '<h1 tabindex="-1">Hi, ' + H.me.name.split(" ")[0] + '</h1><p class="lede">' + H.me.job + ", " + H.me.agency + ". Here's what's next.</p>" +
      note({ idea: "The dashboard answers three questions: what do I continue, what's due before the season, and which certificates do I hold?", build: [["core", "The Course overview block shows each course's picture and progress. Pathways are courses, so they show there too."], ["core", "The Timeline block lists what's due, from each activity's 'expected completion' date."], ["plugin", "The certificates list comes from the certificate add-on. Badges are built in."]] }) +
      '<div class="split"><div><section style="margin-top:.6rem" id="dash-overview"><h2>Course overview</h2><div class="grid g2">' + [course("roads-do"), course("sat")].map(function (c) { return ccard(c, true); }).join("") + "</div></section>" +
      '<section><h2>My pathways</h2><div class="grid g2">' + [pathway("roads-do"), pathway("ics")].map(pcard).join("") + "</div></section></div>" +
      '<div><div class="card" id="dash-timeline"><h3>Timeline</h3><p class="meta" style="margin:0">Due before the season (' + H.season + ')</p><ul class="tl">' + tl.map(function (x) { return '<li><span class="tl-d">' + x[0] + '</span><span><a href="' + x[3] + '">' + x[1] + "</a><small>" + x[2] + "</small></span></li>"; }).join("") + '</ul><p class="meta" style="margin:0">Dates are sample data.</p></div>' +
      '<div class="card" style="margin-top:1rem"><h3>Certificates and badges</h3><p style="margin:.3rem 0">' + chip("ok", "Current") + " I-100</p><p style=\"margin:.3rem 0\">" + chip("ok", "On file") + " I-200 Part A</p><p style=\"margin:.3rem 0\">" + (S.passed ? chip("ok", "Current") : chip("warn", "In progress")) + ' ROADS for Agency Duty Officers</p></div>' +
      '<div class="card" style="margin-top:1rem"><h3>Job aids</h3><p class="meta">One page per task. They work on a phone.</p><a href="' + H.roadsJobAid + '" target="_blank" rel="noopener">ROADS job aid ↗</a></div></div></div>';
  };
  P.agency = function () {
    var ST = { d: ["ok", "Ready"], n: ["warn", "In progress"], x: ["hot", "Not started"], w: ["warn", "Refresher due"] }, cnt = {};
    H.people.forEach(function (p) { cnt[p[4]] = (cnt[p[4]] || 0) + 1; });
    var rows = H.people.map(function (p) { var c = ST[p[4]]; return "<tr><td>" + p[0] + "</td><td>" + p[1] + "</td><td>" + p[2] + "</td><td>" + p[3] + "</td><td>" + chip(c[0], c[1]) + "</td></tr>"; }).join("");
    var sum = ["d", "n", "x", "w"].map(function (k) { return "<tr><td>" + chip(ST[k][0], ST[k][1]) + "</td><td><b>" + (cnt[k] || 0) + "</b></td></tr>"; }).join("");
    return crumbs([["Home", "#/home"], ["My agency"]]) + '<h1 tabindex="-1">My agency: Sample Agency A</h1><p class="lede">Your people only. Season target: ' + H.season + ".</p>" +
      note({ seen: "Agencies own their people's qualifications. I couldn't see from the outside how an agency checks its own people's progress on the Hub.", idea: "A training contact sees their own agency, and nobody else's: who's ready, who's part-way, who hasn't started. The same report can arrive by email each week before the season.", build: [["core", "Two Report builder reports: one counts people by status, one lists them. Filters, downloads and email schedules are built in."], ["core", "Each report is limited to one agency's cohort and shared only with that agency's training contacts."], ["tech", "How people land in the right cohort depends on how sign-in is set up."]], ask: "Do agencies want this in the Hub, or fed into their own systems?" }) +
      '<div class="rb" id="agency-report"><div class="rb-h"><div><p class="meta" style="margin:0">Custom report</p><h2 style="margin:0">Season readiness: Sample Agency A</h2></div><div class="actions"><button class="btn sm alt" data-toast="Filter by role, status or course. Built into Report builder.">Filters</button><button class="btn sm alt" data-toast="Downloads the table as Excel, CSV or PDF.">Download</button><button class="btn sm alt" data-toast="Emails this report to the agency every Monday before the season.">Schedules</button></div></div>' +
      '<div class="rb-b"><div class="tw"><table><caption>Summary</caption><thead><tr><th>Season status</th><th>People</th></tr></thead><tbody>' + sum + '</tbody></table></div>' +
      '<div class="tw"><table><caption>People</caption><thead><tr><th>Name</th><th>Role</th><th>ROADS</th><th>Highest ICS level</th><th>Season status</th></tr></thead><tbody>' + rows + "</tbody></table></div></div></div>" +
      '<p class="meta" style="margin-top:.6rem">Sample people and sample data. To send a reminder, the training contact uses Moodle\'s Participants page: select people, then Send a message.</p>';
  };
  P.operations = function () {
    return crumbs([["Home", "#/home"], ["Operations"]]) + '<h1 tabindex="-1">Operations: training readiness</h1><p class="lede">A few measures people can act on. Sent by email each week in the month before the season.</p>' +
      '<p class="callout warn" id="ops-label"><b>Outside Moodle.</b> Moodle\'s reports are tables. These charts would be drawn in Excel or Power BI from the weekly report export.</p>' +
      note({ idea: "Three kinds of number: who's ready before the season, whether ROADS duty officers are trained, and how support is going. Year one sets the starting point.", build: [["core", "Custom reports on completion by cohort, scheduled by email."], ["tech", "Charts like these would be drawn from the report's export. Moodle's own reports are tables."]], ask: "Which two or three numbers would Operations actually use? Agencies own the readiness call, and the Hub only shows what it can see." }) +
      '<div class="grid g4" id="ops-stats"><div class="stat"><b>76%</b><span>of duty officers ready (sample)</span></div><div class="stat"><b>41</b><span>certified on the current ROADS release (sample)</span></div><div class="stat"><b>12</b><span>support questions this month (sample)</span></div><div class="stat"><b>1 day</b><span>typical time to answer (sample)</span></div></div>' +
      '<div class="split" style="margin-top:1.2rem"><div class="card"><h2>Duty officers ready, by agency</h2>' + H.agencies.map(function (a) { return '<div class="hbar"><span>' + a[0] + "</span>" + bar(a[1], a[1] < 60 ? "red" : a[1] < 80 ? "amber" : "") + "<b>" + a[1] + "%</b></div>"; }).join("") + '<p class="meta">Sample agencies and sample numbers.</p></div>' +
      '<div><div class="card"><h3>What people ask about most</h3><div class="hbar" style="grid-template-columns:7rem 1fr 2rem"><span>Sign-in</span>' + bar(70) + '<b>5</b></div><div class="hbar" style="grid-template-columns:7rem 1fr 2rem"><span>Certificates</span>' + bar(42) + '<b>3</b></div><div class="hbar" style="grid-template-columns:7rem 1fr 2rem"><span>Enrolment</span>' + bar(28) + '<b>2</b></div><div class="hbar" style="grid-template-columns:7rem 1fr 2rem"><span>ROADS steps</span>' + bar(28) + "<b>2</b></div></div>" +
      '<div class="card" style="margin-top:1rem"><h3>Before the season</h3><p class="meta" style="margin:0">Content frozen, pilot with a few duty officers, fixes, launch, then a weekly report to agency leads.</p></div></div></div>';
  };
  P.instructor = function () {
    var cls = [["Alex Morgan", "Nov 12", "88%"], ["Sam Okafor", "Nov 20", "92%"], ["Luis Ortega", "Not yet", ""], ["Priya Nair", "Oct 30", "84%"], ["Jordan Lee", "Dec 2", "96%"]];
    var rows = cls.map(function (c, i) { var ok = c[2] !== "", on = !!S.att[i]; return "<tr><td>" + c[0] + "</td><td>" + (ok ? chip("ok", "Done " + c[1]) : chip("hot", "Not yet")) + "</td><td>" + (c[2] || "—") + '</td><td><label class="check" style="padding:0"><input type="checkbox" data-att="' + i + '"' + (on ? " checked" : "") + (ok ? "" : " disabled") + '><span class="sr">Attended: ' + c[0] + "</span></label></td><td>" + (on ? chip("ok", "Exam open") : chip("lock", "Exam locked")) + "</td></tr>"; }).join("");
    return crumbs([["Home", "#/home"], ["My classes"]]) + '<h1 tabindex="-1">I-200 Part B: Jan 21, Sample Agency A</h1><p class="lede">See who finished Part A before the day. Tick attendance, and the exam opens for that learner.</p>' +
      note({ idea: "For a blended course, make the hand-off explicit. The instructor sees who finished the online part, and their scores. The classroom day starts where the online part ended.", build: [["core", "A group for each delivery. The instructor marks one 'attendance' activity done (teachers can override completion). The exam is restricted until it's marked."], ["core", "Most-missed questions come from the quiz statistics report."]], ask: "How do instructors report a delivery today? I haven't opened the ICS exams, and I'd follow ICS Canada's rules for them." }) +
      '<div class="split"><div class="tw"><table><thead><tr><th>Learner</th><th>Part A</th><th>Part A score</th><th>Attended</th><th>Exam</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<div class="card"><h3>Most-missed exam questions, last 3 deliveries</h3><div class="hbar" style="grid-template-columns:6rem 1fr 2.6rem"><span>Question 7</span>' + bar(46, "red") + '<b>46%</b></div><div class="hbar" style="grid-template-columns:6rem 1fr 2.6rem"><span>Question 12</span>' + bar(38, "amber") + '<b>38%</b></div><div class="hbar" style="grid-template-columns:6rem 1fr 2.6rem"><span>Question 3</span>' + bar(31, "amber") + '<b>31%</b></div><p class="meta" style="margin:.4rem 0 0">Share of learners who missed each one. Sample numbers. It shows where to spend more time in class.</p></div></div><p class="meta" style="margin-top:.5rem">Sample people and sample data.</p>';
  };
  function teamDoc() { return '<p class="callout" id="team-label"><b>Team page, not a learner page.</b> In Moodle it would be a Page in a staff-only course, or a shared document the team already uses.</p>'; }
  P.standard = function () {
    var done = 0, total = 0, groups = H.standard.map(function (g, gi) {
      return '<div class="card"><h3>' + g.t + "</h3>" + g.i.map(function (it, ii) { var id = "st" + gi + "_" + ii, on = gi < 2 || (gi === 3 && ii < 2); total++; if (on) done++; return '<label class="check"><input type="checkbox" ' + (on ? "checked" : "") + " data-std><span>" + it + "</span></label>"; }).join("") + "</div>"; }).join("");
    return crumbs([["Home", "#/home"], ["Course standard"]]) + '<h1 tabindex="-1">Course standard</h1><p class="lede">One checklist for every course, whether the team builds it or a contractor does. A course goes live when every box is ticked.</p>' + teamDoc() +
      note({ seen: "The Danger Tree request for proposals already asks for the right things: SCORM 1.2, phone-friendly, captions, source files, multi-agency testing.", idea: "Turn those into one standing checklist, with review gates. Danger Tree is the natural first use. Its final version is due at the start of February.", build: [["core", "The checklist lives as a course template plus a one-page document. Each new course starts as a copy of the template."]], ask: "Would this role take Danger Tree through to launch?" }) +
      '<div class="card" style="margin-bottom:1rem"><div class="sec-h"><h2 style="margin:0">Danger Tree Recognition: release check</h2><span id="std-count" class="chip info">' + done + " of " + total + ' ticked (sample)</span></div><p class="meta" style="margin:.3rem 0 0">Tick a box to see the count change. The ticks are sample data.</p></div>' +
      '<div class="grid g3" id="std-list">' + groups + '</div><section><h2>What I saw as a learner in November</h2><p class="lede">These are observations from the outside. The team will know the history behind each one.</p><div class="tw"><table><thead><tr><th>Course</th><th>Accessibility</th><th>Completion and certificate</th><th>Languages and card</th></tr></thead><tbody>' +
      H.health.map(function (r) { return "<tr><td><b>" + r[0] + "</b></td><td>" + r[1] + "</td><td>" + r[2] + "</td><td>" + r[3] + "</td></tr>"; }).join("") + "</tbody></table></div></section>";
  };
  P.languages = function () {
    function cell(v) { var p = v.split(":"); return "<td>" + chip(p[0], p[1]) + "</td>"; }
    return crumbs([["Home", "#/home"], ["Languages"]]) + '<h1 tabindex="-1">Languages</h1><p class="lede">The Hub\'s menus come in four languages. This page tracks the course text, which is the bigger job.</p>' + teamDoc() +
      note({ seen: "With the menus in French, the ROADS descriptions stay in English, and the French course title reads like a word-for-word translation. In Spanish, the ROADS cards show only \"ROADS\". In Inuktitut, Moodle's own labels stay in English, because its language pack is incomplete.", idea: "A repeatable workflow and a priority list. I run the process and the checks. Native speakers own the words.", build: [["core", "A separate copy of each course per language, the way the satellites course already works."], ["core", "Custom text for key pages in Inuktitut, checked by community reviewers."]], ask: "Which courses matter most to French-speaking agencies and to Latin American partners?" }) +
      '<div class="flow">' + [["1. Priority list", "Agreed with the agencies and partners"], ["2. Freeze the English", "No edits once translation starts"], ["3. Translate", "A translator works from an export, not inside the course"], ["4. Native review", "A reviewer from the audience checks it in context"], ["5. Language check", "Titles, course card, captions and certificate"], ["6. Release", "Tested on the Hub in that language"]].map(function (f, i) { return (i ? '<span class="arr" aria-hidden="true">→</span>' : "") + '<div class="card flat"><h4>' + f[0] + '</h4><p class="meta" style="margin:0">' + f[1] + "</p></div>"; }).join("") + "</div>" +
      '<section><h2>Where each course stands</h2><div class="tw"><table><thead><tr><th>Course</th><th>English</th><th>Français</th><th>Español</th><th>Other</th></tr></thead><tbody>' + H.langRows.map(function (r) { return "<tr><td><b>" + r[0] + "</b></td>" + r.slice(1).map(cell).join("") + "</tr>"; }).join("") + '</tbody></table></div><p class="meta" style="margin-top:.5rem">Live courses are shown as I saw them in November. Statuses for planned and proposed courses are sample data.</p></section>';
  };
  P.inventory = function () {
    return crumbs([["Home", "#/home"], ["Course inventory"]]) + '<h1 tabindex="-1">Course inventory</h1><p class="lede">Every course, where it lives, and what happens to it. The decisions shown are starting points for a conversation, not conclusions.</p>' + teamDoc() +
      note({ idea: "Before moving anything, list everything. Then agree, one course at a time: improve it, move it, rebuild it, link to it or retire it. Pilot with one agency before a full rollout.", build: [["core", "Moving a course is Moodle's backup and restore, tested on a test site first."], ["tech", "Completion records from the old platform need a plan agreed with the developers."]], ask: "Which courses are still on the old platform, and which matter most before the season?" }) +
      '<div class="tw"><table><thead><tr><th>Course</th><th>Lives today</th><th>Content owner</th><th>Starting point</th><th>Note</th></tr></thead><tbody>' + H.inventory.map(function (r) { return "<tr><td><b>" + r[0] + "</b></td><td>" + r[1] + "</td><td>" + r[2] + "</td><td>" + chip(/Improve|First/.test(r[3]) ? "ok" : /Link/.test(r[3]) ? "info" : "", r[3]) + "</td><td>" + r[4] + "</td></tr>"; }).join("") + "</tbody></table></div>";
  };
  P.help = function () {
    var faq = [["Do I need an account?", "Some courses open without one. You need an account to save progress, take quizzes and get a certificate."], ["How do I get into a restricted course?", "Each course page has a line called \"How to get access\". For a scheduled delivery, your instructor gives you a registration code."],
      ["My course is on another site. Why is it listed here?", "So you can find everything from one place. The course page links to where the course lives, and tells you how to register there."], ["How does my agency see my training?", "Your agency's training contact sees progress for your agency's people. They can't see anyone else's."],
      ["I finished a course on a partner's site. How do I record it?", "Open the pathway step and upload your certificate. Your training contact approves it."], ["The Hub is down. What now?", "Job aids are also kept outside the Hub, so you can still work. The team posts a short notice, and an update when it's fixed."]];
    return crumbs([["Home", "#/home"], ["Help"]]) + '<h1 tabindex="-1">Help and support</h1><p class="lede">Quick answers first. If you still need a person, tell us what you were doing, and we\'ll route it to the right one.</p>' +
      note({ seen: "The Hub already has a clear FAQ and a support link.", idea: "Add answers for the new pieces, sort support requests by type, and keep the job aids reachable in season, even if the Hub is down.", build: [["core", "The FAQ is a Page. 'Contact site support' is a built-in form."], ["plugin", "The core support form has no category list. A Feedback activity can add one, or the Hub's current support route stays."]], ask: "How do support questions come in today, and who answers them?" }) +
      '<div class="split"><div>' + faq.map(function (f) { return "<details><summary>" + f[0] + "</summary><p>" + f[1] + "</p></details>"; }).join("") + "</div>" +
      '<div><div class="card"><h3>Ask for help</h3><label class="meta" for="sup">What do you need help with?</label><select id="sup" style="width:100%;font:inherit;padding:.4rem;margin:.3rem 0 .6rem;border:1px solid #b9b9ad;border-radius:6px"><option>Signing in</option><option>Getting into a course</option><option>A certificate or record</option><option>Something in a course looks wrong</option><option>A ROADS step</option></select><button class="btn sm" data-toast="In the real Hub, this sends your request to the training team.">Send</button></div>' +
      '<div class="card" style="margin-top:1rem"><h3>New here?</h3><p class="meta">A two-minute tour of the Hub.</p><button class="btn sm" data-w="start">Take the tour</button></div><div class="card" style="margin-top:1rem"><h3>In season</h3><p class="meta">No time for a course? Use a job aid.</p><a href="' + H.roadsJobAid + '" target="_blank" rel="noopener">ROADS job aid ↗</a></div></div></div>';
  };
  P.build = function () {
    return crumbs([["Home", "#/home"], ["How it's built"]]) + '<h1 tabindex="-1">How it\'s built in Moodle</h1><p class="lede">Every idea in this prototype, mapped to the Moodle feature that would carry it. Most are built in. I\'d confirm each one against how the Hub is set up today, and test any add-on on a copy first.</p>' +
      '<section id="feas"><div id="feas-intro"><h2>Can Moodle do all of this? Screen by screen</h2><p class="lede" style="margin:0">I checked every screen against Moodle 5. Where something needs an add-on or theme work, or sits outside Moodle, it says so.</p></div><div class="tw"><table><thead><tr><th>Screen</th><th>Verdict</th><th>How Moodle does it</th></tr></thead><tbody>' +
      H.feas.map(function (r) { var v = { yes: ["ok", "Built in"], theme: ["info", "Built in, plus theme CSS"], plain: ["info", "Built in, looks plainer"], addon: ["gold", "Needs an add-on"], out: ["warn", "Outside Moodle"], proto: ["lock", "Prototype only"] }[r[1]]; return "<tr><td><b>" + r[0] + "</b></td><td>" + chip(v[0], v[1]) + "</td><td>" + r[2] + "</td></tr>"; }).join("") + '</tbody></table></div></section>' +
      '<h2>Every idea, mapped to a feature</h2><p class="chips">' + ["core", "plugin", "theme", "content", "tech"].map(tag).join(" ") + "</p>" +
      '<div class="tw"><table><thead><tr><th>Idea</th><th>How Moodle does it</th><th>Type</th><th>Effort</th><th>Note</th></tr></thead><tbody>' + H.build.map(function (r) { return "<tr><td><b>" + r[0] + "</b></td><td>" + r[1] + "</td><td>" + tag(r[2]) + "</td><td>" + r[3] + "</td><td>" + r[4] + "</td></tr>"; }).join("") + "</tbody></table></div>" +
      '<section><h2>What I left out on purpose</h2><div class="card"><ul style="margin:0;padding-left:1.2rem">' + H.notDoing.map(function (x) { return "<li>" + x + "</li>"; }).join("") + '</ul></div></section><p class="meta">Built as a concept from the outside: public pages, guest preview and a learner account. Not a specification.</p>';
  };

  /* ---------- shell ---------- */
  var TEAM = { learner: [], contact: [["#/agency", "My agency"]], instructor: [["#/instructor", "My classes"]],
    team: [["#/operations", "Operations"], ["#/standard", "Course standard"], ["#/languages", "Languages"], ["#/inventory", "Inventory"], ["#/build", "How it's built"], ["#/agency", "Agency view"], ["#/instructor", "Instructor view"]] };
  function nav() {
    var L = H.i18n[S.lang], cur = location.hash.split("/")[1] || "home";
    var main = [["home", L.home], ["dashboard", L.dashboard], ["pathways", L.pathways], ["catalogue", L.catalogue], ["help", L.help]];
    var here = { pathway: "pathways", course: "catalogue", lesson: "catalogue", check: "catalogue", certificate: "catalogue" }[cur] || cur;
    $("#nav").innerHTML = main.map(function (m) { return '<a href="#/' + m[0] + '"' + (here === m[0] ? ' aria-current="page"' : "") + ">" + m[1] + "</a>"; }).join("");
    var sub = $("#subnav"), rl = { contact: "Agency training contact", instructor: "Instructor", team: "Training team" }[S.role];
    sub.hidden = !TEAM[S.role].length; document.body.classList.toggle("has-sub", !sub.hidden);
    sub.innerHTML = '<div class="in"><span class="lbl">' + (rl || "") + ":</span>" + TEAM[S.role].map(function (m) { return '<a href="' + m[0] + '"' + ("#/" + cur === m[0] ? ' aria-current="page"' : "") + ">" + m[1] + "</a>"; }).join("") + "</div>";
    var lm = { fr: "Menus come from Moodle's French language pack. Course text shows in French only after a native reviewer signs it off.", es: "Menus come from Moodle's Spanish language pack. Course text shows in Spanish only after a native reviewer signs it off.", iu: "Moodle's Inuktitut language pack is incomplete, so menus stay in English until custom text has been checked by community reviewers." }[S.lang];
    $("#langnote").innerHTML = lm ? '<p class="callout" style="margin:0 0 1rem">' + lm + "</p>" : "";
    document.documentElement.lang = S.lang === "iu" ? "en" : S.lang;
  }
  function render(focus) {
    var parts = location.hash.replace(/^#\//, "").split("/"), page = parts[0] || "home";
    var fn = P[page] || P.home;
    $("#view").innerHTML = fn(parts[1]);
    nav(); document.body.classList.toggle("notes", S.notes);
    $("#btn-notes").setAttribute("aria-pressed", S.notes); $("#btn-tour").setAttribute("aria-pressed", W.i !== -1);
    var h = $("#view h1"); document.title = (h ? h.textContent + " · " : "") + "Learning Hub concept prototype";
    if (page === "catalogue") filter();
    if (focus) { window.scrollTo({ top: 0, behavior: "instant" }); if (h) h.focus({ preventScroll: true }); }
    save(); if (W.i >= 0) wShow();
  }
  function filter() {
    var q = ($("#f-q").value || "").toLowerCase().trim(), a = $("#f-area").value, l = $("#f-lives").value, n = 0;
    [].forEach.call(document.querySelectorAll("#cat .ccard"), function (c) { var ok = (!a || c.dataset.area === a) && (!l || c.dataset.lives === l) && (!q || c.dataset.text.indexOf(q) >= 0); c.hidden = !ok; if (ok) n++; });
    $("#f-count").textContent = n + " of " + H.courses.length + " courses"; $("#f-empty").hidden = n > 0;
  }
  /* ---------- guided tour: behaves like Moodle's User tours. Stops live in data.js (walk). ---------- */
  var W = { i: -1 }, WKEY = "hubproto.walk3";
  function wSeen() { try { return localStorage.getItem(WKEY) === "done"; } catch (e) { return false; } }
  function wMark() { try { localStorage.setItem(WKEY, "done"); } catch (e) {} }
  function wEls() { if (!$("#wt-pop")) document.body.insertAdjacentHTML("beforeend", '<div id="wt-block" hidden></div><div id="wt-hole" hidden></div><div id="wt-pop" role="dialog" aria-modal="true" aria-labelledby="wt-title" aria-describedby="wt-desc" hidden></div>'); }
  function wOpen() { wEls(); $("#wt-block").hidden = false; $("#wt-hole").hidden = false; $("#wt-pop").hidden = false; document.body.classList.add("walking"); $("#btn-tour").setAttribute("aria-pressed", "true"); }
  function walkWelcome() {
    wOpen(); W.i = -2; var pop = $("#wt-pop"), hole = $("#wt-hole");
    hole.className = "none"; hole.removeAttribute("style"); pop.className = "center welcome"; pop.removeAttribute("style");
    pop.innerHTML = '<img class="wt-img" src="assets/img/hero.jpg" alt=""><div class="wt-body"><h2 id="wt-title" tabindex="-1">A short tour of the Learning Hub concept</h2><div id="wt-desc"><p>Hi, I\'m Zulqar. I built this concept for our conversation about the Learning Hub. It uses sample data, and it isn\'t connected to any CIFFC system.</p><p>The tour has ' + H.walk.length + ' stops and takes about five minutes. At each stop, I explain what you\'re looking at, what it builds on in today\'s Hub, and how I see it working.</p><p>Everything here uses Moodle\'s own features and setup, plus a few well-known add-ons. Stop ' + (H.walk.length - 1) + ' shows that check, screen by screen.</p></div>' +
      '<div class="wt-ctl"><button class="btn hot" data-w="start">Start the tour</button><button class="btn alt" data-w="end">Skip, I\'ll explore on my own</button></div><p class="meta" style="margin:.8rem 0 0">You can restart it any time with the <b>Take the tour</b> button at the bottom right. Keys: arrows move through it, Esc closes it.</p></div>';
    $("#wt-title").focus();
  }
  function walkGo(i) {
    W.i = i; wOpen(); var st = H.walk[i], role = st.role || "learner";
    if (S.role !== role) { S.role = role; $("#role").value = role; }
    if (st.passed !== undefined) S.passed = st.passed;
    if (location.hash !== st.r) { location.hash = st.r; return; }
    render(false);
  }
  function wShow() {
    var st = H.walk[W.i], t = st.sel ? $(st.sel) : null, pop = $("#wt-pop"), n = H.walk.length, last = W.i === n - 1;
    if (t && !t.getClientRects().length) t = null;
    pop.className = ""; pop.removeAttribute("style");
    var sec = function (lbl, txt) { return txt ? '<h3 class="wt-l">' + lbl + "</h3><p>" + txt + "</p>" : ""; };
    var body = st.b ? st.b.map(function (x) { return "<p>" + x + "</p>"; }).join("") : sec("What you're looking at", st.see) + sec("What it builds on", st.adds) + sec("How I see it working", st.how);
    pop.innerHTML = '<div class="wt-head"><p class="wt-n">Stop ' + (W.i + 1) + " of " + n + '</p><button class="wt-x" data-w="end" aria-label="Close the tour">×</button></div>' +
      '<div class="wt-body" id="wt-scroll"><h2 id="wt-title" tabindex="-1">' + st.t + '</h2><div id="wt-desc">' + body + "</div>" + (st.x ? '<p class="wt-try">' + st.x + "</p>" : "") + (st.m ? '<p class="wt-m"><b>In Moodle:</b> ' + st.m + "</p>" : "") + "</div>" +
      '<div class="wt-foot"><div class="wt-bar" role="progressbar" aria-label="Tour progress" aria-valuemin="1" aria-valuemax="' + n + '" aria-valuenow="' + (W.i + 1) + '"><i style="width:' + Math.round((W.i + 1) / n * 100) + '%"></i></div>' +
      '<div class="wt-ctl">' + (W.i ? '<button class="btn sm alt" data-w="back">← Back</button>' : "") + '<span class="sp"></span><button class="lnkbtn" data-w="end">Skip tour</button><button class="btn sm hot" data-w="next">' + (last ? "Finish" : "Next →") + "</button></div></div>";
    if (t) {
      var mob = innerWidth <= 640, hb = $("header.top").getBoundingClientRect(), hdr = mob ? 12 : (hb.bottom - hb.top) + 16, r = t.getBoundingClientRect(), ph = mob ? 0 : pop.offsetHeight + 34, room = mob ? innerHeight * .42 : innerHeight - hdr - 16, y;
      if (st.top) y = 0; else if (r.height + ph <= room) y = scrollY + r.top - hdr - (room - r.height - ph) / 2; else y = scrollY + r.top - hdr;
      window.scrollTo({ top: Math.max(0, y), behavior: "instant" });
    } else window.scrollTo({ top: 0, behavior: "instant" });
    requestAnimationFrame(function () { requestAnimationFrame(function () { wPlace(); $("#wt-title").focus({ preventScroll: true }); }); });
    clearTimeout(W.t1); clearTimeout(W.t2); W.t1 = setTimeout(wPlace, 400); W.t2 = setTimeout(wPlace, 1200);
  }
  function wPlace() {
    if (W.i < 0) return; var st = H.walk[W.i], hole = $("#wt-hole"), pop = $("#wt-pop"), t = st.sel ? $(st.sel) : null, vw = innerWidth, vh = innerHeight;
    if (t && !t.getClientRects().length) t = null;
    pop.style.left = pop.style.top = "";
    if (!t) { hole.className = "none"; hole.removeAttribute("style"); pop.classList.add("center"); return; }
    var r = t.getBoundingClientRect(), p = 8, top = Math.max(4, r.top - p), bot = Math.min(vh - 4, r.bottom + p);
    hole.className = ""; hole.style.left = Math.max(4, r.left - p) + "px"; hole.style.top = top + "px"; hole.style.width = Math.min(vw - 8, r.width + 2 * p) + "px"; hole.style.height = Math.max(0, bot - top) + "px";
    pop.style.maxHeight = "";
    if (vw <= 640) return;
    var pw = pop.offsetWidth, ph = pop.offsetHeight, g = 14, x, y, below = vh - (r.bottom + p + g) - 8, above = r.top - p - g - 8;
    if (ph <= below) y = r.bottom + p + g;
    else if (ph <= above) y = r.top - p - g - ph;
    else if (r.right + p + g + pw < vw - 8) { x = r.right + p + g; y = Math.min(Math.max(12, r.top), vh - ph - 12); }
    else if (r.left - p - g - pw > 8) { x = r.left - p - g - pw; y = Math.min(Math.max(12, r.top), vh - ph - 12); }
    else if (Math.max(below, above) >= ph - 40) { if (below >= above) { y = r.bottom + p + g; pop.style.maxHeight = below + "px"; } else { pop.style.maxHeight = above + "px"; y = r.top - p - g - pop.offsetHeight; } }
    else { x = vw - pw - 16; y = Math.max(12, vh - ph - 16); }
    if (x === undefined) x = Math.min(Math.max(12, r.left), vw - pw - 12);
    pop.style.left = x + "px"; pop.style.top = y + "px";
  }
  function walkEnd(finished) {
    if (W.i === -1) return; W.i = -1; wMark();
    ["#wt-block", "#wt-hole", "#wt-pop"].forEach(function (s) { if ($(s)) $(s).hidden = true; });
    document.body.classList.remove("walking"); $("#btn-tour").setAttribute("aria-pressed", "false");
    toast(finished ? "That's the tour. Restart it any time with Take the tour." : "Tour closed. Restart it any time with Take the tour."); $("#btn-tour").focus();
  }
  window.addEventListener("resize", wPlace); window.addEventListener("scroll", function () { if (W.i >= 0) wPlace(); }, { passive: true });

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-toast],[data-quick],[data-scn],[data-scn-next],[data-scn-reset],[data-cap],[data-w],#btn-notes,#btn-tour,#btn-reset"); if (!t) return;
    if (t.dataset.w) { var w = t.dataset.w; if (w === "start") return walkGo(0); if (w === "end") return walkEnd(false); if (w === "back") return walkGo(Math.max(0, W.i - 1)); if (w === "next") return W.i === H.walk.length - 1 ? walkEnd(true) : walkGo(W.i + 1); }
    if (t.dataset.toast) { e.preventDefault(); return toast(t.dataset.toast); }
    if (t.dataset.quick) { var p = t.dataset.quick.split(","); S.quick[p[0]] = +p[1]; return render(false); }
    if (t.dataset.scn !== undefined) { var s = S.scn; if (s.picked !== null) return; s.picked = +t.dataset.scn; if (H.roads.scenario[s.i].o[s.picked][1]) s.score++; return render(false); }
    if (t.hasAttribute("data-scn-next")) { S.scn.i++; S.scn.picked = null; if (S.scn.i >= H.roads.scenario.length) { S.scn.done = true; if (S.scn.score / H.roads.scenario.length >= .8) S.passed = true; } return render(true); }
    if (t.hasAttribute("data-scn-reset")) { S.scn = { i: 0, score: 0, done: false, picked: null }; return render(true); }
    if (t.hasAttribute("data-cap")) { var on = t.getAttribute("aria-pressed") !== "true"; t.setAttribute("aria-pressed", on); $("#cap").hidden = !on; return; }
    if (t.id === "btn-notes") { S.notes = !S.notes; return render(false); }
    if (t.id === "btn-tour") return W.i !== -1 ? walkEnd(false) : walkGo(0);
    if (t.id === "btn-reset") { try { sessionStorage.removeItem("hubproto"); localStorage.removeItem(WKEY); } catch (x) {} location.hash = "#/home"; location.reload(); }
  });
  document.addEventListener("change", function (e) {
    var t = e.target;
    if (t.id === "role") { S.role = t.value; render(false); toast("Now viewing as: " + t.options[t.selectedIndex].text); }
    else if (t.id === "lang") { S.lang = t.value; render(false); }
    else if (t.id === "f-area" || t.id === "f-lives") filter();
    else if (t.dataset.att !== undefined) { S.att[t.dataset.att] = t.checked; render(false); }
    else if (t.hasAttribute("data-std")) { var all = document.querySelectorAll("[data-std]"), n = [].filter.call(all, function (x) { return x.checked; }).length; $("#std-count").textContent = n + " of " + all.length + " ticked (sample)"; }
  });
  document.addEventListener("input", function (e) { if (e.target.id === "f-q") filter(); });
  document.addEventListener("keydown", function (e) {
    if (W.i !== -1) {
      if (e.key === "Escape") { e.preventDefault(); return walkEnd(false); }
      if (e.key === "Tab") { var f = [].slice.call(document.querySelectorAll("#wt-pop button")); if (f.length) { var k = f.indexOf(document.activeElement); e.preventDefault(); f[(k + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); } return; }
      if (W.i >= 0 && e.key === "ArrowRight") return W.i === H.walk.length - 1 ? walkEnd(true) : walkGo(W.i + 1);
      if (W.i >= 0 && e.key === "ArrowLeft") return walkGo(Math.max(0, W.i - 1));
      return;
    }
    if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
    var k2 = e.key.toLowerCase();
    if (k2 === "n") { S.notes = !S.notes; render(false); } else if (k2 === "t") walkGo(0);
  });
  window.addEventListener("hashchange", function () { render(true); });
  $("#role").value = S.role; $("#lang").value = S.lang; $("#me").textContent = H.me.initials;
  render(false);
  if (/[?&]tour=1/.test(location.search) || (!wSeen() && !/[?&]tour=0/.test(location.search))) setTimeout(walkWelcome, 450);
})();
