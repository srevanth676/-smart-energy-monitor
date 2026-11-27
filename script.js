
let running = true;
let energy = 0;
let timer;

function updateMonitor() {
    let voltage = 230;

    let current = (1 + Math.random() * 2).toFixed(2);

    let power = Math.round(voltage * current);

    energy += power / 1000 / 3600;

    document.getElementById("voltage").innerText = voltage;

    document.getElementById("current").innerText = current;

    document.getElementById("power").innerText = power;

    document.getElementById("energy").innerText =
        energy.toFixed(5);

    document.getElementById("bill").innerText =
        (energy * 8).toFixed(4);
}

function startMonitoring() {
    updateMonitor();

    timer = setInterval(updateMonitor, 1000);
}

function toggleMonitoring() {

    let button = document.getElementById("btn");

    let status = document.getElementById("status");

    if (running) {

        clearInterval(timer);

        running = false;

        button.innerText = "Start Monitoring";

        status.innerText = "Monitoring Paused";

    } else {

        running = true;

        button.innerText = "Stop Monitoring";

        status.innerText = "Monitoring Running (Demo)";

        startMonitoring();
    }
}

startMonitoring();
