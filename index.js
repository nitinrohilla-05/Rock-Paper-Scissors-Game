let userScore = 0;
let compScore = 0;
let Yscore = document.querySelector("#y-scores");
let Cscore = document.querySelector("#c-scores");
const msg = document.querySelector("#msg");

const choices = document.querySelectorAll(".box");

const Draw = () =>{
    console.log("Mach is draw");
    msg.innerText = "Game was Draw! Pls try Again";
    msg.style.backgroundColor = "#A5E9DD";
}

const showWinner = (userWin,userChoice,compChoice) =>{
    if(userWin){
        userScore++;
        Yscore.innerText = userScore;
        msg.innerText = `You win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }
    else{
        compScore++;
        Cscore.innerText = compScore;
        msg.innerText = `you Lose!${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
}

const genComChoice = () =>{
    const options = ["Rock","Paper","Scissors"];
    const randInd = Math.floor(Math.random()*3);
    return options[randInd];
}

const playGames = (userChoice) =>{
    console.log("user choice = ",userChoice);
    const compChoice = genComChoice();
    console.log("Computer Choice ",compChoice);
    
    if(userChoice === compChoice){
        Draw();
        
    }else{
        let userWin = true;
        if(userChoice === "Rock"){
            userWin = compChoice === "Paper"?false : true;
        }else if(userChoice ==="Paper"){
            userWin = compChoice === "Scissors"?false : true;
        }
        else{
            userWin = compChoice === "Rock"? false : true;
        }
        showWinner(userWin,userChoice,compChoice);
    }
    
}


choices.forEach((val) => {
    console.log(val);
    val.addEventListener("click", () => {
        const userChoice = val.getAttribute("id");
        playGames(userChoice);
    });
});