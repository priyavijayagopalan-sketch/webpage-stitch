const catalogueData = [
  {code:'CS-301',dept:'CS',title:'Algorithms & Complexity',credits:4,instructor:'Dr. Elena Vance',schedule:'Mon, Wed 09:00–10:30 · Hall 4B',duration:'12 weeks · 9 hrs/wk',prereq:'Required: CS-201 Data Structures (Completed: A)',overview:'Design and rigorous analysis of fundamental algorithms, dynamic programming, network flows, and NP-completeness.',outcomes:['Prove asymptotic bounds and correctness invariants.','Model combinatorial problems as graph and flow networks.'],modules:['Module 1: Asymptotics & Divide-and-Conquer','Module 2: Greedy & Dynamic Programming','Module 3: Network Flow & Reductions']},
  {code:'CS-340',dept:'CS',title:'Machine Learning Foundations',credits:4,instructor:'Prof. Marcus Sterling',schedule:'Tue, Thu 10:30–12:00 · Lab 204',duration:'12 weeks · 10 hrs/wk',prereq:'Required: MATH-210 Linear Algebra (Completed: A-)',overview:'Core statistical learning theory, regression, classification, neural architectures, and empirical model evaluation.',outcomes:['Implement gradient-based optimization from first principles.','Evaluate generalization error and regularization trade-offs.'],modules:['Module 1: Linear Models & Optimization','Module 2: Kernel Methods & Ensembles','Module 3: Deep Neural Architectures']},
  {code:'CS-410',dept:'CS',title:'Distributed Systems',credits:4,instructor:'Dr. Priya Nair',schedule:'Mon, Wed 13:00–14:30 · Hall 2A',duration:'12 weeks · 10 hrs/wk',prereq:'Required: CS-240 Operating Systems (Completed: B+)',overview:'Architecture of fault-tolerant distributed systems, logical clocks, Raft/Paxos consensus, and sharded storage.',outcomes:['Build replicated state machines resilient to network partitions.','Analyze consistency guarantees across distributed stores.'],modules:['Module 1: RPCs & Logical Time','Module 2: Consensus (Raft & Paxos)','Module 3: Distributed Transactions']},
  {code:'CS-320',dept:'CS',title:'Database Internals',credits:4,instructor:'Dr. Elena Vance',schedule:'Tue, Thu 14:30–16:00 · Lab 108',duration:'12 weeks · 8 hrs/wk',prereq:'Required: CS-201 Data Structures (Completed: A)',overview:'Storage engines, B+ trees, LSM-trees, query optimization, and MVCC concurrency control.',outcomes:['Implement buffer pool management and B+ tree indexing.','Trace transaction isolation anomalies and recovery logs.'],modules:['Module 1: Storage & Indexing','Module 2: Query Execution & Planning','Module 3: Concurrency & Recovery']},
  {code:'MATH-315',dept:'MATH',title:'Numerical Linear Algebra',credits:3,instructor:'Prof. David Chen',schedule:'Mon, Wed 13:30–15:00 · Sci 110',duration:'12 weeks · 7 hrs/wk',prereq:'Required: MATH-210 Linear Algebra (Completed: A-)',overview:'Matrix factorizations, singular value decomposition, conditioning, and iterative solvers for large-scale systems.',outcomes:['Analyze floating-point stability of numerical algorithms.','Apply SVD and Krylov methods to scientific datasets.'],modules:['Module 1: QR & SVD Factorizations','Module 2: Conditioning & Stability','Module 3: Iterative Eigenvalue Solvers']},
  {code:'ENG-208',dept:'ENG',title:'Technical Communication & Ethics',credits:3,instructor:'Dr. Sarah Jenkins',schedule:'Fri 10:30–12:30 · Hum 102',duration:'12 weeks · 5 hrs/wk',prereq:'No prerequisites required',overview:'Structured engineering documentation, architecture decision records, and ethical frameworks for AI and software.',outcomes:['Author clear RFCs and technical design specifications.','Evaluate algorithmic accountability and privacy impacts.'],modules:['Module 1: Technical Writing & RFCs','Module 2: Data Storytelling','Module 3: Computing Ethics & Governance']}
];

