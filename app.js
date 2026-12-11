const icons = {
  dashboard: '⌂',
  schedule: '▣',
  conflicts: '⚠',
  faculty: '♟',
  rooms: '▥',
  subjects: '▤',
  reports: '▦',
  settings: '⚙'
};

const pages = {
  dashboard: ['Dashboard', 'Welcome back — manage your academic schedule and resolve conflicts.'],
  schedule: ['Schedule Management', 'Create and maintain conflict-free class schedules.'],
  conflicts: ['Conflict Detection', 'Scan, review, and resolve scheduling conflicts.'],
  faculty: ['Faculty Management', 'Add, edit, assign, and monitor faculty workload.'],
  rooms: ['Rooms Management', 'View classroom capacity, equipment, and availability.'],
  subjects: ['Subjects Management', 'Manage subjects, sections, prerequisites, and assignments.'],
  reports: ['Reports & Analytics', 'Monitor scheduling performance and generate academic reports.'],
  settings: ['Settings', 'Configure your account and scheduling system preferences.']
};

const columns = {
  schedule: ['Class', 'Subject', 'Faculty', 'Room', 'Status'],
  conflicts: ['Conflict', 'Type', 'Schedule', 'Severity', 'Action'],
  faculty: ['Faculty', 'Department', 'Load', 'Availability', 'Status'],
  rooms: ['Room', 'Building', 'Capacity', 'Equipment', 'Status'],
  subjects: ['Code', 'Subject', 'Units', 'Department', 'Status']
};

const data = {
  schedule: [
    ['IT101-A', 'Computer Basics', 'Dr. Maria Santos', 'Room 101', 'Published'],
    ['CS207-B', 'Data Structures', 'Prof. Juan Cruz', 'Room 102', 'Published'],
    ['MATH101-A', 'College Algebra', 'Ms. Ana Reyes', 'Room 103', 'Draft'],
    ['IT102-A', 'Web Development', 'Mr. Carlo Garcia', 'Room 104', 'Conflict'],
    ['ENG101-A', 'English for Tech', 'Ms. Grace Lim', 'Room 106', 'Published']
  ],
  conflicts: [
    ['Room 109 double-booked', 'Room', 'CS102 / 2:30 PM', 'High', 'Resolve'],
    ['Faculty assigned twice', 'Faculty', 'IT102 / 1:00 PM', 'Medium', 'Resolve'],
    ['Section time overlap', 'Section', 'MATH101 / 8:30 AM', 'Medium', 'Resolve'],
    ['Room capacity exceeded', 'Capacity', 'CS207 / Room 102', 'Low', 'Review'],
    ['Unavailable faculty', 'Availability', 'IT101 / Fri', 'Low', 'Review']
  ],
  faculty: [
    ['Dr. Maria Santos', 'IT', '18 hrs', 'Mon–Fri', 'Active'],
    ['Prof. Juan Cruz', 'Computer Science', '16 hrs', 'Mon–Thu', 'Active'],
    ['Ms. Ana Reyes', 'Mathematics', '15 hrs', 'Mon–Fri', 'Active'],
    ['Mr. Carlo Garcia', 'IT', '20 hrs', 'Tue–Fri', 'Active'],
    ['Ms. Grace Lim', 'General Education', '12 hrs', 'Mon–Wed', 'Active']
  ],
  rooms: [
    ['Room 101', 'Main Building', '40', 'Projector, Wi-Fi', 'Available'],
    ['Room 102', 'Main Building', '35', 'Projector, PC', 'Available'],
    ['Room 103', 'Main Building', '45', 'Smart TV, Wi-Fi', 'Occupied'],
    ['Room 109', 'IT Building', '30', 'Computer Lab', 'Conflict'],
    ['Gym', 'Activity Hall', '120', 'AV System', 'Available']
  ],
  subjects: [
    ['IT101', 'Computer Basics', '3', 'IT', 'Active'],
    ['CS207', 'Data Structures', '3', 'Computer Science', 'Active'],
    ['MATH101', 'College Algebra', '3', 'Mathematics', 'Active'],
    ['IT102', 'Web Development', '3', 'IT', 'Active'],
    ['ENG101', 'English for Tech', '3', 'General Education', 'Active']
  ]
};

let current = 'dashboard';
let toastTimer;

const $ = selector => document.querySelector(selector);

const esc = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[char]));

