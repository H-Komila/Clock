window.onload = function(){


const hourHand = document.getElementById("hour");
const minuteHand = document.getElementById("minute");
const secondHand = document.getElementById("second");
const time = document.getElementById("time");
const clock = document.getElementById("clock");
const audio = document.getElementById("audio");


function setDate(){
    const today = new Date();

    const second = today.getSeconds();
    const secondDeg = ((second / 60) * 360) + 360;
    secondHand.style.transform = `rotate(${secondDeg}deg)`;

    audio.play();

    const minute = today.getMinutes();
    const minuteDeg = ((minute / 60) * 360);
    minuteHand.style.transform = `rotate(${minuteDeg}deg)`;


    const hour = today.getHours();
    const hourDeg = ((hour / 12) * 360);
    hourHand.style.transform = `rotate(${hourDeg}deg)`;

    time.innerHTML = "<span>" + "<strong>" + hour + "</strong>" + ":" + minute + ":" + "<small>" + second + "</small>" + "</span>"; 
}

     setInterval(setDate,1000);


}