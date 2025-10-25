let gameSeq = [];
let userSeq = [];
let btns = ["yellow", "red", "purple", "green"];

let startedGame = false;
let level = 0;

let h3 = document.querySelector("h3");

document.addEventListener("keypress", function() {
    if(startedGame == false) {
        console.log("Game started");
        startedGame = true;


        levelUp();
    }
})

function gameFlash(btn) {
    btn.classList.add("gameFlash");
    setTimeout( function () {
        btn.classList.remove("gameFlash");
    }, 250);
}
function userFlash(btn) {
    btn.classList.add("userFlash");
    setTimeout( function () {
        btn.classList.remove("userFlash");
    }, 250);
}

function levelUp() {
    userSeq = [];
    level++;
    h3.innerText = `Level ${level}`;
    
    let randIdx = Math.floor(Math.random() *3);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    // console.log(randIdx);
    // console.log(randColor);
    // console.log(randBtn);
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randBtn);
}

function checkAns(idx) {

    
    if(userSeq[idx] == gameSeq[idx]) {
        if(userSeq.length == gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        h3.innerHTML = `Game over! Your score was <b> ${level} </b> <br> Press any key to start again`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function() {
            document.querySelector("body").style.backgroundColor = "white"; 
        },175);
        resetGame();
    }
    
}

function btnPress() {
//   console.log(this);
  let btn = this;

  userFlash(this);
  
  userColor = btn.getAttribute("id");
  userSeq.push(userColor);

  checkAns(userSeq.length-1);
}

let allBtn = document.querySelectorAll(".btn");
for(btn of allBtn) {
    btn.addEventListener("click", btnPress);
}

function resetGame() {
    startedGame = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}