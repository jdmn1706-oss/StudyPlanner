// Pomodoro Focus Timer

let timerInterval = null;
let timeLeft = 25 * 60; // 25 minutes in seconds
let isRunning = false;
let isBreak = false;

const timerDisplay = document.getElementById('timer-display');
const timerMode = document.getElementById('timer-mode');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');

// Initialize timer
updateDisplay();

// Start button
startBtn.addEventListener('click', startTimer);

// Pause button
pauseBtn.addEventListener('click', pauseTimer);

// Reset button
resetBtn.addEventListener('click', resetTimer);

// Start timer
function startTimer() {
    if (!isRunning) {
        isRunning = true;
        startBtn.style.display = 'none';
        pauseBtn.style.display = 'inline-block';
        
        timerInterval = setInterval(() => {
            timeLeft--;
            updateDisplay();
            
            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                isRunning = false;
                startBtn.style.display = 'inline-block';
                pauseBtn.style.display = 'none';
                
                // Switch between study and break
                if (isBreak) {
                    // Break finished, start study time
                    isBreak = false;
                    timeLeft = 25 * 60;
                    timerMode.textContent = 'Study Time';
                    alert('Break finished! Time to study again. 🎓');
                } else {
                    // Study finished, start break
                    isBreak = true;
                    timeLeft = 5 * 60;
                    timerMode.textContent = 'Break Time';
                    alert('Great work! Take a 5-minute break. ☕');
                }
                
                updateDisplay();
            }
        }, 1000);
    }
}

// Pause timer
function pauseTimer() {
    if (isRunning) {
        isRunning = false;
        clearInterval(timerInterval);
        startBtn.style.display = 'inline-block';
        pauseBtn.style.display = 'none';
    }
}

// Reset timer
function resetTimer() {
    isRunning = false;
    clearInterval(timerInterval);
    isBreak = false;
    timeLeft = 25 * 60;
    timerMode.textContent = 'Study Time';
    startBtn.style.display = 'inline-block';
    pauseBtn.style.display = 'none';
    updateDisplay();
}

// Update display
function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