function showToast(message){
  const toast=document.getElementById('toast'); if(!toast)return;
  document.getElementById('toast-msg').textContent=message; toast.hidden=false;
  clearTimeout(window.toastTimer); window.toastTimer=setTimeout(()=>toast.hidden=true,3200);
}
function setupSidebar(){
  const sidebar=document.getElementById('app-sidebar'); if(!sidebar)return;
  const page=location.pathname.split('/').pop();
  sidebar.innerHTML=`<div class="side-top"><div style="display:flex;align-items:center;justify-content:space-between"><a class="brand" href="../index.html"><span class="brand-mark">≡</span><span>CourseFlow</span></a><button class="btn" data-menu-close style="color:#dce1ff;padding:4px"><span class="material-symbol">close</span></button></div><div class="role-switch"><button class="active">Student</button><button data-demo-role="Faculty">Faculty</button><button data-demo-role="Admin">Admin</button></div><nav class="side-nav"><a class="${page==='dashboard.html'?'active':''}" href="dashboard.html"><span class="material-symbol">dashboard</span>Dashboard</a><a class="${page==='planner.html'?'active':''}" href="planner.html"><span class="material-symbol">calendar_month</span>Semester Planner</a><a class="${page==='catalogue.html'?'active':''}" href="catalogue.html"><span class="material-symbol">menu_book</span>Course Catalogue</a><button data-toast="Learning Roadmap shows your 4-year degree sequence."><span class="material-symbol">account_tree</span>Learning Roadmap</button><button data-toast="Assignment Tracker lists all Fall 2026 deliverables."><span class="material-symbol">assignment</span>Assignment Tracker</button><button data-toast="Progress Analytics tracks GPA and module mastery."><span class="material-symbol">analytics</span>Progress Analytics</button></nav></div><div class="side-bottom"><button class="notification" data-toast="4 unread notifications: CS-410 Lab 3 due in 2 days."><span>Notifications</span><span class="badge badge-error" style="padding:2px 7px">4</span></button><div class="profile"><img src="../assets/images/maya-lin.png" alt="Maya Lin"><div><strong style="display:block;font-size:12px">Maya Lin</strong><small style="color:#dce1ff">Computer Science</small></div></div></div>`;
  document.querySelectorAll('[data-demo-role]').forEach(b=>b.addEventListener('click',()=>showToast(`${b.dataset.demoRole} view is available in the next build step.`)));
  document.querySelectorAll('[data-toast]').forEach(b=>b.addEventListener('click',()=>showToast(b.dataset.toast)));
  document.querySelector('[data-menu-close]').addEventListener('click',closeSidebar);
}
function openSidebar(){document.getElementById('app-sidebar')?.classList.add('open');document.getElementById('mobile-backdrop')?.classList.add('open')}
function closeSidebar(){document.getElementById('app-sidebar')?.classList.remove('open');document.getElementById('mobile-backdrop')?.classList.remove('open')}

function setupLanding(){
  const panel=document.getElementById('role-panel'); if(!panel)return;
  const data={
    student:[['account_tree','Prerequisite Validation','Verify completed credits and prerequisite chains before adding any course to your semester plan.'],['calendar_view_week','Conflict-Free Timetable','Arrange weekly lecture and lab blocks visually with instant overlap warnings and credit cap tracking.'],['task_alt','Assignments & Goals','Monitor upcoming deadlines, module completion percentages, and personal semester GPA targets.']],
    faculty:[['menu_book','Modular Syllabus Builder','Structure weekly modules, publish lecture slides, and map assessments to accredited learning outcomes.'],['grading','Assignment & Rubric Grading','Track submission queues, apply weighted rubrics, and release cohort feedback in one view.'],['insights','Cohort Progress Signals','Identify at-risk learners early with module engagement metrics and attendance summaries.']],
    admin:[['domain','Departments & Programmes','Configure degree credit rules, core requirements, and catalog-year revisions across faculties.'],['how_to_reg','Enrolment & Capacity','Monitor seat utilization, waitlist demand, and faculty teaching loads ahead of registration.'],['summarize','Academic Reporting','Generate accreditation outcome matrices, retention cohorts, and term completion reports.']]
  };
  function render(role){panel.innerHTML=data[role].map(x=>`<article class="card"><div class="card-icon"><span class="material-symbol">${x[0]}</span></div><h3>${x[1]}</h3><p>${x[2]}</p></article>`).join('')}
  render('student');
  document.querySelectorAll('.tab').forEach(tab=>tab.addEventListener('click',()=>{document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));tab.classList.add('active');render(tab.dataset.role)}));
}

