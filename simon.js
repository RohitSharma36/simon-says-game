let gameSeq=[];
let userSeq=[];

let btns = ["red", "yellow", "green", "purple"]; // implemented array to make the system choose an random btn to flash

let started = false;
let level = 0;
let HighScore = 0; //Don't put highScore inside reset(), because reset() should reset the current game, not your best score.
let HighScoreDisplay = document.querySelector("#High-score");

let h2 = document.querySelector("h2"); //to update the level text

document.addEventListener("keypress", function () {
    if (started == false) {
        console.log("game is started");
        started = true;

        levelUp();
    } 
});

function gameFlash(btn){
    btn.classList.add("flash");//to add flash the white light to show that it goes on another level
    setTimeout( function () {
        btn.classList.remove("flash");// to remove white colour after 1 sec
    }, 250);   
}

function userFlash(btn){
    btn.classList.add("userflash");//to add flash the green light when user clicks the btn
    setTimeout( function () {
        btn.classList.remove("userflash");// to remove white colour after 1 sec
    }, 250);  
} 


function levelUp() { // usersequence gets reset , so user have to press all the keys
    userSeq = [];// reset to empty value
    level++;
    h2.innerText = `Level ${level}`; //update

    let randIdx = Math.floor(Math.random() * 4);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);// line39 to 44 will genrate the random colour.
    gameSeq.push(randColor); 
    console.log(gameSeq);
    gameFlash(randBtn);

}

function checkAns(idx) {

    if (userSeq[idx]=== gameSeq[idx]) {
        if (userSeq.length == gameSeq.length) {
            setTimeout(levelUp, 1000);// updates the level and added the timeout bcoz if the same color comes again then it has delay of 1sec to show the white color separstely
        }
    }else{
        if(level > HighScore){
            HighScore = level; // update highscore if level is greater
            console.log("High score updated:", HighScore);
            HighScoreDisplay.innerText = `High Score: ${HighScore}`;
        }
        h2.innerHTML = `Game over! Your score was <b>${level}</b><br>
        Press any key to start`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function() {
            document.querySelector("body").style.backgroundColor = "white";
        }, 150);
        reset();
    }
}

function btnPress() {
    let btn = this; //it shows the btn which we pressed
    userFlash(btn);

    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for(let btn of allBtns){
    btn.addEventListener("click", btnPress);
}

function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}

/*Simon Game
│
├── gameSeq → computer's sequence
├── userSeq → player's sequence
├── level → current level
├── highScore → best score
│
├── levelUp()
│     └── generate random button
│
├── gameFlash()
│     └── flash computer's button
│
├── userFlash()
│     └── flash player's button
│
├── btnPress()
│     └── record player's click
│
├── checkAns()
│     └── compare userSeq with gameSeq
│
└── reset()
      └── reset current game
      */