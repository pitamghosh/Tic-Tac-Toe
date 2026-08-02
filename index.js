let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let newbtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let newGameBtn = document.querySelector("#new-btn");

let turnO = true;
const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 7],
  [1, 4, 7],
  [2, 4, 6],
  [2, 5, 8],
  [3, 4, 6],
  [6, 7, 8],
];

const resetGame = () => {
  turnO = true;
  enableBoxes();
  msgContainer.classList.add("hide");
  };


boxes.forEach((box) => {
  box.addEventListener("click", () => {
    
    if (turnO) {
      box.textContent = "O";
      turnO = false;
    } else {
      box.textContent = "X";
      box.style.color = "#1055d4";
      turnO = true;
    }
    box.disabled = true;
    checkWinner();
  });
});

const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};


const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};



const showWinner = (winner) => {
  msg.innerText = `Congratulations! ${winner} is the winner`;
  msgContainer.classList.remove("hide");
  disableBoxes();
}

const checkWinner = () => {
  for (let pattern of winPatterns) {
    
    let pos1val= boxes[pattern[0]].innerText;
    let pos2val= boxes[pattern[1]].innerText;
    let pos3val= boxes[pattern[2]].innerText;

    if(pos1val !== "" && pos2val !== "" && pos3val !== ""){
      if(pos1val === pos2val && pos2val === pos3val){
        console.log("winner is " + pos1val);
        
        showWinner(pos1val);
      }
    }
  }
};


newGameBtn.addEventListener("click", () => {
  resetGame();
});

resetbtn.addEventListener("click", () => {
  resetGame();
});