let activeDept='All';
function setupCatalogue(){
  const grid=document.getElementById('catalogue-grid'); if(!grid)return;
  function render(){
    const q=(document.getElementById('catalogue-search').value||'').toLowerCase();
    const filtered=catalogueData.filter(c=>(activeDept==='All'||c.dept===activeDept)&&(!q||c.code.toLowerCase().includes(q)||c.title.toLowerCase().includes(q)||c.instructor.toLowerCase().includes(q)));
    document.getElementById('results-count').textContent=`Showing ${filtered.length} course${filtered.length===1?'':'s'}`;
    document.getElementById('empty-state').hidden=filtered.length!==0;
    grid.innerHTML=filtered.map(c=>`<article class="course-card"><div><div class="course-card-head"><span class="mono" style="color:var(--violet);font-size:12px">${c.code} · ${c.credits} Credits</span><span class="badge badge-success">Prerequisites Met</span></div><h2>${c.title}</h2><p style="margin-bottom:8px">${c.instructor}</p><p>${c.overview}</p></div><footer class="course-card-footer"><span>${c.duration}</span><button class="btn btn-soft" data-course="${c.code}">Course details</button></footer></article>`).join('');
    document.querySelectorAll('[data-course]').forEach(b=>b.addEventListener('click',()=>openCourseModal(b.dataset.course)));
  }
  document.querySelectorAll('[data-dept]').forEach(b=>b.addEventListener('click',()=>{activeDept=b.dataset.dept;document.querySelectorAll('[data-dept]').forEach(x=>x.classList.toggle('active',x===b));render()}));
  document.getElementById('catalogue-search').addEventListener('input',render);
  document.getElementById('reset-filters').addEventListener('click',()=>{activeDept='All';document.getElementById('catalogue-search').value='';document.querySelectorAll('[data-dept]').forEach(x=>x.classList.toggle('active',x.dataset.dept==='All'));render()});
  document.getElementById('close-modal').addEventListener('click',closeCourseModal);document.getElementById('close-modal-footer').addEventListener('click',closeCourseModal);
  document.getElementById('course-modal').addEventListener('click',e=>{if(e.target.id==='course-modal')closeCourseModal()});
  render();
}
function openCourseModal(code){
  const c=catalogueData.find(x=>x.code===code); if(!c)return;
  document.getElementById('modal-code').textContent=`${c.code} · ${c.credits} Credits`;document.getElementById('modal-title').textContent=c.title;
  document.getElementById('modal-instructor').textContent=c.instructor;document.getElementById('modal-schedule').textContent=c.schedule;document.getElementById('modal-duration').textContent=c.duration;
  document.getElementById('modal-overview').textContent=c.overview;document.getElementById('modal-prereq').textContent=c.prereq;
  document.getElementById('modal-outcomes').innerHTML=c.outcomes.map(x=>`<li>${x}</li>`).join('');document.getElementById('modal-modules').innerHTML=c.modules.map(x=>`<div class="module">${x}</div>`).join('');
  document.getElementById('course-modal').hidden=false;
}
function closeCourseModal(){document.getElementById('course-modal').hidden=true}

const plannerCourses=[
  {code:'CS-301',title:'Algorithms & Complexity',credits:4,time:'Mon, Wed 09:00',room:'Hall 4B',slots:['mon-09','wed-09'],active:true},
  {code:'CS-340',title:'Machine Learning Foundations',credits:4,time:'Tue, Thu 10:30',room:'Lab 204',slots:['tue-10','thu-10'],active:true},
  {code:'CS-410',title:'Distributed Systems',credits:4,time:'Mon, Wed 13:00',room:'Hall 2A',slots:['mon-13','wed-13'],active:true},
  {code:'MATH-315',title:'Numerical Linear Algebra',credits:3,time:'Mon, Wed 13:30',room:'Sci 110',slots:['mon-13','wed-13'],active:true},
  {code:'ENG-208',title:'Technical Communication',credits:3,time:'Fri 10:30',room:'Hum 102',slots:['fri-10'],active:true},
  {code:'CS-320',title:'Database Internals',credits:4,time:'Tue, Thu 14:30',room:'Lab 108',slots:['tue-14','thu-14'],active:false}
];
function setupPlanner(){
  const list=document.getElementById('course-cards-list'); if(!list)return;
  const slots=['mon-09','tue-09','wed-09','thu-09','fri-09','mon-10','tue-10','wed-10','thu-10','fri-10','mon-13','tue-13','wed-13','thu-13','fri-13','mon-14','tue-14','wed-14','thu-14','fri-14'];
  const grid=document.getElementById('timetable-grid');
  grid.innerHTML=`<div class="time-head">Time</div><div class="day-head">Mon</div><div class="day-head">Tue</div><div class="day-head">Wed</div><div class="day-head">Thu</div><div class="day-head">Fri</div>`;
  [['09','09:00'],['10','10:30'],['13','13:00'],['14','14:30']].forEach(([n,label])=>{grid.insertAdjacentHTML('beforeend',`<div class="time-head">${label}</div>`);['mon','tue','wed','thu','fri'].forEach(day=>grid.insertAdjacentHTML('beforeend',`<div class="slot" id="slot-${day}-${n}"></div>`))});
  function render(){
    const q=(document.getElementById('planner-search').value||'').toLowerCase(); slots.forEach(s=>document.getElementById('slot-'+s).innerHTML='');
    const map={};slots.forEach(s=>map[s]=[]);let credits=0;
    plannerCourses.forEach(c=>{if(c.active){credits+=c.credits;c.slots.forEach(s=>map[s].push(c))}});
    let conflict=false;slots.forEach(s=>{const items=map[s];if(items.length>1)conflict=true;items.forEach(c=>document.getElementById('slot-'+s).insertAdjacentHTML('beforeend',`<div class="schedule-block ${items.length>1?'conflict':''}"><strong>${c.code}</strong><span>${c.title}</span><span>${c.room}</span></div>`))});
    document.getElementById('credit-badge').textContent=`${credits} / 18 Credits`;document.getElementById('conflict-banner').hidden=!conflict;document.getElementById('conflict-pill').hidden=!conflict;document.getElementById('clear-pill').hidden=conflict;
    list.innerHTML=plannerCourses.filter(c=>c.code.toLowerCase().includes(q)||c.title.toLowerCase().includes(q)).map(c=>`<article class="planner-card ${c.active?'active':''}"><div><div><span class="mono" style="color:var(--violet);font-size:12px">${c.code}</span> <span style="color:var(--muted);font-size:12px">${c.credits} cr</span></div><h3>${c.title}</h3><p>${c.time} · ${c.room}</p></div><button class="btn ${c.active?'btn-soft':'btn-navy'}" data-toggle="${c.code}">${c.active?'Remove':'Add'}</button></article>`).join('');
    document.querySelectorAll('[data-toggle]').forEach(b=>b.addEventListener('click',()=>{const c=plannerCourses.find(x=>x.code===b.dataset.toggle);c.active=!c.active;render();showToast(c.active?`${c.code} added to Fall 2026 timetable.`:`${c.code} removed from timetable.`)}));
  }
  document.getElementById('planner-search').addEventListener('input',render);
  document.getElementById('resolve-conflict').addEventListener('click',()=>{const m=plannerCourses.find(c=>c.code==='MATH-315'),n=plannerCourses.find(c=>c.code==='CS-320');m.active=false;n.active=true;render();showToast('Conflict resolved. MATH-315 swapped for CS-320.')});
  document.getElementById('save-plan').addEventListener('click',()=>showToast('Fall 2026 plan saved and validated against degree audit.'));
  document.getElementById('semester-select').addEventListener('change',e=>showToast(e.target.value==='fall2026'?'Showing Fall 2026 plan.':'Spring 2027 draft selected.'));
  render();
}

