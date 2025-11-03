// Task Tracker with LocalStorage

// Initialize tasks on page load
document.addEventListener('DOMContentLoaded', function() {
    loadTasks();
    
    const addBtn = document.getElementById('add-task-btn');
    const taskInput = document.getElementById('task-input');
    
    addBtn.addEventListener('click', addTask);
    
    // Allow Enter key to add task
    taskInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTask();
        }
    });
});

// Get tasks from localStorage
function getTasks() {
    const tasks = localStorage.getItem('studyTasks');
    return tasks ? JSON.parse(tasks) : [];
}

// Save tasks to localStorage
function saveTasks(tasks) {
    localStorage.setItem('studyTasks', JSON.stringify(tasks));
}

// Add new task
function addTask() {
    const taskInput = document.getElementById('task-input');
    const taskText = taskInput.value.trim();

    if (!taskText) {
        alert('Please enter a task');
        return;
    }

    const tasks = getTasks();
    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);
    saveTasks(tasks);
    
    // Clear input
    taskInput.value = '';
    
    // Reload display
    loadTasks();
}

// Toggle task completion
function toggleTask(id) {
    const tasks = getTasks();
    const task = tasks.find(t => t.id === id);
    
    if (task) {
        task.completed = !task.completed;
        saveTasks(tasks);
        loadTasks();
    }
}

// Delete task
function deleteTask(id) {
    if (confirm('Are you sure you want to delete this task?')) {
        const tasks = getTasks();
        const filtered = tasks.filter(t => t.id !== id);
        saveTasks(filtered);
        loadTasks();
    }
}

// Load and display tasks
function loadTasks() {
    const tasks = getTasks();
    const taskList = document.getElementById('task-list');
    const message = document.getElementById('tasks-message');

    if (tasks.length === 0) {
        taskList.innerHTML = '';
        message.style.display = 'block';
        return;
    }

    message.style.display = 'none';
    taskList.innerHTML = '';

    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = 'task-item' + (task.completed ? ' completed' : '');
        
        li.innerHTML = `
            <input type="checkbox" ${task.completed ? 'checked' : ''} 
                   onchange="toggleTask(${task.id})">
            <label>${task.text}</label>
            <button class="task-delete" onclick="deleteTask(${task.id})">Delete</button>
        `;
        
        taskList.appendChild(li);
    });
}

