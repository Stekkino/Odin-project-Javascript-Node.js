/*iife serve per nasconderla dall'esterno così anche se volessimo chiamarla tipo nome.funz non possiamo farlo così da non rompere il sistema, 
l'esecuzione è immediata e non si creano doppioni e i metodi pubblici accedono direttamente alle variabili locali della funzione madre*/

const scelte = [];
let win = 0;
let move = 0;
const Gameboard = (() => {
    //actual grid's data
    let board = new Array(9).fill("");
    //getter to return a copy of current board status
    const getBoard = (() => board.slice(0));
    //implement a players move
    const placeMarker = ((index, marker) => {
        //if cell is empty -> assign marker
        if( 0 <= index < 9 && board[index] === ""){
            board[index] = marker;
            return true;
        }
        //else return false
        return false;
    });
    //resets/clears the board
    const reset = (() => {
        board.fill("")
    });
    //exposing only required properties
    return {getBoard, placeMarker, reset};
})();


function CreatePlayers(name, marker) {
const playername = name;
const playermarker = marker;
const getName = (() => playername);
const getMarker = (() => playermarker);
return(getName,getMarker);
}
const GameController = (() =>{
let player =  new Array(2);
player[0] = CreatePlayers("PRIMO", "X");
player[1] = CreatePlayers("SECONDO", "0");
let activePlayer = player[0];
let gameOver = false;
const winPatterns = [[0,1,2], [3,4,5], [6,7,8], [0,3,6], 
                        [1,4,7], [2,5,8], [0,4,8], [2,4,6]];
function startGame(p1n, p2n){
    Gameboard.reset();
    player[0] = CreatePlayers(p1n,"Player 1", "X");
    player[1] = CreatePlayers(p2n, "Player 2", "X");
    activePlayer = player[0]
    gameOver = false;
}
//toggles active player
    function switchTurn() {
        if(activePlayer === player[0]) {
            activePlayer = player[1];
        }
        else { 
            activePlayer = player[0];
        }
    }
     const getActivePlayer = (() => activePlayer);
     
     function checkWin(board) {
        //match every win pattern with board 
        return winPatterns.some((pattern) => {//Il metodo .some() scorre l'array winPatterns un elemento alla volta (chiamandolo pattern) ed 
        //esegue la funzione al suo interno:
        //Appena trova almeno un pattern per cui la funzione restituisce true, interrompe subito il ciclo e fa restituire true all'intera funzione checkWin.
        //Se arriva alla fine di tutti gli 8 pattern e nessuno ha restituito true, allora restituisce false.
            //extract all the indices
            let idx1 = pattern[0];
            let idx2 = pattern[1];
            let idx3 = pattern[2];
            //to win all must be true
            return (board[idx1] != "") && 
            (board[idx1] === board[idx2]) &&
            (board[idx1] === board[idx3]);
        });
    }
    function checkTie(board){
        return board.every((cell) => cell != "");
    }
    //implements playing a move
    function playRound(index) { //varie casistiche: per la vincita, per il pareggio, per la mossa non valida, per il game over
        //game over
        if(gameOver) {
            return {status: "game-over"};
        }
        //attempting a move on a already filled cell
        if(!Gameboard.placeMarker(index, activePlayer.getMarker())){
            return {status: "invalid-move"};
        }
        //check current board status
        const currentBoard = Gameboard.getBoard();
        //check for win
        if(checkWin(currentBoard)) {
            gameOver = true;
            return {status: "win", winner: activePlayer};
        }
        //check tie
        if(checkTie(currentBoard)) {
            gameOver = true;
            return {status: "tie"};
        }
        //switch player for next turn
        switchTurn();
        //move was successfull
        return {status: "continue", nextPlayer: activePlayer};
    }
    //expose only required data
    return {startGame, playRound, getActivePlayer};
})();
const DisplayController = (() => {
    //selecting all dom elements
    const ip1 = document.getElementById("player1-name");
    const ip2 = document.getElementById("player2-name");
    const startbtn = document.getElementById("start-btn");
    const gamegrid = document.querySelector(".game-grid");    //da qui
    const message = document.querySelector(".message-board");
    //rendering grid
    function renderGrid() {
        let currentBoard = Gameboard.getBoard();
        gamegrid.innerHTML = "";
        currentBoard.forEach((mark, idx) => {
            let cell = document.createElement("button");
            cell.classList.add("grid-cell");
            cell.style.border = "1px solid black";
            cell.textContent = mark;
            cell.style.fontSize = "2rem";
            cell.dataset.index = idx;
            gamegrid.appendChild(cell);
        });                                        //a qui serve per disegnare la griglia di gioco sullo schermo
    }
    //event listener for grid
    gamegrid.addEventListener("click", (e) => {
        let target = e.target.closest(".grid-cell");
        //avoiding trigger on clicking cell boundaries
        if(!target){
            return;
        }
        //click triggered by grid-cell
        //send index of clicked cell to playRound()
        let index = Number.parseInt(target.dataset.index);
        let roundResult = GameController.playRound(index);
        //show updated grid(even if no changes were made)
        renderGrid();
        //send result of this round to announcement function
        updateStatus(roundResult);
    });
    //to update result/announcement section
    function updateStatus(result) {
        let status = result.status;
        switch(status) {
            case "game-over": return ;
            case "invalid-move": message.textContent = "Invalid Move, please try again!!";
            break;
            case "win": message.textContent = `${result.winner.getName()} WON!!`;
            break;
            case "tie": message.textContent = "It's a tie!!";
            break;
            case "continue": message.textContent = `Move successfull, ${result.nextPlayer.getName()} please play your turn.`;
            break;
            case "start-game": message.textContent = `${result.playerName} Please play your turn`; 
            break;
            default: message.textContent = "Some error occured";
        }
    }
    //event listener for start button
    startbtn.addEventListener("click",(e) => {
        //trim whitesapce from both ends of name inputs
        let player1name = ip1.value.trim();
        let player2name = ip2.value.trim();
        //start game 
        GameController.startGame(player1name, player2name);
        //call render grid
        renderGrid();
        //update announcements
        updateStatus({status: "start-game", 
            playerName: GameController.getActivePlayer().getName(),
        });
    });
    GameController.startGame();
    renderGrid();
})();

