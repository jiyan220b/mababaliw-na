function getCurrentTime() {
    const now = new Date();
    return {
        hours: now.getHours(),
        minutes: now.getMinutes(),
        seconds: now.getSeconds()
    };
}

function formatTime({ hours, minutes, seconds }) {
    const ampm = hours >= 12 ? 'PM' : 'AM';
    let formattedHours = hours % 12;
    formattedHours = formattedHours ? formattedHours : 12; // 0 should be 12
    return {
        hours: formattedHours.toString().padStart(2, '0'),
        minutes: minutes.toString().padStart(2, '0'),
        seconds: seconds.toString().padStart(2, '0'),
        ampm
    };
}

function updateClockDisplay({ hours, minutes, seconds, ampm }) {
    document.getElementById('hours').textContent = hours;
    document.getElementById('minutes').textContent = minutes;
    document.getElementById('seconds').textContent = seconds;
    document.getElementById('ampm').textContent = ampm;
}

function updateClock() {
    const currentTime = getCurrentTime();
    const formattedTime = formatTime(currentTime);
    updateClockDisplay(formattedTime);
}

function startClock() {
    updateClock();
    setInterval(updateClock, 1000);
}

document.addEventListener('DOMContentLoaded', startClock);


let clockInterval; 

function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    let ampm = hours >= 12 ? "PM" : "AM";

  
    hours = hours % 12;
    hours = hours ? hours : 12;
 
    
    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

  
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
    document.getElementById("ampm").textContent = ampm;
}
clockInterval = setInterval(updateClock, 1000);
updateClock();

document.getElementById("stopBtn").addEventListener("click", function() {
    clearInterval(clockInterval);
});

document.getElementById("startBtn").addEventListener("click", function() {
    clearInterval(clockInterval);
    clockInterval = setInterval(updateClock, 1000);
});
