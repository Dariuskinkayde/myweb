//------------------------- program plans ---------------------
// rock paper scissors game computer versus player
// 3 buttons  for rock, paper, scissors 
// use math.random random chioce by the computer
// write logic for game
//lessons used will be - Math.floor(Math.random())  
//                     - addEventListner(event, callback());
//                           - click, mouseover and mouseout
//                     -  classList - target.classList.toggle
//                     - node list

//variables

let attempts=document.getElementById("attempts");
attempts.textContent=0;
let user=document.getElementById("userScore");
user.textContent=0;
let computer=document.getElementById("compScore");
computer.textContent=0;
let draw =document.getElementById("draw");
draw.textContent=0;

let userChoice = document.getElementById("userPick");

let compChoice =document.getElementById("compPick");

let winner = document.getElementById("winner");

//make a nodelist
let myButtons = document.querySelectorAll(".myButtons");

// apply css classes using classlist
myButtons.forEach(button => {
    button.addEventListener("mouseover", event => {
        event.target.classList.toggle("hover");})
});

myButtons.forEach(button => {
    button.addEventListener("mouseout", event => {
        event.target.classList.toggle("hover");})
});

myButtons.forEach(button => {
    button.addEventListener("click", event => {
        userChoice.textContent = button.textContent;
        
        compChoice.textContent = myButtons[Math.floor(Math.random()*3)].textContent;

        attempts.textContent++;

        if(!(userChoice.textContent === compChoice.textContent)){
            if((userChoice.textContent=== "rock 👊") && (compChoice.textContent==="scissors ✌")){
                winner.textContent= "you won !";
                user.textContent++;
            }
            else if((userChoice.textContent==="paper ✋") &&(compChoice.textContent==="scissors ✌")){
                winner.textContent="you lose 😢";
                computer.textContent++;
            }
            else if ((userChoice.textContent==="rock 👊")&&(compChoice.textContent==="paper ✋")){
                winner.textContent="you lose chump 🤣";
                computer.textContent++;
            }
            else if((userChoice.textContent==="paper ✋")&&(compChoice.textContent==="rock 👊")){
                winner.textContent="you won ! 👍";
                user.textContent++;
            }
            else if((userChoice.textContent==="scissors ✌")&&(compChoice.textContent==="rock 👊")){
                winner.textContent="you are a loser 🤣";
                user.textContent++;
            }
            else if((userChoice.textContent==="scissors ✌")&&(compChoice.textContent==="paper ✋")){
                winner.textContent="you won ! 👍";
                user.textContent++;
            }

        }
        else{
            winner.textContent="try again ";
            draw.textContent++;
        }
    })
});

// generate random number
let randomNum = Math.floor(Math.random() *3);
console.log(randomNum);