function setupDashboard(){
  const grid=document.getElementById('enrolled-grid'); if(!grid)return;
  const courses=[['CS-301','Algorithms & Complexity','Dr. Elena Vance','Mon, Wed 09:00–10:30',86,'Module 9 of 11','86'],['CS-340','Machine Learning Foundations','Prof. Marcus Sterling','Tue, Thu 10:30–12:00',72,'Module 8 of 11','72'],['CS-410','Distributed Systems','Dr. Priya Nair','Mon, Wed 13:00–14:30',64,'Module 7 of 11','64'],['ENG-208','Technical Communication','Dr. Sarah Jenkins','Fri 10:00–12:00',92,'Module 10 of 11','92']];
  function render(q=''){grid.innerHTML=courses.filter(c=>c.join(' ').toLowerCase().includes(q)).map((c,i)=>`<article class="enrolled-card" data-search="${c.join(' ').toLowerCase()}"><div><div class="enrolled-card-head"><span class="mono" style="color:var(--violet);font-size:12px">${c[0]} · ${i===3?'3':'4'} Credits</span><span class="badge ${c[4]>=90?'badge-success':'badge-lav'}">${c[6]}%</span></div><h3 style="color:var(--navy);margin:10px 0 6px;font-size:16px">${c[1]}</h3><p style="margin:0;color:var(--muted);font-size:12px">${c[2]} · ${c[3]}</p><div class="progress-line"><div style="width:${c[4]}%"></div></div></div><footer style="border-top:1px solid var(--line);padding-top:12px;display:flex;justify-content:space-between;font-size:12px;color:var(--muted)"><span>${c[5]}</span><a style="color:var(--violet);font-weight:600" href="catalogue.html">Open course</a></footer></article>`).join('')}
  render();document.getElementById('dashboard-search').addEventListener('input',e=>{const q=e.target.value.toLower();render(q);document.querySelectorAll('.deadline').forEach(d=>d.hidden=!d.dataset.search.includes(q))});
  document.getElementById('add-goal').addEventListener('click',()=>{const label=document.createElement('label');label.innerHTML='<input type="checkbox"><span>Review CS-410 Raft consensus notes</span>';document.getElementById('goal-list').appendChild(label);showToast('Added learning goal to Fall 2026 list.')});
  document.getElementById('goal-list').addEventListener('change',e=>e.target.closest('label').classList.toggle('done',e.target.checked));
}

setupSidebar();setupLanding();setupCatalogue();setupPlanner();setupDashboard();
document.querySelectorAll('[data-menu]').forEach(b=>b.addEventListener('click',openSidebar));document.getElementById('mobile-backdrop')?.addEventListener('click',closeSidebar);
