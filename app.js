let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector(".reset-btn");
let newBtn = document.querySelector(".new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector(".msg");

let turnO = true;          //playerO, playerX
let movecount = 0; 

let winningptrn = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
]


// Local storage //

function saveGame(){
  const gameState ={
    turnO : turnO,
    movecount : movecount,
    boxescontent : []
  };

  // save each box content 
  boxes.forEach(box =>{
    gameState.boxescontent.push(box.innerText);
  });

  localStorage.setItem("tictactoe", JSON.stringify(gameState));
}


// game restore function after reloading
function loadGame() {
  const savedGame = localStorage.getItem("tictactoe");

  if(!savedGame) return;

  const gameState = JSON.parse(savedGame);

  // restore gamestate
  turnO = gameState.turnO;
  movecount = gameState.movecount;
  boxes.forEach((box, index) => {
    box.innerText = gameState.boxescontent[index] || "";

    if(gameState.boxescontent[index]) {
      box.disabled = true;
    }
    else {
      box.disabled = false;
    }
  });
  
  checkSavedGameWinner();
}


// check winner in saved game after reloading
function checkSavedGameWinner() {
  for (let pattern of winningptrn) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if(pos1Val != "" && pos2Val != "" && pos3Val != "" && 
      pos1Val === pos2Val && pos2Val === pos3Val) {
        showWinner(pos1Val);
        return;
        // msg.innerText = `Winner is ${pos1Val}`;
        // msgContainer.classList.remove("hide");
        // disableBoxes();
        // return;
      }
  }

  if (movecount === 9){
    msg.innerText = "Game Draw 🤝";
    msgContainer.classList.remove("hide");
    disableBoxes();
  }
}


// clear local storage 
function clearSavedGame() {
  localStorage.removeItem("tictactoe");
}



// game functions

boxes.forEach((box) => {
  box.addEventListener("click", function(){
    if(turnO){
      box.innerText = "O";
      turnO = false;
    }
    else{
      box.innerText = "X";
      turnO = true;
    }                          
    box.disabled = true;
    movecount++;

    saveGame();
    checkwinner();
  })
})

function enableBoxes (){
    for(let box of boxes) {
      box.disabled = false;
      box.innerText= "";
      msgContainer.classList.add("hide");
    }
}

function disableBoxes (){
    for(let box of boxes) {
      box.disabled = true;
    }
}
  
function resetGame (){
    turnO= true;
    movecount = 0;
    enableBoxes();
    clearSavedGame();   //clear savegame when game reset
}

const showWinner = (winner) =>{
  msg.innerText = `Winner is ${winner}`;
  msgContainer.classList.remove("hide");
  disableBoxes();
  saveGame();       // save final gamestate when ends 
}


function checkwinner(){
  for(let pattern of winningptrn) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText; 
    let pos3Val = boxes[pattern[2]].innerText;

    if(pos1Val != "" && pos2Val != "" && pos3Val != "") {
      if(pos1Val === pos2Val && pos2Val === pos3Val){
        console.log("Winner", pos1Val);
        showWinner(pos1Val);
        return;
      }
    }
  }

  if(movecount === 9){
    console.log("draw game");
    msg.innerText = "Game Draw 🤝";
    msgContainer.classList.remove("hide");
    disableBoxes();
    saveGame();
  }
}
    // console.log(pattern[0], pattern[1], pattern[2]);
    // console.log(
    //   boxes[pattern[0]].innerText,
    //   boxes[pattern[1]].innerText, 
    //   boxes[pattern[2]].innerText);


newBtn.addEventListener("click" , resetGame);
resetBtn.addEventListener("click"  , resetGame);
window.addEventListener("load" , loadGame);