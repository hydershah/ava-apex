// AVA APEX - Compliance Officer Assessment Tool
// Version 1.0 - Internal Use

// ============================================
// DATA STORE
// ============================================

const AppState = {
    currentUser: null,
    currentProject: null,
    currentRulebook: null,
    currentWorkspace: 'regulatory',
    projects: [],
    aiPanelOpen: false
};

// Sample Rulebook Data Structure
const RulebookTemplates = {
    'vara-a': {
        name: 'VARA Rulebook A - Company',
        shortName: 'VARA-A',
        requirements: [
            { id: 'A1.1', text: 'The VASP shall maintain a registered office in the UAE', type: 'action', status: 'not-started' },
            { id: 'A1.2', text: 'The VASP shall appoint a Senior Executive Officer responsible for day-to-day operations', type: 'action', status: 'not-started' },
            { id: 'A1.3', text: 'The VASP shall establish and maintain corporate governance framework', type: 'policy', status: 'not-started' },
            { id: 'A2.1', text: 'The Board shall comprise at least 3 members with relevant expertise', type: 'business-decision', status: 'not-started' },
            { id: 'A2.2', text: 'The VASP shall maintain minimum capital requirements as prescribed', type: 'technical', status: 'not-started' },
            { id: 'A3.1', text: 'The VASP shall maintain adequate professional indemnity insurance', type: 'action', status: 'not-started' },
            { id: 'A3.2', text: 'The VASP shall submit annual audited financial statements', type: 'documentation', status: 'not-started' },
        ]
    },
    'vara-b': {
        name: 'VARA Rulebook B - Technology',
        shortName: 'VARA-B',
        requirements: [
            { id: 'B1.1', text: 'The VASP shall implement robust cybersecurity framework', type: 'technical', status: 'not-started' },
            { id: 'B1.2', text: 'The VASP shall conduct annual penetration testing by qualified third party', type: 'action', status: 'not-started' },
            { id: 'B1.3', text: 'The VASP shall maintain incident response procedures', type: 'policy', status: 'not-started' },
            { id: 'B2.1', text: 'The VASP shall implement multi-factor authentication for all users', type: 'technical', status: 'not-started' },
            { id: 'B2.2', text: 'The VASP shall encrypt all data at rest and in transit', type: 'technical', status: 'not-started' },
            { id: 'B3.1', text: 'The VASP shall maintain business continuity and disaster recovery plans', type: 'policy', status: 'not-started' },
            { id: 'B3.2', text: 'The VASP shall conduct regular backup testing', type: 'action', status: 'not-started' },
        ]
    },
    'vara-c': {
        name: 'VARA Rulebook C - Compliance',
        shortName: 'VARA-C',
        requirements: [
            { id: 'C1.1', text: 'The VASP shall appoint a qualified Compliance Officer', type: 'action', status: 'not-started' },
            { id: 'C1.2', text: 'The VASP shall establish AML/CFT compliance program', type: 'policy', status: 'not-started' },
            { id: 'C1.3', text: 'The VASP shall implement KYC procedures for all clients', type: 'policy', status: 'not-started' },
            { id: 'C2.1', text: 'The VASP shall conduct ongoing transaction monitoring', type: 'technical', status: 'not-started' },
            { id: 'C2.2', text: 'The VASP shall file Suspicious Activity Reports as required', type: 'action', status: 'not-started' },
            { id: 'C3.1', text: 'The VASP shall maintain sanctions screening procedures', type: 'policy', status: 'not-started' },
            { id: 'C3.2', text: 'The VASP shall conduct annual compliance risk assessment', type: 'action', status: 'not-started' },
        ]
    },
    'vara-d': {
        name: 'VARA Rulebook D - Market Conduct',
        shortName: 'VARA-D',
        requirements: [
            { id: 'D1.1', text: 'The VASP shall treat customers fairly and transparently', type: 'policy', status: 'not-started' },
            { id: 'D1.2', text: 'The VASP shall provide clear and accurate marketing materials', type: 'documentation', status: 'not-started' },
            { id: 'D1.3', text: 'The VASP shall disclose all fees and charges to customers', type: 'action', status: 'not-started' },
            { id: 'D2.1', text: 'The VASP shall maintain fair order execution policies', type: 'policy', status: 'not-started' },
            { id: 'D2.2', text: 'The VASP shall implement market abuse detection systems', type: 'technical', status: 'not-started' },
            { id: 'D3.1', text: 'The VASP shall handle customer complaints within prescribed timeframes', type: 'action', status: 'not-started' },
        ]
    },
    'broker-dealer': {
        name: 'Activity: Broker-Dealer',
        shortName: 'BD',
        requirements: [
            { id: 'BD1.1', text: 'The Broker-Dealer shall maintain segregated client accounts', type: 'technical', status: 'not-started' },
            { id: 'BD1.2', text: 'The Broker-Dealer shall provide best execution for client orders', type: 'policy', status: 'not-started' },
            { id: 'BD1.3', text: 'The Broker-Dealer shall maintain adequate liquidity reserves', type: 'action', status: 'not-started' },
            { id: 'BD2.1', text: 'The Broker-Dealer shall disclose conflicts of interest', type: 'documentation', status: 'not-started' },
            { id: 'BD2.2', text: 'The Broker-Dealer shall maintain trade records for 10 years', type: 'technical', status: 'not-started' },
        ]
    },
    'exchange': {
        name: 'Activity: Exchange',
        shortName: 'EX',
        requirements: [
            { id: 'EX1.1', text: 'The Exchange shall maintain fair and orderly markets', type: 'policy', status: 'not-started' },
            { id: 'EX1.2', text: 'The Exchange shall implement listing standards for virtual assets', type: 'policy', status: 'not-started' },
            { id: 'EX1.3', text: 'The Exchange shall provide transparent pricing information', type: 'technical', status: 'not-started' },
            { id: 'EX2.1', text: 'The Exchange shall implement circuit breakers for extreme volatility', type: 'technical', status: 'not-started' },
            { id: 'EX2.2', text: 'The Exchange shall maintain minimum system uptime of 99.9%', type: 'technical', status: 'not-started' },
        ]
    },
    'custody': {
        name: 'Activity: Custody Services',
        shortName: 'CUS',
        requirements: [
            { id: 'CUS1.1', text: 'The Custodian shall maintain secure cold storage for majority of assets', type: 'technical', status: 'not-started' },
            { id: 'CUS1.2', text: 'The Custodian shall implement multi-signature controls', type: 'technical', status: 'not-started' },
            { id: 'CUS1.3', text: 'The Custodian shall maintain proof of reserves', type: 'documentation', status: 'not-started' },
            { id: 'CUS2.1', text: 'The Custodian shall provide periodic statements to clients', type: 'action', status: 'not-started' },
            { id: 'CUS2.2', text: 'The Custodian shall maintain insurance coverage for digital assets', type: 'action', status: 'not-started' },
        ]
    }
};

