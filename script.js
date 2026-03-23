/*
IMPROVEMENTS MADE:
1. Added guard clause to prevent function execution when button is disabled
2. Reduced feedback delay for better UX responsiveness
3. Improved status text clarity (progress-based feedback)
4. Cleaned up class handling for better maintainability
*/

let count = 0;

const btn = document.getElementById('actionBtn');
const status = document.getElementById('status');

btn.addEventListener('click', performAction);

function performAction() {
    // Prevent execution if button is disabled
    if (btn.disabled) return;

    count++;

    // FEEDBACK: Click effect
    btn.classList.add('click-feedback');
    setTimeout(() => btn.classList.remove('click-feedback'), 300);

    // Update status (progress style)
    const timesText = count === 1 ? 'time' : 'times';
    status.textContent = `✅ Processed ${count} ${timesText}`;

    // CONSTRAINT & SIGNIFIER at limit
    if (count >= 3) {
        btn.disabled = true;

        btn.classList.add('constrained', 'disabled-signifier');
        btn.classList.remove('click-feedback');

        status.textContent = '⛔ Limit reached (3 clicks max)';
        status.classList.add('status-limit');
    }
}