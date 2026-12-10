// Change DEMO_MODE to false once Ashley's Spring Boot endpoints are ready.
const DEMO_MODE = false;
const API_BASE = '/api';
const statuses = ['Applied', 'Interview', 'Rejected', 'Hired'];
const sampleJobs = [
    {id: 1, title: 'Junior Web Developer', company: 'North Tech', location: 'Toronto, ON', category: 'Technology', type: 'Full-time', description: 'Help build and maintain websites using HTML, CSS and JavaScript.'},
    {id: 2, title: 'Sales Associate', company: 'Maple Retail', location: 'Mississauga, ON', category: 'Retail', type: 'Part-time', description: 'Assist customers, organize merchandise and support daily store operations.'},
    {id: 3, title: 'Accounting Assistant', company: 'Lakeside Finance', location: 'Toronto, ON', category: 'Business', type: 'Internship', description: 'Support bookkeeping, data entry and preparation of financial reports.'},
    {id: 4, title: 'Medical Office Assistant', company: 'Cedar Health', location: 'Markham, ON', category: 'Healthcare', type: 'Full-time', description: 'Help schedule appointments and maintain patient records.'}
];
let jobs = [];
let applications = [];
const $ = id => document.getElementById(id);

// Local storage is used only for the standalone demo. No actual résumé content is stored.
function readDemo(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
}
function saveDemo() {
    localStorage.setItem('jobPortal.jobs', JSON.stringify(jobs));
    localStorage.setItem('jobPortal.applications', JSON.stringify(applications));
}
async function api(path, method = 'GET', data) {
    const options = {method};
    if (data instanceof FormData) options.body = data;
    else if (data !== undefined) {
        options.headers = {'Content-Type': 'application/json'};
        options.body = JSON.stringify(data);
    }
    const response = await fetch(API_BASE + path, options);
    if (!response.ok) throw new Error('Request failed (' + response.status + '). Check the backend.');
    const body = await response.text();
    return body ? JSON.parse(body) : null;
}
async function loadData() {
    if (DEMO_MODE) {
        jobs = readDemo('jobPortal.jobs', sampleJobs);
        applications = readDemo('jobPortal.applications', []);
    } else {
        [jobs, applications] = await Promise.all([api('/jobs'), api('/applications')]);
    }
    renderAll();
}
function notify(message, error = false) {
    $('notice').textContent = message;
    $('notice').classList.toggle('error', error);
    $('notice').hidden = false;
}
function showPage(page) {
    if (!['jobs', 'applications', 'company', 'admin'].includes(page)) page = 'jobs';
    document.querySelectorAll('.page').forEach(section => section.hidden = section.id !== page);
    document.querySelectorAll('nav button').forEach(button => {
        const active = button.dataset.page === page;
        button.classList.toggle('active', active);
        if (active) button.setAttribute('aria-current', 'page');
        else button.removeAttribute('aria-current');
    });
    $('notice').hidden = true;
    renderAll();
}
// Use textContent for data from forms or the database, rather than inserting raw HTML.
function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
}
function actionButton(text, className, handler) {
    const button = element('button', text, className);
    button.type = 'button';
    button.addEventListener('click', handler);
    return button;
}
function statusBadge(status) { return element('span', status, 'status ' + status.toLowerCase()); }
function cell(row, content) {
    const td = element('td');
    if (content instanceof Node) td.append(content);
    else td.textContent = content ?? '';
    row.append(td);
    return td;
}
function emptyRow(body, count, message) {
    const row = element('tr');
    cell(row, message).colSpan = count;
    body.append(row);
}
function jobTitle(application) {
    return jobs.find(job => String(job.id) === String(application.jobId))?.title || application.jobTitle || 'Removed job';
}
function renderJobs() {
    const title = $('search-title').value.trim().toLowerCase();
    const location = $('search-location').value.trim().toLowerCase();
    const category = $('search-category').value;
    const results = jobs.filter(job => job.title.toLowerCase().includes(title) && job.location.toLowerCase().includes(location) && (!category || job.category === category));
    $('job-count').textContent = results.length + (results.length === 1 ? ' job found' : ' jobs found');
    const list = $('job-list');
    list.replaceChildren();
    if (!results.length) list.append(element('p', 'No jobs match your search.', 'empty'));
    results.forEach(job => {
        const card = element('article', undefined, 'job-card');
        const tags = element('div', undefined, 'tags');
        [job.location, job.category, job.type].forEach(value => tags.append(element('span', value, 'tag')));
        card.append(element('h3', job.title), element('p', job.company, 'company-name'), tags, element('p', job.description), actionButton('Apply now', 'primary', () => openApplication(job)));
        list.append(card);
    });
}
function renderApplications() {
    const body = $('application-list');
    body.replaceChildren();
    const email = $('application-email').value.trim().toLowerCase();
    const results = applications.filter(app => !email || app.email.toLowerCase() === email);
    if (!results.length) emptyRow(body, 4, 'No applications found.');
    results.forEach(app => {
        const row = element('tr');
        cell(row, jobTitle(app)); cell(row, app.applicantName); cell(row, app.resumeFileName); cell(row, statusBadge(app.status));
        body.append(row);
    });
}
function renderAdmin() {
    $('stat-jobs').textContent = jobs.length;
    $('stat-applications').textContent = applications.length;
    $('stat-hired').textContent = applications.filter(app => app.status === 'Hired').length;
    const jobBody = $('admin-jobs');
    const appBody = $('admin-applications');
    jobBody.replaceChildren(); appBody.replaceChildren();
    if (!jobs.length) emptyRow(jobBody, 4, 'No job listings.');
    jobs.forEach(job => {
        const row = element('tr');
        cell(row, job.title); cell(row, job.company); cell(row, job.location);
        const actions = cell(row, '');
        actions.append(actionButton('Edit', 'secondary', () => openEdit(job)), actionButton('Delete', 'danger', () => deleteJob(job)));
        jobBody.append(row);
    });
    if (!applications.length) emptyRow(appBody, 5, 'No applications yet.');
    applications.forEach(app => {
        const row = element('tr');
        cell(row, app.applicantName); cell(row, jobTitle(app)); cell(row, app.resumeFileName);
        const select = element('select');
        select.setAttribute('aria-label', 'Status for ' + app.applicantName);
        statuses.forEach(status => { const option = element('option', status); option.value = status; select.append(option); });
        select.value = app.status;
        cell(row, select);
        cell(row, actionButton('Update', 'secondary', () => updateStatus(app.id, select.value)));
        appBody.append(row);
    });
}
function renderAll() { renderJobs(); renderApplications(); renderAdmin(); }
function openApplication(job) {
    $('apply-form').reset();
    $('apply-form').elements.resume.setCustomValidity('');
    $('apply-form').elements.jobId.value = job.id;
    $('apply-job-title').textContent = job.title + ' at ' + job.company;
    $('apply-dialog').showModal();
}
function openEdit(job) {
    const form = $('edit-form');
    Object.entries(job).forEach(([key, value]) => { if (form.elements.namedItem(key)) form.elements.namedItem(key).value = value; });
    $('edit-dialog').showModal();
}
function formObject(form) { return Object.fromEntries(new FormData(form)); }
function nextId(items) { return Math.max(0, ...items.map(item => Number(item.id) || 0)) + 1; }
async function finish(message) {
    if (DEMO_MODE) saveDemo();
    await loadData();
    notify(message);
}
async function submitApplication(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const file = data.get('resume');
    if (!/\.(pdf|doc|docx)$/i.test(file.name) || file.size > 5 * 1024 * 1024 || !file.size) {
        form.elements.resume.setCustomValidity('Choose a non-empty PDF, DOC or DOCX file up to 5 MB.');
        form.elements.resume.reportValidity();
        return;
    }
    const submit = form.querySelector('[type=submit]'); submit.disabled = true;
    try {
        if (DEMO_MODE) {
            applications.push({id: nextId(applications), jobId: Number(data.get('jobId')), applicantName: data.get('applicantName').trim(), email: data.get('email').trim(), resumeFileName: file.name, status: 'Applied'});
        } else await api('/applications', 'POST', data);
        $('apply-dialog').close(); form.reset();
        showPage('applications');
        $('application-email').value = '';
        await finish('Your application was submitted successfully.');
    } catch (error) { $('apply-dialog').close(); notify(error.message, true); }
    finally { submit.disabled = false; }
}
async function submitJob(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const job = formObject(form);
    try {
        if (DEMO_MODE) jobs.push({...job, id: nextId(jobs)});
        else await api('/jobs', 'POST', job);
        form.reset(); $('search-form').reset(); showPage('jobs');
        await finish('Job listing published successfully.');
    } catch (error) { notify(error.message, true); }
}
async function editJob(event) {
    event.preventDefault();
    const job = formObject(event.currentTarget);
    const id = job.id; delete job.id;
    try {
        if (DEMO_MODE) jobs = jobs.map(item => String(item.id) === id ? {...item, ...job} : item);
        else await api('/jobs/' + encodeURIComponent(id), 'PUT', job);
        $('edit-dialog').close(); await finish('Job listing updated.');
    } catch (error) { $('edit-dialog').close(); notify(error.message, true); }
}
async function deleteJob(job) {
    if (!confirm('Delete the listing for ' + job.title + '?')) return;
    try {
        if (DEMO_MODE) {
            if (applications.some(app => String(app.jobId) === String(job.id))) throw new Error('This listing has applications and cannot be deleted.');
            jobs = jobs.filter(item => item.id !== job.id);
        } else await api('/jobs/' + encodeURIComponent(job.id), 'DELETE');
        await finish('Job listing deleted.');
    } catch (error) { notify(error.message, true); }
}
async function updateStatus(id, status) {
    try {
        if (DEMO_MODE) applications = applications.map(app => app.id === id ? {...app, status} : app);
        else await api('/applications/' + encodeURIComponent(id) + '/status', 'PATCH', {status});
        await finish('Application status updated.');
    } catch (error) { notify(error.message, true); }
}
// Connect buttons and forms to their functions.
document.querySelectorAll('nav button').forEach(button => button.addEventListener('click', () => showPage(button.dataset.page)));
document.querySelector('.logo').addEventListener('click', event => { event.preventDefault(); showPage('jobs'); });
document.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => $(button.dataset.close).close()));
$('search-form').addEventListener('submit', event => { event.preventDefault(); renderJobs(); });
$('clear-search').addEventListener('click', () => { $('search-form').reset(); renderJobs(); });
$('application-email').addEventListener('input', renderApplications);
$('job-form').addEventListener('submit', submitJob);
$('edit-form').addEventListener('submit', editJob);
$('apply-form').addEventListener('submit', submitApplication);
$('apply-form').elements.resume.addEventListener('change', event => event.target.setCustomValidity(''));
$('mode').textContent = DEMO_MODE ? 'Frontend demo • Sample data is stored in this browser.' : 'Connected mode • Spring Boot API';
loadData().catch(error => notify(error.message, true));
