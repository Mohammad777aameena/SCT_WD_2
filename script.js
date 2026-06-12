let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;
let running = false;
let lapCount = 1;

function updateDisplay(){

    let h = String(hours).padStart(2,'0');
    let m = String(minutes).padStart(2,'0');
    let s = String(seconds).padStart(2,'0');

    document.getElementById("display").innerHTML =
        `${h}:${m}:${s}`;
}

function stopwatch(){

    seconds++;

    if(seconds == 60){
        seconds = 0;
        minutes++;
    }

    if(minutes == 60){
        minutes = 0;
        hours++;
    }

    updateDisplay();
}

function startStop(){

    if(!running){

        timer = setInterval(stopwatch,1000);
        running = true;

        document.querySelector("button").innerHTML = "Pause";

    }else{

        clearInterval(timer);
        running = false;

        document.querySelector("button").innerHTML = "Start";
    }
}

function resetWatch(){

    clearInterval(timer);

    running = false;

    seconds = 0;
    minutes = 0;
    hours = 0;

    updateDisplay();

    document.querySelector("button").innerHTML = "Start";

    document.getElementById("laps").innerHTML = "";

    lapCount = 1;
}

function lapTime(){

    if(running){

        let lap = document.createElement("li");

        lap.innerHTML =
        "Lap " + lapCount + " - " +
        document.getElementById("display").innerHTML;

        document.getElementById("laps").appendChild(lap);

        lapCount++;
    }
}