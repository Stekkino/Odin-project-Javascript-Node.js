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
})();
const giocatore = new players("1", "2");
Gameboard.reset();
Gameboard.placeMark_function (0, "X", giocatore.player1);
Gameboard.placeMark_function(1, "X", giocatore.player1);
Gameboard.placeMark_function(2, "X", giocatore.player1);

console.log(Gameboard.getBoard() + " \nMark X:" + giocatore.player1 + " win:" + win);

