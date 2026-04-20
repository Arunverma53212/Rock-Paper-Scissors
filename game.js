let userscore = 0;
let compscore = 0;
const choices = document.querySelectorAll(".choice");
let display = document.querySelector("#display")
let userscorepara = document.querySelector("#user")
let compscorepara = document.querySelector("#comp")

const playgame = (userchoice) => {

console.log("user choice = ",userchoice);
let compchoice = gencompchoice();
console.log("computer choice = ",compchoice);

if(userchoice === compchoice){
    drawgame();
} 
else if (
    (userchoice === "Rock" && compchoice === "Scissor") ||
    (userchoice === "Paper" && compchoice === "Rock") ||
    (userchoice === "Scissor" && compchoice === "Paper")
) {
    userwin(); 
} else { 
    compwin(); 
}

} 

let drawgame = () => {
    console.log("Game was draw");
    display.innerText = "Game was draw 👊"
    display.style.backgroundColor = "#2c0be6fd"
}
let userwin = () => {
    console.log("You win 😍");
    display.innerText ="You win 😍"
     display.style.backgroundColor = "cyan"
     userscore++;
     userscorepara.innerText = userscore;
}
let compwin = () => {
    console.log("computer is win 😓")
    display.innerText = "You Lose 😓"
     display.style.backgroundColor = "red"
     compscore++;
     compscorepara.innerText = compscore;
}

choices.forEach((choice) => {
   choice.addEventListener("click" , () =>{
        const userchoice = choice.getAttribute("id");
        playgame(userchoice);
    }) ;
});

const gencompchoice = () => {
    let options = ["Rock","Paper","Scissor"];
    const randominx = Math.floor(Math.random() * 3 );
    return options[randominx];
};