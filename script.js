let playerScore = 0;
let computerScore = 0;

function playGame(playerChoice){

const choices = ["rock","paper","scissors"];

let computerChoice = 
         choices[Math.floor(Math.random() * 3)];

         let result = "";

         if (playerChoice === computerChoice){
            result = "Draw 🤝";

         }
         else if (
(playerChoice==="rock" && computerChoice==="scissors") ||
(playerChoice==="paper" && computerChoice === "rock") ||
(playerChoice==="scissors" && computerChoice ==="paper")

         ){
              
            result = "You Win 🎉";
            playerScore++;

         }

         else{
              result = "Computer Wins 🤖" ;
              computerScore++;

         }

         document.getElementById("playerScore").innerText =
          `${result} 
          You : ${playerChoice};
          Computer : ${computerChoice}`;

          document.getElementById("playerScore").innerText =
           playerScore ;

           document.getElementById("computerScore").innerText = 
           computerScore;


}