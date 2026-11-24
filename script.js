const timerDisplay=document.getElementById('timer')
const startBtn=document.getElementById('start-Btn')
const stopBtn=document.getElementById('stop-Btn')

const startTimer=(duration)=>{
    let timer=duration;
   const timerInterver= setInterval(()=>{
        const minutes=parseInt(timer/60,10);
        const seconds=parseInt(timer%60,10);
        timerDisplay.innerHTML=minutes +":"+seconds;

        if(--timer<0){
            clearInterval(timerInterver);
            timerDisplay.innerHTML="Breath Out";

            setTimeout(()=>{
                timerDisplay.innerHTML='Breath In';
                startTimer(timeleft);
            })
        }

    },1000)
}

startBtn.addEventListener('click',()=>{
    const timeleft=90;
    startTimer(timeleft);
   
})

startBtn.addEventListener('click',()=>{

})