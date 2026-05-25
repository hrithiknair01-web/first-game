
let humanscore = 0
let computerscore = 0

function getcomputerchoice(){
    const choice = ["rock","paper","scissor"];
    let computerchoice = choice[Math.floor(Math.random() * 3)];
    return computerchoice;
    }
    
 

    function gethumanchoice(){
        const choice = ["rock","paper","scissor"];
        const humanchoice = prompt("choose one rock,paper,scissor");
        const lower = humanchoice.toLowerCase();

        if (choice.includes(lower)){
            return lower;
        }else {
            alert("Invalid choice! Please refresh and try again.");
            return null;

        }
        
    }

for(let i = 0;i < 5;i ++){
    
    const humanselection = gethumanchoice();
    console.log(humanselection)
    const computerselection = getcomputerchoice();
    console.log(computerselection)


    if (humanselection === computerselection) {
        console.log(`It's a tie! Both chose ${humanselection}.`);
        
    } else if (
        (humanselection === "rock" && computerselection === "scissor") ||
        (humanselection === "paper" && computerselection === "rock") ||
        (humanselection === "scissor" && computerselection === "paper")
        
    ) {
        humanscore ++;
        console.log(`You win! ${humanselection} beats ${computerselection}.`);
        
    } else {
        computerscore ++;
        console.log(`You lose! ${computerselection} beats ${humanselection}.`);
    }


    }

console.log(`${humanscore} : ${computerscore}`)