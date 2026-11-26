let timeleft;
let timerInterval;
let isRunning=false;

const timerDisplay=document.getElementById('timer')
const startBtn=document.getElementById('start-Btn')
const stopBtn=document.getElementById('stop-Btn')

const startTimer=(duration)=>{
    let timer=duration;
        timerInterval= setInterval(()=>{
        const minutes=parseInt(timer/60,10);
        const seconds=parseInt(timer%60,10);

        const displayMinutes=minutes<10? '0' + minutes: minutes;
        const displaySeconds=seconds<10? '0' + seconds: seconds;

        timerDisplay.innerHTML=displayMinutes +":"+displaySeconds;

        if(--timer<0){
            clearInterval(timerInterval);
            timerDisplay.innerHTML="Breath Out";

            setTimeout(()=>{
                timerDisplay.innerHTML='Breath In';
                isRunning = false;
            },3000);
        }

    },1000)
}

startBtn.addEventListener('click',()=>{

     if(!isRunning){
        timeleft=15;
        startTimer(timeleft);
        isRunning=true;
     }
   
})

const stopTimer=()=>{
    clearInterval(timerInterval)
    timerDisplay.innerHTML='Breath In';
    isRunning=false;
}

stopBtn.addEventListener('click',()=>{
    stopTimer();
    isRunning=false;
})