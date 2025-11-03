// Study Goals with LocalStorage

// Initialize goals on page load
document.addEventListener('DOMContentLoaded', function() {
    loadGoals();
    
    const form = document.getElementById('goal-form');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        addGoal();
    });
});

// Get goals from localStorage
function getGoals() {
    const goals = localStorage.getItem('studyGoals');
    return goals ? JSON.parse(goals) : [];
}

// Save goals to localStorage
function saveGoals(goals) {
    localStorage.setItem('studyGoals', JSON.stringify(goals));
}

// Add new goal
function addGoal() {
    const title = document.getElementById('goal-title').value.trim();
    const type = document.getElementById('goal-type').value;

    if (!title) {
        alert('Please enter a goal title');
        return;
    }

    const goals = getGoals();
    const newGoal = {
        id: Date.now(),
        title: title,
        type: type,
        progress: 0
    };

    goals.push(newGoal);
    saveGoals(goals);
    
    // Reset form
    document.getElementById('goal-form').reset();
    
    // Reload display
    loadGoals();
}

// Update goal progress
function updateProgress(id, progress) {
    if (progress < 0 || progress > 100) {
        alert('Progress must be between 0 and 100');
        return;
    }

    const goals = getGoals();
    const goal = goals.find(g => g.id === id);
    
    if (goal) {
        goal.progress = parseInt(progress);
        saveGoals(goals);
        loadGoals();
    }
}

// Delete goal
function deleteGoal(id) {
    if (confirm('Are you sure you want to delete this goal?')) {
        const goals = getGoals();
        const filtered = goals.filter(g => g.id !== id);
        saveGoals(filtered);
        loadGoals();
    }
}

// Load and display goals
function loadGoals() {
    const goals = getGoals();
    const goalsList = document.getElementById('goals-list');
    const message = document.getElementById('goals-message');

    if (goals.length === 0) {
        goalsList.innerHTML = '';
        message.style.display = 'block';
        return;
    }

    message.style.display = 'none';
    goalsList.innerHTML = '';

    goals.forEach(goal => {
        const goalDiv = document.createElement('div');
        goalDiv.className = 'goal-item';
        
        goalDiv.innerHTML = `
            <h3>${goal.title}</h3>
            <p><strong>Type:</strong> ${goal.type} Goal</p>
            <div class="progress-bar-container">
                <div class="progress-bar" style="width: ${goal.progress}%">
                    ${goal.progress}%
                </div>
            </div>
            <div class="progress-input">
                <input type="number" id="progress-${goal.id}" min="0" max="100" 
                       value="${goal.progress}" placeholder="Enter progress (0-100)">
                <button class="btn btn-primary" onclick="updateProgress(${goal.id}, document.getElementById('progress-${goal.id}').value)">
                    Update Progress
                </button>
                <button class="btn btn-danger" onclick="deleteGoal(${goal.id})">Delete</button>
            </div>
        `;
        
        goalsList.appendChild(goalDiv);
    });
}

