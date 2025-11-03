// Timetable Management with LocalStorage

// Initialize timetable on page load
document.addEventListener('DOMContentLoaded', function() {
    loadTimetable();
    
    const form = document.getElementById('timetable-form');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        addTimetableEntry();
    });
});

// Get timetable from localStorage
function getTimetable() {
    const timetable = localStorage.getItem('studyTimetable');
    return timetable ? JSON.parse(timetable) : [];
}

// Save timetable to localStorage
function saveTimetable(timetable) {
    localStorage.setItem('studyTimetable', JSON.stringify(timetable));
}

// Add new timetable entry
function addTimetableEntry() {
    const subject = document.getElementById('subject').value.trim();
    const day = document.getElementById('day').value;
    const time = document.getElementById('time').value.trim();

    if (!subject || !day || !time) {
        alert('Please fill in all fields');
        return;
    }

    const timetable = getTimetable();
    const newEntry = {
        id: Date.now(),
        subject: subject,
        day: day,
        time: time
    };

    timetable.push(newEntry);
    saveTimetable(timetable);
    
    // Reset form
    document.getElementById('timetable-form').reset();
    
    // Reload display
    loadTimetable();
}

// Load and display timetable
function loadTimetable() {
    const timetable = getTimetable();
    const tableBody = document.getElementById('timetable-body');
    const table = document.getElementById('timetable-table');
    const message = document.getElementById('timetable-message');

    if (timetable.length === 0) {
        table.style.display = 'none';
        message.style.display = 'block';
        return;
    }

    message.style.display = 'none';
    table.style.display = 'table';
    tableBody.innerHTML = '';

    // Sort by day of week
    const daysOrder = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    timetable.sort((a, b) => {
        return daysOrder.indexOf(a.day) - daysOrder.indexOf(b.day);
    });

    timetable.forEach(entry => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${entry.subject}</td>
            <td>${entry.day}</td>
            <td>${entry.time}</td>
            <td>
                <button class="delete-btn" onclick="deleteEntry(${entry.id})">Delete</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// Delete timetable entry
function deleteEntry(id) {
    if (confirm('Are you sure you want to delete this entry?')) {
        const timetable = getTimetable();
        const filtered = timetable.filter(entry => entry.id !== id);
        saveTimetable(filtered);
        loadTimetable();
    }
}

