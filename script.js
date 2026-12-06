// Spielzeit in Sekunden
let timeLeft = 45 * 60;
let timer = null;
const correctCode = "8424";

// Zeit anzeigen
function updateTimer() {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;
    if (minutes < 10) minutes = "0" + minutes;
    if (seconds < 10) seconds = "0" + seconds;
    document.getElementById("countdown").innerText = minutes + ":" + seconds;
    document.getElementById("countdown").style.color = timeLeft <= 300 ? "#ef4444" : "#a78bfa";
}

// Timer starten
function startTimer() {
    if (timer !== null || timeLeft === 0) return;
    document.getElementById("status").innerText = "Mission läuft";
    timer = setInterval(function () {
        timeLeft--;
        updateTimer();
        if (timeLeft === 0) {
            pauseTimer();
            document.getElementById("status").innerText = "Die Zeit ist abgelaufen!";
        }
    }, 1000);
}

// Timer pausieren
function pauseTimer() {
    clearInterval(timer);
    timer = null;
    if (timeLeft > 0) document.getElementById("status").innerText = "Mission pausiert";
}

// Timer zurücksetzen
function resetTimer() {
    pauseTimer();
    timeLeft = 45 * 60;
    updateTimer();
    document.getElementById("status").innerText = "Bereit für die Mission";
}

updateTimer();

function checkCode(event) {
    event.preventDefault();
    const enteredCode = document.getElementById("codeInput").value.trim();
    const result = document.getElementById("codeResult");
    if (enteredCode === correctCode) {
        result.textContent = "Hurra, ihr habt es geschafft! ECHO wurde ausgeschaltet. Danke, dass ihr Escape the AI gespielt habt!";
        result.className = "mt-3 mb-0 text-success";
    } else {
        result.textContent = "Der Code ist noch nicht richtig. Prüft eure Kennziffern und versucht es nochmals.";
        result.className = "mt-3 mb-0 text-warning";
    }
}
