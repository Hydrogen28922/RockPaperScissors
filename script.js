let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg")

const userScorepara = document.querySelector("#user-score")
const compScorepara = document.querySelector("#comp-score")

const genCompChoice = () => {
    //rock //paper //scissors
    const options = ["rock", "paper", "scissors"]
    const randIdx = Math.floor(Math.random() *3)
    return options[randIdx];
}

const showWinnner = (userWin,userChoice,compChoice) => {

    if(userWin){
        console.log("you Win!!")
        userScore++;
        userScorepara.innerText = userScore;
        msg.innerText = `You Win ! Your ${userChoice} beats ${compChoice}`
        msg.style.backgroundColor = "green"
    } else {
        compScore++;
        compScorepara.innerText = compScore;
        console.log("Comp Win!!")
         msg.innerText = `Computer Win ! ${compChoice} beats ${userChoice}`
         msg.style.backgroundColor = "red"
    }

}

const drawGame = ()=>{
    console.log("Match Draw")
     msg.innerText = "Game was Draw.. Play Again !"
     msg.style.backgroundColor = "#081b31"
}

const playGame = (userChoice) => {
    //Generate computer choice - modular programming
    const compChoice = genCompChoice();
    console.log(`The User choice is ${userChoice} and Computer choice is ${compChoice}`);
    
    if(userChoice === compChoice){
        //Draw condition
        drawGame();
    }else {
        let userWin = true;
        if(userChoice === "rock"){
            //comp choice >> paper, scissors
            userWin = compChoice === "paper" ? false :true;
        } else if(userChoice === "paper"){
            //comp choice >> rock, scissors
            userWin = compChoice === "scissors" ? false : true;
        } else {
            //rock , paper
            userWin = compChoice === "rock" ? false : true;
        };

        showWinnner(userWin,userChoice,compChoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", ()=>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});