// ============================================
// UTILITY FUNCTIONS
// ============================================

function generateId() {
    return 'id_' + Math.random().toString(36).substr(2, 9);
}

function saveToLocalStorage() {
    localStorage.setItem('avaApex', JSON.stringify({
        projects: AppState.projects,
        currentUser: AppState.currentUser
    }));
}

function loadFromLocalStorage() {
    const data = localStorage.getItem('avaApex');
    if (data) {
        const parsed = JSON.parse(data);
        AppState.projects = parsed.projects || [];
        AppState.currentUser = parsed.currentUser || null;
    }
}

function getStatusColor(status) {
    switch (status) {
        case 'compliant': return 'bg-ava-success';
        case 'in-progress': return 'bg-ava-warning';
        case 'non-compliant': return 'bg-ava-danger';
        case 'not-applicable': return 'bg-gray-500';
        default: return 'bg-ava-muted';
    }
}

function getStatusText(status) {
    switch (status) {
        case 'compliant': return 'Compliant';
        case 'in-progress': return 'In Progress';
        case 'non-compliant': return 'Non-Compliant';
        case 'not-applicable': return 'N/A';
        default: return 'Not Started';
    }
}

function getTypeText(type) {
    switch (type) {
        case 'action': return 'Action';
        case 'business-decision': return 'Business Decision';
        case 'policy': return 'Policy Required';
        case 'technical': return 'Technical Control';
        case 'documentation': return 'Documentation';
        default: return type;
    }
}