function nav() {
  $('#navigation').innerHTML = Object.keys(pages).map(key =>
    `<a class="nav-link ${current === key ? 'active' : ''}" href="#${key}" data-page="${key}">
      <span class="nav-icon">${icons[key]}</span>${pages[key][0]}
    </a>`
  ).join('');
}

function heading() {
  return `<div class="page-heading">
    <h1>${pages[current][0]}</h1>
    <p>${pages[current][1]}</p>
  </div>`;
}

function stat(label, value, sub, red = false) {
  return `<article class="stat-card">
    <span class="stat-dot ${red ? 'red' : ''}"></span>
    <div>
      <div class="stat-label">${label}</div>
      <div class="stat-value">${value}</div>
      <div class="stat-sub">${sub}</div>
    </div>
  </article>`;
}

function dashboard() {
  const times = [
    ['7:00 AM', 'IT101'],
    ['8:30 AM', 'MATH101'],
    ['10:00 AM', 'NSTP'],
    ['11:30 AM', 'LUNCH'],
    ['1:00 PM', 'ENG101'],
    ['2:30 PM', 'CS102'],
    ['4:00 PM', 'FREE']
  ];

  return `${heading()}
    <div class="stats">
      ${stat('Total Classes', '48', '↑ 12% vs last term')}
      ${stat('Faculty', '32', '↑ 6% vs last term')}
      ${stat('Classrooms', '18', '↑ 5% vs last term')}
      ${stat('Detected Conflicts', '3', '↓ 67% vs last term', true)}
    </div>
    <div class="dashboard-grid">
      <section class="panel">
        <h2>Class Schedule</h2>
        <div class="schedule-wrap">
          <table class="schedule">
            <thead><tr><th>Time</th>${['Mon 22', 'Tue 23', 'Wed 24', 'Thu 25', 'Fri 26'].map(day => `<th>${day}</th>`).join('')}</tr></thead>
            <tbody>
              ${times.map(([time, subject]) => `<tr>
                <td>${time}</td>
                ${[0, 1, 2, 3, 4].map((day, index) => `<td>
                  <div class="class-block day-${day}">
                    <strong>${subject}</strong><span>Room ${101 + index}</span>
                  </div>
                </td>`).join('')}
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </section>
      <aside class="panel">
        <h2>Recent Conflicts</h2>
        <ul class="conflict-list">
          ${[['CS102', 'Room double-booked'], ['IT102', 'Faculty conflict'], ['MATH101', 'Time conflict']]
            .map(([code, issue]) => `<li><strong>${code} — ${issue}</strong><a href="#conflicts">Resolve ›</a></li>`).join('')}
        </ul>
      </aside>
    </div>`;
}

function rowHTML(row, index) {
  return `<tr data-row="${index}">
    ${row.map((cell, cellIndex) => {
      const badge = cellIndex === row.length - 1 &&
        ['Conflict', 'Draft', 'High', 'Medium', 'Low', 'Occupied'].includes(cell);
      const badgeClass = ['Conflict', 'High'].includes(cell) ? 'danger' :
        ['Draft', 'Medium', 'Occupied'].includes(cell) ? 'warn' : '';
      return `<td>${badge ? `<span class="pill ${badgeClass}">${esc(cell)}</span>` : esc(cell)}</td>`;
    }).join('')}
    <td class="row-actions"><button class="more" data-action="${index}" aria-label="Edit row">•••</button></td>
  </tr>`;
}

function tablePage() {
  const headings = columns[current];
  return `${heading()}
    <section class="table-card">
      <div class="table-controls">
        <input class="table-search" id="tableSearch" placeholder="⌕  Search…" aria-label="Search ${pages[current][0]}" />
        <button class="primary-button" id="addButton">＋ Add New</button>
      </div>
      <table class="data-table">
        <thead><tr>${headings.map(label => `<th>${label}</th>`).join('')}<th class="row-actions"></th></tr></thead>
        <tbody id="tableBody">${data[current].map(rowHTML).join('')}</tbody>
      </table>
      <div class="empty-state" id="emptyState" hidden>No matching records found.</div>
    </section>`;
}

function reports() {
  return `${heading()}
    <div class="stats">
      ${stat('Room Utilization', '78%', 'Average weekly utilization')}
      ${stat('Faculty Load', '82%', 'Average assigned workload')}
      ${stat('Conflict Rate', '6.2%', 'This academic period', true)}
      ${stat('Classes Scheduled', '48', 'Current term')}
    </div>
    <div class="dashboard-grid">
      <section class="panel chart-panel">
        <h2>Weekly Class Distribution</h2>
        <div class="chart-layout">
          <div class="donut"><div class="donut-label"><strong>48</strong><span>Classes</span></div></div>
          <div class="legend">
            <span>Computer Science 22%</span><span>Mathematics 18%</span>
            <span>English 16%</span><span>Science 12%</span><span>Others 32%</span>
          </div>
        </div>
      </section>
      <section class="panel chart-panel">
        <h2>Conflict Trend</h2>
        <div class="trend">
          <svg viewBox="0 0 430 190" preserveAspectRatio="none">
            <polyline points="10,150 85,100 145,42 205,150 270,100 330,42 400,150" />
            ${[[10, 150], [85, 100], [145, 42], [205, 150], [270, 100], [330, 42], [400, 150]]
              .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/>`).join('')}
          </svg>
        </div>
        <div class="trend-labels"><span>Sep 22</span><span>Sep 24</span><span>Sep 26</span><span>Sep 28</span></div>
      </section>
    </div>
    <section class="panel report-panel">
      <h2>Reports</h2>
      <div class="report-actions">
        ${['Generate Schedule Report', 'Conflict Report', 'Faculty Workload', 'Room Utilization']
          .map(name => `<button class="report-button" data-report="${name}">${name}</button>`).join('')}
      </div>
    </section>`;
}

function settings() {
  const items = [
    ['Account Settings', 'Profile information, password, and administrator details'],
    ['Scheduling Rules', 'Time slots, room capacity rules, faculty availability, and constraints'],
    ['Notifications', 'Conflict alerts, schedule updates, and system notifications'],
    ['AI Assistant', 'Recommendations, optimization settings, and assistant permissions'],
    ['System Preferences', 'Theme, language, date format, and backup settings']
  ];

  return `${heading()}
    <div class="setting-list">
      ${items.map(([title, description], index) => `<button class="setting-card" data-setting="${index}">
        <span><strong>${title}</strong><small>${description}</small></span><span class="chevron">›</span>
      </button>`).join('')}
    </div>
    <div class="system-status"><strong>System Status</strong><span class="online">All services online</span></div>`;
}

function render() {
  nav();
  $('#view').innerHTML = current === 'dashboard' ? dashboard()
    : current === 'reports' ? reports()
    : current === 'settings' ? settings()
    : tablePage();
  bindView();
}

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function bindView() {
  const search = $('#tableSearch');

  if (search) {
    search.addEventListener('input', () => {
      const query = search.value.toLowerCase();
      let visible = 0;

      $('#tableBody').querySelectorAll('tr').forEach(row => {
        const matches = row.textContent.toLowerCase().includes(query);
        row.hidden = !matches;
        if (matches) visible++;
      });

      $('#emptyState').hidden = visible !== 0;
    });
  }

  const addButton = $('#addButton');
  if (addButton) addButton.onclick = () => openModal();

  document.querySelectorAll('.more').forEach(button => {
    button.onclick = () => openModal(Number(button.dataset.action));
  });

  document.querySelectorAll('[data-report]').forEach(button => {
    button.onclick = () => downloadReport(button.dataset.report);
  });

  document.querySelectorAll('[data-setting]').forEach(button => {
    button.onclick = () => openSetting(Number(button.dataset.setting));
  });
}

function openModal(index) {
  const headings = columns[current];
  const row = index === undefined ? null : data[current][index];
  const fields = headings.slice(0, -1);
  const statusOptions = current === 'schedule' ? ['Published', 'Draft', 'Conflict']
    : current === 'conflicts' ? ['Resolve', 'Review', 'Resolved']
    : current === 'rooms' ? ['Available', 'Occupied', 'Conflict']
    : ['Active', 'Inactive'];

  $('#modalRoot').innerHTML = `<div class="modal-backdrop" id="backdrop">
    <form class="modal" id="editForm">
      <div class="modal-head">
        <h2>${row ? 'Edit' : 'Add'} ${current === 'schedule' ? 'Class'
          : current === 'conflicts' ? 'Conflict'
          : current.slice(0, -1).replace(/^./, char => char.toUpperCase())}</h2>
        <button type="button" class="close" id="closeModal" aria-label="Close">×</button>
      </div>
      <div class="form-grid">
        ${fields.map((label, index) => `<div class="field ${index === 0 ? 'full' : ''}">
          <label for="f${index}">${label}</label>
          <input id="f${index}" name="f${index}" value="${esc(row?.[index] || '')}"
            placeholder="Enter ${label.toLowerCase()}" required />
        </div>`).join('')}
        <div class="field full">
          <label for="f${fields.length}">${headings.at(-1)}</label>
          <select id="f${fields.length}" name="f${fields.length}">
            ${statusOptions.map(value => `<option ${row?.at(-1) === value ? 'selected' : ''}>${value}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="modal-actions">
        <button type="button" class="secondary-button" id="cancelModal">Cancel</button>
        <button class="primary-button" type="submit">Save changes</button>
      </div>
    </form>
  </div>`;

  const close = () => $('#modalRoot').innerHTML = '';
  $('#closeModal').onclick = $('#cancelModal').onclick = close;

  $('#backdrop').onclick = event => {
    if (event.target.id === 'backdrop') close();
  };

  $('#editForm').onsubmit = event => {
    event.preventDefault();
    const values = [...new FormData(event.currentTarget).values()];

    if (row) data[current][index] = values;
    else data[current].unshift(values);

    close();
    render();
    showToast(row ? 'Changes saved' : 'Record added');
  };
}

const settingFields = [
  ['Full name', 'Email', 'Role'],
  ['Class start time', 'Class end time', 'Minimum break (minutes)', 'Default room capacity'],
  ['Conflict alerts', 'Schedule updates', 'Weekly summary'],
  ['Enable recommendations', 'Auto conflict detection'],
  ['Theme', 'Language', 'Date format']
];

function openSetting(index) {
  const fields = settingFields[index];
  const titles = ['Account Settings', 'Scheduling Rules', 'Notifications', 'AI Assistant', 'System Preferences'];

  $('#modalRoot').innerHTML = `<div class="modal-backdrop" id="backdrop">
    <form class="modal" id="settingForm">
      <div class="modal-head">
        <h2>${titles[index]}</h2>
        <button type="button" class="close" id="closeModal">×</button>
      </div>
      <div class="form-grid">
        ${fields.map((label, fieldIndex) => `<div class="field ${fields.length < 3 ? 'full' : ''}">
          <label>${label}</label>
          ${index === 2 || index === 3
            ? '<select><option>Enabled</option><option>Disabled</option></select>'
            : index === 4 && fieldIndex === 0
              ? '<select><option>Light</option><option>Dark</option></select>'
              : `<input value="${index === 0 && fieldIndex === 0 ? 'John Emmanuel Valim'
                : index === 0 && fieldIndex === 1 ? 'admin@celtech.edu'
                : index === 0 ? 'Administrator' : ''}" placeholder="${label}" />`}
        </div>`).join('')}
      </div>
      <div class="modal-actions">
        <button type="button" class="secondary-button" id="cancelModal">Cancel</button>
        <button class="primary-button">Save settings</button>
      </div>
    </form>
  </div>`;

  const close = () => $('#modalRoot').innerHTML = '';
  $('#closeModal').onclick = $('#cancelModal').onclick = close;

  $('#backdrop').onclick = event => {
    if (event.target.id === 'backdrop') close();
  };

  $('#settingForm').onsubmit = event => {
    event.preventDefault();
    close();
    showToast('Settings saved');
  };
}

function downloadReport(name) {
  const content = `${name}\nGenerated: ${new Date().toLocaleString()}\n\n${data.schedule.map(row => row.join('\t')).join('\n')}`;
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([content], { type: 'text/plain' }));
  link.download = name.toLowerCase().replaceAll(' ', '-') + '.txt';
  link.click();
  URL.revokeObjectURL(link.href);
  showToast(`${name} downloaded`);
}

document.addEventListener('click', event => {
  const link = event.target.closest('[data-page]');
  if (!link) return;

  event.preventDefault();
  current = link.dataset.page;
  location.hash = current;
  render();
  document.querySelector('.sidebar').classList.remove('open');
});

window.addEventListener('hashchange', () => {
  const page = location.hash.slice(1);
  if (pages[page]) {
    current = page;
    render();
  }
});

$('#globalSearch').addEventListener('input', event => {
  const query = event.target.value.trim().toLowerCase();
  if (!query) return;

  const match = Object.keys(pages).find(key =>
    data[key]?.some(row => row.join(' ').toLowerCase().includes(query))
  );

  if (match && current !== match) {
    current = match;
    render();
    $('#tableSearch').value = query;
    $('#tableSearch').dispatchEvent(new Event('input'));
  }
});

$('#mobileMenu').onclick = () => document.querySelector('.sidebar').classList.toggle('open');

const initialPage = location.hash.slice(1);
if (pages[initialPage]) current = initialPage;
render();