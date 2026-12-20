let box = document.querySelectorAll(".box"); // use query selector all so that it returns a node list so we can use for each loop on it
let resetbutton = document.querySelector("#resetBTN");
let newgamebutton = document.querySelector("#newBTN");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true;

const winPatterns = [   
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const resetgame = () => {
    turnO = true;
    enableBoxes();
    msgcontainer.classList.add("hide");
};

box.forEach((box) => {
    box.addEventListener("click", () => {
        if(turnO){
            box.innerText = "O";
            turnO = false;
        }
        else {
            box.innerText = "X";
            turnO = true; 
        }

        box.disabled = true;

        checkWinner();
    });
});

const enableBoxes = () => {
    for(let box of box){
        box.disabled = false;
        box.innerText = "";
    }
}

const disableBoxes = () => {
    for(let box of box){
        box.disabled = true;
    }
}

const showWinner = (winner) => {
     msg.innerText = `Congratulations, Winner is ${winner}`;
     msgcontainer.classList.remove("hide");
     disableBoxes ();
}


checkWinner = () => {
    for(let patterns of winPatterns){
        let pos1val = box[patterns[0]].innerText;
        let pos2val = box[patterns[1]].innerText;
        let pos3val = box[patterns[2]].innerText;

        if(pos1val != "" && pos2val != "" && pos3val != ""){
            if(pos1val === pos2val && pos2val === pos3val){
                showWinner(pos1val);
            }
        }
    }
}


newgamebutton.addEventListener("click" , resetgame);
resetbutton.addEventListener("click" , resetgame);