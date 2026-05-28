let humanscore = 0
let computerscore = 0
let rounds = 0 

function getcomputerchoice(){
    const choice = ["Rock","Paper","Scissor"];
    let computerchoice = choice[Math.floor(Math.random() * 3)];
    return computerchoice;
}

function gethumanchoice(humanchoice){
    const choice = ["Rock","Paper","Scissor"];
    const lower = humanchoice;

    if (choice.includes(lower)){
        return lower;
    }else {
        alert("Invalid choice! Please refresh and try again.");
        return null;
    }
}


function playRound(humanchoice){
    if (rounds >= 5) return;
    rounds++;
   
    const humanselection = gethumanchoice(humanchoice);
    const computerselection = getcomputerchoice();

    let resultMessage = "";

    if (humanselection === computerselection) {
        resultMessage = `It's a tie! Both chose ${humanselection}.`;
        
    } else if (
        (humanselection === "Rock" && computerselection === "Scissor") ||
        (humanselection === "Paper" && computerselection === "Rock") ||
        (humanselection === "Scissor" && computerselection === "Paper")
    ) {
        humanscore++;
        resultMessage = `You win! ${humanselection} beats ${computerselection}.`;
        
    } else {
        computerscore++;
        resultMessage = `You lose! ${computerselection} beats ${humanselection}.`;
    }

    document.getElementById("result-text").textContent = resultMessage;
    document.getElementById("score-text").textContent = `Score - You: ${humanscore} : Computer: ${computerscore}`;
    if (humanscore === 5 || computerscore === 5 || rounds === 5) {
        if (humanscore > computerscore) {
            document.getElementById("result-text").textContent = "🎉 You won the game!";
        } else if (computerscore > humanscore) {
            document.getElementById("result-text").textContent = "💀 Computer won the game!";
        } else {
            document.getElementById("result-text").textContent = "It's a draw!";
        }
            buttons.forEach(btn => btn.disabled = true);
    }

}

const buttons = document.querySelectorAll("button");

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        playRound(button.textContent);
    });
});