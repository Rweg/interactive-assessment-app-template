// Interactive Assessment Application
// Main application logic

class AssessmentApp {
    constructor() {
        this.criteria = Storage.get('criteria') || [];
        this.candidates = Storage.get('candidates') || [];
        this.init();
    }

    init() {
        this.render();
    }

    render() {
        this.renderCriteria();
        this.renderCandidates();
        this.renderResults();
    }

    renderCriteria() {
        const container = document.getElementById('criteria-list');
        if (this.criteria.length === 0) {
            container.innerHTML = '<p>No criteria added yet. Click "+ Add Criterion" to start.</p>';
            return;
        }

        container.innerHTML = this.criteria.map((criterion, index) => `
            <div class="item">
                <div>
                    <strong>${criterion.name}</strong>
                    <span>(Weight: ${criterion.weight * 100}%, Max: ${criterion.maxScore})</span>
                </div>
                <button class="btn-danger" onclick="app.removeCriterion(${index})">×</button>
            </div>
        `).join('');
    }

    renderCandidates() {
        const container = document.getElementById('candidates-list');
        if (this.candidates.length === 0) {
            container.innerHTML = '<p>No candidates added yet. Click "+ Add Candidate" to start.</p>';
            return;
        }

        container.innerHTML = this.candidates.map((candidate, index) => `
            <div class="item">
                <div>
                    <strong>${candidate.name}</strong>
                    <span>(${candidate.email || 'No email'})</span>
                </div>
                <button class="btn-danger" onclick="app.removeCandidate(${index})">×</button>
            </div>
        `).join('');
    }

    renderResults() {
        const container = document.getElementById('results');
        if (this.candidates.length === 0 || this.criteria.length === 0) {
            container.innerHTML = '<p>Add criteria and candidates to see results.</p>';
            return;
        }

        // Calculate scores for demonstration
        const results = this.candidates.map(candidate => ({
            ...candidate,
            score: Math.round(Math.random() * 100) // Random score for template
        })).sort((a, b) => b.score - a.score);

        container.innerHTML = `
            <table style="width: 100%; border-collapse: collapse;">
                <thead>
                    <tr style="background-color: var(--light-bg);">
                        <th style="padding: 10px; text-align: left;">Rank</th>
                        <th style="padding: 10px; text-align: left;">Name</th>
                        <th style="padding: 10px; text-align: right;">Score</th>
                    </tr>
                </thead>
                <tbody>
                    ${results.map((result, index) => `
                        <tr>
                            <td style="padding: 10px;">${index + 1}</td>
                            <td style="padding: 10px;">${result.name}</td>
                            <td style="padding: 10px; text-align: right; font-weight: bold;">${result.score}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    addCriterion(criterion) {
        this.criteria.push(criterion);
        Storage.set('criteria', this.criteria);
        this.render();
    }

    removeCriterion(index) {
        this.criteria.splice(index, 1);
        Storage.set('criteria', this.criteria);
        this.render();
    }

    addCandidate(candidate) {
        this.candidates.push(candidate);
        Storage.set('candidates', this.candidates);
        this.render();
    }

    removeCandidate(index) {
        this.candidates.splice(index, 1);
        Storage.set('candidates', this.candidates);
        this.render();
    }

    export() {
        const data = {
            criteria: this.criteria,
            candidates: this.candidates,
            exported: new Date().toISOString()
        };
        downloadJSON(data, 'assessment-data.json');
    }
}

// Helper functions for UI interactions
function addCriterion() {
    const name = prompt('Criterion name:');
    if (!name) return;

    const weight = parseFloat(prompt('Weight (0-1, e.g., 0.3 for 30%):'));
    if (isNaN(weight)) return;

    const maxScore = parseInt(prompt('Maximum score (e.g., 100):'));
    if (isNaN(maxScore)) return;

    app.addCriterion({
        id: Date.now().toString(),
        name,
        weight,
        maxScore
    });
}

function addCandidate() {
    const name = prompt('Candidate name:');
    if (!name) return;

    const email = prompt('Email (optional):');

    app.addCandidate({
        id: Date.now().toString(),
        name,
        email
    });
}

function exportData() {
    app.export();
}

// Initialize app
const app = new AssessmentApp();

