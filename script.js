
function setTheme() {
    const hour = new Date().getHours();
    document.body.classList.remove("day-mode","night-mode");

    if (hour >= 6 && hour < 18) {
        document.body.classList.add("day-mode");
    } else {
        document.body.classList.add("night-mode");
    }
}
setTheme();


function launchConfetti() {
    confetti({
        particleCount: 150,
        spread: 1000,
        velocity: 200,
        fade: true,
        origin: { y: 0.6 }
    });
}

var sound_effect = document.getElementById("myAudio"); 

function playAudio() { 
  sound_effect.muted = false;
  sound_effect.play(); 
} 
var count_sound_effect = document.getElementById("countAudio"); 

function playCountAudio() { 
  count_sound_effect.muted = false;
  count_sound_effect.play(); 
} 

const target_Date = new Date("January 1, 2026 00:00:00").getTime();
// const target_Date = new Date().getTime()+15000;

const x = setInterval(function() {
    const secEl = document.getElementById("sec");
    if (!secEl) return;

    const now = new Date().getTime();
    let d = target_Date - now;
    if (d<0) {
        d=0;
    }
    const day = Math.floor(d / (1000 * 60 * 60 * 24));
    const hrs = Math.floor((d % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const min = Math.floor((d % (1000 * 60 * 60)) / (1000 * 60));
    const sec = Math.floor((d % (1000 * 60)) / 1000);

    document.getElementById("day").textContent = day;
    document.getElementById("hrs").textContent = hrs;
    document.getElementById("min").textContent = min;
    secEl.textContent = sec;

    if (d <= 10000 && d > 0) {
        secEl.classList.add("last-seconds");
      
    }

    if (d <= 11000 && d > 0) {
         playCountAudio();
      
    }


    if (d === 0) {
        clearInterval(x);
        document.getElementById("headline").textContent = "HAPPY NEW YEAR!";
        document.getElementById("headline").classList.add("success-message");
        launchConfetti();
        playAudio();
        
        setTimeout(function(){
            window.location.href="message.html"
        },2000);
    }
   
}, 1000);