// ============================================
// AUTH FUNCTIONS
// ============================================

function login(email) {
    AppState.currentUser = { email: email, name: email.split('@')[0] };
    document.getElementById('loginScreen').classList.add('hidden');
    document.getElementById('mainApp').classList.remove('hidden');
    document.getElementById('userDisplay').textContent = AppState.currentUser.name;
    saveToLocalStorage();
    renderProjects();
}

function logout() {
    AppState.currentUser = null;
    AppState.currentProject = null;
    AppState.currentRulebook = null;
    document.getElementById('mainApp').classList.add('hidden');
    document.getElementById('loginScreen').classList.remove('hidden');
    saveToLocalStorage();
}

// ============================================
// WORKSPACE FUNCTIONS
// ============================================

function switchWorkspace(workspace) {
    AppState.currentWorkspace = workspace;

    // Update buttons
    document.querySelectorAll('.workspace-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.getElementById(`ws-${workspace}`).classList.add('active');

    // Show/hide workspaces
    document.getElementById('workspace-regulatory').classList.add('hidden');
    document.getElementById('workspace-dashboards').classList.add('hidden');
    document.getElementById(`workspace-${workspace === 'regulatory' ? 'regulatory' : 'dashboards'}`).classList.remove('hidden');

    if (workspace === 'dashboards') {
        renderDashboard();
    }
}

// ============================================
// PROJECT FUNCTIONS
// ============================================

function openCreateProjectModal() {
    document.getElementById('createProjectModal').classList.remove('hidden');
}

function closeCreateProjectModal() {
    document.getElementById('createProjectModal').classList.add('hidden');
    document.getElementById('createProjectForm').reset();
}

function createProject(name, description, rulebooks, enableDocTracker) {
    const project = {
        id: generateId(),
        name: name,
        description: description,
        createdAt: new Date().toISOString(),
        enableDocTracker: enableDocTracker,
        documents: [],
        rulebooks: {}
    };

    // Initialize rulebooks with requirements
    rulebooks.forEach(rb => {
        const template = RulebookTemplates[rb];
        if (template) {
            project.rulebooks[rb] = {
                name: template.name,
                shortName: template.shortName,
                requirements: template.requirements.map(req => ({
                    ...req,
                    evidence: '',
                    tasks: '',
                    infoReq: ''
                }))
            };
        }
    });

    AppState.projects.push(project);
    saveToLocalStorage();
    renderProjects();
    selectProject(project.id);
    closeCreateProjectModal();
}

function selectProject(projectId) {
    const project = AppState.projects.find(p => p.id === projectId);
    if (!project) return;

    AppState.currentProject = project;
    AppState.currentRulebook = null;

    // Update UI
    document.getElementById('emptyState').classList.add('hidden');
    document.getElementById('projectContent').classList.remove('hidden');
    document.getElementById('projectTitle').textContent = project.name;
    document.getElementById('projectDescription').textContent = project.description || 'No description';

    // Show rulebooks section
    document.getElementById('rulebooksSection').classList.remove('hidden');
    renderRulebooks();

    // Show doc tracker if enabled
    if (project.enableDocTracker) {
        document.getElementById('docTrackerSection').classList.remove('hidden');
        renderDocTracker();
    } else {
        document.getElementById('docTrackerSection').classList.add('hidden');
    }

    // Update project list highlighting
    renderProjects();

    // Select first rulebook by default
    const rulebookKeys = Object.keys(project.rulebooks);
    if (rulebookKeys.length > 0) {
        selectRulebook(rulebookKeys[0]);
    }

    // Update dashboard if in dashboard view
    if (AppState.currentWorkspace === 'dashboards') {
        renderDashboard();
    }
}

function renderProjects() {
    const container = document.getElementById('projectsList');

    if (AppState.projects.length === 0) {
        container.innerHTML = `
            <p class="text-sm text-ava-muted py-2">No projects yet</p>
        `;
        return;
    }

    container.innerHTML = AppState.projects.map(project => `
        <button onclick="selectProject('${project.id}')"
            class="w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center gap-3 ${AppState.currentProject?.id === project.id ? 'bg-ava-accent/20 text-ava-accent' : 'hover:bg-ava-card'}">
            <i class="fas fa-folder${AppState.currentProject?.id === project.id ? '-open' : ''} text-sm"></i>
            <span class="truncate text-sm">${project.name}</span>
        </button>
    `).join('');
}

// ============================================
// RULEBOOK FUNCTIONS
// ============================================

function renderRulebooks() {
    if (!AppState.currentProject) return;

    const container = document.getElementById('rulebooksList');
    const rulebooks = AppState.currentProject.rulebooks;

    container.innerHTML = Object.entries(rulebooks).map(([key, rb]) => {
        const progress = calculateRulebookProgress(rb);
        return `
            <button onclick="selectRulebook('${key}')"
                class="w-full text-left px-3 py-2 rounded-lg transition-colors ${AppState.currentRulebook === key ? 'bg-ava-accent/20 text-ava-accent' : 'hover:bg-ava-card'}">
                <div class="flex items-center justify-between">
                    <span class="text-sm truncate">${rb.shortName}</span>
                    <span class="text-xs ${progress === 100 ? 'text-ava-success' : 'text-ava-muted'}">${progress}%</span>
                </div>
                <div class="w-full h-1 bg-ava-dark rounded-full mt-1 overflow-hidden">
                    <div class="h-full bg-gradient-to-r from-ava-accent to-purple-600 transition-all" style="width: ${progress}%"></div>
                </div>
            </button>
        `;
    }).join('');
}

function selectRulebook(rulebookKey) {
    if (!AppState.currentProject) return;

    AppState.currentRulebook = rulebookKey;
    const rulebook = AppState.currentProject.rulebooks[rulebookKey];

    // Update title and progress
    document.getElementById('rulebookTitle').textContent = rulebook.name;
    const progress = calculateRulebookProgress(rulebook);
    document.getElementById('rulebookProgress').style.width = `${progress}%`;
    document.getElementById('rulebookProgressText').textContent = `${progress}%`;

    // Render table
    renderRulebookTable(rulebook);

    // Update sidebar highlighting
    renderRulebooks();
}

function calculateRulebookProgress(rulebook) {
    if (!rulebook.requirements || rulebook.requirements.length === 0) return 0;
    const completed = rulebook.requirements.filter(r =>
        r.status === 'compliant' || r.status === 'not-applicable'
    ).length;
    return Math.round((completed / rulebook.requirements.length) * 100);
}

function renderRulebookTable(rulebook) {
    const container = document.getElementById('rulebookTable');

    container.innerHTML = rulebook.requirements.map((req, index) => `
        <tr class="hover:bg-ava-darker/50 transition-colors">
            <td class="px-4 py-3 text-sm font-mono text-ava-accent">${req.id}</td>
            <td class="px-4 py-3 text-sm max-w-md">
                <p class="line-clamp-2">${req.text}</p>
            </td>
            <td class="px-4 py-3">
                <span class="text-xs px-2 py-1 rounded-full bg-ava-card border border-ava-border">${getTypeText(req.type)}</span>
            </td>
            <td class="px-4 py-3">
                <span class="inline-flex items-center gap-1.5">
                    <span class="w-2 h-2 rounded-full ${getStatusColor(req.status)}"></span>
                    <span class="text-sm">${getStatusText(req.status)}</span>
                </span>
            </td>
            <td class="px-4 py-3 text-sm text-ava-muted">
                ${req.evidence ? '<i class="fas fa-check-circle text-ava-success"></i>' : '<i class="fas fa-minus-circle"></i>'}
            </td>
            <td class="px-4 py-3 text-sm text-ava-muted">
                ${req.tasks ? '<i class="fas fa-tasks text-ava-warning"></i>' : '-'}
            </td>
            <td class="px-4 py-3">
                <button onclick="openRequirementModal('${AppState.currentRulebook}', ${index})"
                    class="px-3 py-1 text-sm bg-ava-card hover:bg-ava-border rounded-lg transition-colors">
                    Edit
                </button>
            </td>
        </tr>
    `).join('');
}

// ============================================
// REQUIREMENT MODAL FUNCTIONS
// ============================================

function openRequirementModal(rulebookKey, reqIndex) {
    const rulebook = AppState.currentProject.rulebooks[rulebookKey];
    const req = rulebook.requirements[reqIndex];

    document.getElementById('reqModalTitle').textContent = `Requirement ${req.id}`;
    document.getElementById('reqText').textContent = req.text;
    document.getElementById('reqType').value = req.type;
    document.getElementById('reqStatus').value = req.status;
    document.getElementById('reqEvidence').value = req.evidence || '';
    document.getElementById('reqTasks').value = req.tasks || '';
    document.getElementById('reqInfoReq').value = req.infoReq || '';
    document.getElementById('reqId').value = `${rulebookKey}:${reqIndex}`;

    document.getElementById('requirementModal').classList.remove('hidden');
}

function closeRequirementModal() {
    document.getElementById('requirementModal').classList.add('hidden');
}

function saveRequirement(rulebookKey, reqIndex, data) {
    const rulebook = AppState.currentProject.rulebooks[rulebookKey];
    rulebook.requirements[reqIndex] = {
        ...rulebook.requirements[reqIndex],
        ...data
    };
    saveToLocalStorage();
    selectRulebook(rulebookKey);
    closeRequirementModal();
}

// ============================================
// DOCUMENT TRACKER FUNCTIONS
// ============================================

function openAddDocModal() {
    document.getElementById('addDocModal').classList.remove('hidden');
}

function closeAddDocModal() {
    document.getElementById('addDocModal').classList.add('hidden');
    document.getElementById('addDocForm').reset();
}

function addDocument(name, type, status) {
    if (!AppState.currentProject) return;

    AppState.currentProject.documents.push({
        id: generateId(),
        name: name,
        type: type,
        status: status,
        createdAt: new Date().toISOString()
    });

    saveToLocalStorage();
    renderDocTracker();
    closeAddDocModal();
}

function renderDocTracker() {
    if (!AppState.currentProject) return;

    const container = document.getElementById('docTrackerList');
    const docs = AppState.currentProject.documents;

    if (docs.length === 0) {
        container.innerHTML = '<p class="text-sm text-ava-muted py-2">No documents yet</p>';
        return;
    }

    container.innerHTML = docs.map(doc => `
        <div class="flex items-center justify-between px-3 py-2 bg-ava-card rounded-lg">
            <div class="flex items-center gap-2">
                <i class="fas fa-file-alt text-ava-muted"></i>
                <span class="text-sm truncate">${doc.name}</span>
            </div>
            <span class="w-2 h-2 rounded-full ${
                doc.status === 'approved' ? 'bg-ava-success' :
                doc.status === 'review' ? 'bg-ava-warning' :
                doc.status === 'drafting' ? 'bg-ava-accent' : 'bg-ava-muted'
            }"></span>
        </div>
    `).join('');
}

// ============================================
// DASHBOARD FUNCTIONS
// ============================================

function renderDashboard() {
    if (!AppState.currentProject) {
        document.getElementById('dashboardEmpty').classList.remove('hidden');
        document.getElementById('dashboardGrid').classList.add('hidden');
        return;
    }

    document.getElementById('dashboardEmpty').classList.add('hidden');
    document.getElementById('dashboardGrid').classList.remove('hidden');

    const stats = calculateProjectStats();

    // Update summary cards
    document.getElementById('totalRequirements').textContent = stats.total;
    document.getElementById('compliantCount').textContent = stats.compliant;
    document.getElementById('inProgressCount').textContent = stats.inProgress;
    document.getElementById('nonCompliantCount').textContent = stats.nonCompliant;

    // Update progress circle
    const progressPercent = stats.total > 0 ? Math.round((stats.compliant / stats.total) * 100) : 0;
    const circumference = 2 * Math.PI * 70;
    const offset = circumference - (progressPercent / 100) * circumference;
    document.getElementById('progressCircle').style.strokeDashoffset = offset;
    document.getElementById('overallProgress').textContent = `${progressPercent}%`;

    // Render rulebook bars
    renderRulebookBars();

    // Render tasks and info requirements
    renderTasksList();
    renderInfoReqList();
}

function calculateProjectStats() {
    if (!AppState.currentProject) return { total: 0, compliant: 0, inProgress: 0, nonCompliant: 0 };

    let total = 0, compliant = 0, inProgress = 0, nonCompliant = 0;

    Object.values(AppState.currentProject.rulebooks).forEach(rb => {
        rb.requirements.forEach(req => {
            total++;
            if (req.status === 'compliant' || req.status === 'not-applicable') compliant++;
            else if (req.status === 'in-progress') inProgress++;
            else if (req.status === 'non-compliant') nonCompliant++;
        });
    });

    return { total, compliant, inProgress, nonCompliant };
}

function renderRulebookBars() {
    if (!AppState.currentProject) return;

    const container = document.getElementById('rulebookBars');

    container.innerHTML = Object.entries(AppState.currentProject.rulebooks).map(([key, rb]) => {
        const total = rb.requirements.length;
        const compliant = rb.requirements.filter(r => r.status === 'compliant' || r.status === 'not-applicable').length;
        const inProgress = rb.requirements.filter(r => r.status === 'in-progress').length;
        const nonCompliant = rb.requirements.filter(r => r.status === 'non-compliant').length;

        const compliantWidth = (compliant / total) * 100;
        const inProgressWidth = (inProgress / total) * 100;
        const nonCompliantWidth = (nonCompliant / total) * 100;

        return `
            <div>
                <div class="flex items-center justify-between mb-1">
                    <span class="text-sm">${rb.shortName}</span>
                    <span class="text-xs text-ava-muted">${compliant}/${total}</span>
                </div>
                <div class="h-2 bg-ava-dark rounded-full overflow-hidden flex">
                    <div class="h-full bg-ava-success transition-all" style="width: ${compliantWidth}%"></div>
                    <div class="h-full bg-ava-warning transition-all" style="width: ${inProgressWidth}%"></div>
                    <div class="h-full bg-ava-danger transition-all" style="width: ${nonCompliantWidth}%"></div>
                </div>
            </div>
        `;
    }).join('');
}

function renderTasksList() {
    if (!AppState.currentProject) return;

    const container = document.getElementById('tasksList');
    const tasks = [];

    Object.entries(AppState.currentProject.rulebooks).forEach(([key, rb]) => {
        rb.requirements.forEach(req => {
            if (req.tasks) {
                tasks.push({ reqId: req.id, task: req.tasks, rulebook: rb.shortName });
            }
        });
    });

    document.getElementById('openTasksCount').textContent = `${tasks.length} tasks`;

    if (tasks.length === 0) {
        container.innerHTML = '<p class="text-sm text-ava-muted">No open tasks</p>';
        return;
    }

    container.innerHTML = tasks.map(t => `
        <div class="p-3 bg-ava-dark rounded-lg">
            <div class="flex items-center gap-2 mb-1">
                <span class="text-xs font-mono text-ava-accent">${t.reqId}</span>
                <span class="text-xs text-ava-muted">${t.rulebook}</span>
            </div>
            <p class="text-sm">${t.task}</p>
        </div>
    `).join('');
}

function renderInfoReqList() {
    if (!AppState.currentProject) return;

    const container = document.getElementById('infoReqList');
    const infoReqs = [];

    Object.entries(AppState.currentProject.rulebooks).forEach(([key, rb]) => {
        rb.requirements.forEach(req => {
            if (req.infoReq) {
                infoReqs.push({ reqId: req.id, info: req.infoReq, rulebook: rb.shortName });
            }
        });
    });

    document.getElementById('infoReqCount').textContent = `${infoReqs.length} items`;

    if (infoReqs.length === 0) {
        container.innerHTML = '<p class="text-sm text-ava-muted">No info requirements</p>';
        return;
    }

    container.innerHTML = infoReqs.map(i => `
        <div class="p-3 bg-ava-dark rounded-lg">
            <div class="flex items-center gap-2 mb-1">
                <span class="text-xs font-mono text-ava-accent">${i.reqId}</span>
                <span class="text-xs text-ava-muted">${i.rulebook}</span>
            </div>
            <p class="text-sm">${i.info}</p>
        </div>
    `).join('');
}

// ============================================
// EXPORT FUNCTIONS
// ============================================

function exportProject() {
    if (!AppState.currentProject) return;

    const data = JSON.stringify(AppState.currentProject, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${AppState.currentProject.name.replace(/\s+/g, '_')}_export.json`;
    a.click();
    URL.revokeObjectURL(url);
}

function exportDashboardPDF() {
    alert('PDF export functionality will be available in Version 2. For now, use browser print (Ctrl+P) to save as PDF.');
}

function shareDashboardLink() {
    if (!AppState.currentProject) return;

    // In production, this would generate a shareable link
    const shareData = btoa(JSON.stringify({ projectId: AppState.currentProject.id }));
    const mockLink = `${window.location.origin}/share/${shareData}`;

    navigator.clipboard.writeText(mockLink).then(() => {
        alert('Dashboard link copied to clipboard! (Note: Sharing fully functional in V2)');
    });
}

// ============================================
// AI ASSISTANT FUNCTIONS
// ============================================

function toggleAIPanel() {
    AppState.aiPanelOpen = !AppState.aiPanelOpen;
    const panel = document.getElementById('aiPanel');

    if (AppState.aiPanelOpen) {
        panel.classList.remove('translate-x-full');
    } else {
        panel.classList.add('translate-x-full');
    }
}

function addAIMessage(message, isUser = false) {
    const container = document.getElementById('aiMessages');

    const messageHTML = isUser ? `
        <div class="flex gap-3 justify-end">
            <div class="bg-ava-accent/20 border border-ava-accent/30 rounded-xl p-3 text-sm max-w-[80%]">
                ${message}
            </div>
        </div>
    ` : `
        <div class="flex gap-3">
            <div class="w-8 h-8 bg-gradient-to-br from-ava-accent to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <i class="fas fa-robot text-sm"></i>
            </div>
            <div class="bg-ava-card border border-ava-border rounded-xl p-3 text-sm">
                ${message}
            </div>
        </div>
    `;

    container.insertAdjacentHTML('beforeend', messageHTML);
    container.scrollTop = container.scrollHeight;
}

function processAIQuery(query) {
    addAIMessage(query, true);

    // Simple AI responses based on keywords
    let response = '';
    const lowerQuery = query.toLowerCase();

    if (!AppState.currentProject) {
        response = 'Please select a project first to query its compliance data.';
    } else if (lowerQuery.includes('status') || lowerQuery.includes('summary')) {
        const stats = calculateProjectStats();
        response = `<strong>Compliance Summary for ${AppState.currentProject.name}:</strong><br><br>
            • Total Requirements: ${stats.total}<br>
            • Compliant: ${stats.compliant} (${Math.round((stats.compliant/stats.total)*100)}%)<br>
            • In Progress: ${stats.inProgress}<br>
            • Non-Compliant: ${stats.nonCompliant}<br><br>
            ${stats.nonCompliant > 0 ? '⚠️ There are non-compliant items that need attention.' : '✓ No critical compliance gaps detected.'}`;
    } else if (lowerQuery.includes('task') || lowerQuery.includes('priority')) {
        const tasks = [];
        Object.values(AppState.currentProject.rulebooks).forEach(rb => {
            rb.requirements.forEach(req => {
                if (req.tasks) tasks.push(`${req.id}: ${req.tasks}`);
            });
        });
        response = tasks.length > 0
            ? `<strong>Open Tasks (${tasks.length}):</strong><br><br>${tasks.slice(0, 5).map(t => `• ${t}`).join('<br>')}${tasks.length > 5 ? '<br><br>...and ' + (tasks.length - 5) + ' more' : ''}`
            : 'No open tasks found for this project.';
    } else if (lowerQuery.includes('non-compliant') || lowerQuery.includes('gap')) {
        const gaps = [];
        Object.entries(AppState.currentProject.rulebooks).forEach(([key, rb]) => {
            rb.requirements.filter(r => r.status === 'non-compliant').forEach(req => {
                gaps.push(`${req.id}: ${req.text.substring(0, 60)}...`);
            });
        });
        response = gaps.length > 0
            ? `<strong>Non-Compliant Items (${gaps.length}):</strong><br><br>${gaps.map(g => `• ${g}`).join('<br>')}`
            : '✓ No non-compliant items found.';
    } else {
        response = `I can help you with:<br><br>
            • "What's the compliance status?" - Get overall summary<br>
            • "Show me open tasks" - List all pending tasks<br>
            • "What are the gaps?" - Find non-compliant items<br>
            • "Priority items" - See high-priority actions<br><br>
            Try asking one of these questions!`;
    }

    setTimeout(() => addAIMessage(response), 500);
}

// ============================================
// EVENT LISTENERS
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    loadFromLocalStorage();

    // Check if already logged in
    if (AppState.currentUser) {
        document.getElementById('loginScreen').classList.add('hidden');
        document.getElementById('mainApp').classList.remove('hidden');
        document.getElementById('userDisplay').textContent = AppState.currentUser.name;
        renderProjects();
    }

    // Login form
    document.getElementById('loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        login(email);
    });

    // Create project form
    document.getElementById('createProjectForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('projectName').value;
        const description = document.getElementById('projectDesc').value;
        const enableDocTracker = document.getElementById('enableDocTracker').checked;
        const rulebooks = Array.from(document.querySelectorAll('input[name="rulebooks"]:checked')).map(cb => cb.value);

        if (rulebooks.length === 0) {
            alert('Please select at least one rulebook');
            return;
        }

        createProject(name, description, rulebooks, enableDocTracker);
    });

    // Requirement form
    document.getElementById('requirementForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const [rulebookKey, reqIndex] = document.getElementById('reqId').value.split(':');
        saveRequirement(rulebookKey, parseInt(reqIndex), {
            type: document.getElementById('reqType').value,
            status: document.getElementById('reqStatus').value,
            evidence: document.getElementById('reqEvidence').value,
            tasks: document.getElementById('reqTasks').value,
            infoReq: document.getElementById('reqInfoReq').value
        });
    });

    // Add document form
    document.getElementById('addDocForm').addEventListener('submit', (e) => {
        e.preventDefault();
        addDocument(
            document.getElementById('docName').value,
            document.getElementById('docType').value,
            document.getElementById('docStatus').value
        );
    });

    // AI form
    document.getElementById('aiForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const input = document.getElementById('aiInput');
        const query = input.value.trim();
        if (query) {
            processAIQuery(query);
            input.value = '';
        }
    });

    // Close modals on outside click
    document.getElementById('createProjectModal').addEventListener('click', (e) => {
        if (e.target.id === 'createProjectModal') closeCreateProjectModal();
    });
    document.getElementById('requirementModal').addEventListener('click', (e) => {
        if (e.target.id === 'requirementModal') closeRequirementModal();
    });
    document.getElementById('addDocModal').addEventListener('click', (e) => {
        if (e.target.id === 'addDocModal') closeAddDocModal();
    });
});

// Edit project modal (placeholder for future implementation)
function openEditProjectModal() {
    alert('Edit project functionality will be available in Version 1.1');
}
