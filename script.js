let randomNumber=Math.floor(Math.random() * 101); // 0-100
let attemptCount=0;

const guessInput=document.getElementById("guessInput");
const guessBtn=document.getElementById("guessBtn");
const restartBtn=document.getElementById("restartBtn");
const message=document.getElementById("message");
const attempts=document.getElementById("attempts");

guessBtn.addEventListener("click",function () {
    const userGuess=Number (guessInput.value);

    if (userGuess === "" || userGuess < 0 || userGuess > 100) {
        message.innerText="Enter a number between 0 and 100";
        return;
    }

    attemptCount++;
    attempts.innerText= "Attempts: " + attemptCount;

    if (userGuess === randomNumber){
        message.innerText= " Correct! you guessed it!";
    } else if (userGuess > randomNumber){
        message.innerText= "Too High";
    } else {
        message.innerText= "Too Low";
    }
});

restartBtn.addEventListener("click",function(){
    randomNumber= Math.floor(Math.random() * 101);
    attemptCount= 0;
    guessInput.value="";
    message.innerText="";
    attempts.innerText="";
});