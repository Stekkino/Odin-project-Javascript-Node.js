/*
================================================================================
ARCHITETTURA E FLUSSO DEL GIOCO (3 MODULI + 1 FACTORY)
================================================================================

1. Gameboard (IIFE - Gestisce SOLO i dati della griglia)
   ├── board          -> Array privato di 9 stringhe ("", "X", "O").
   ├── getBoard()     -> Restituisce una copia dell'array (board.slice(0)).
   ├── placeMarker()  -> Se la cella [index] è vuota, inserisce il marker (true/false).
   └── reset()        -> Svuota tutte le 9 celle riportandole a "".

2. createPlayer (Factory Function - Crea i giocatori)
   ├── getName()      -> Restituisce il nome del giocatore.
   └── getMarker()    -> Restituisce il simbolo assegnato ("X" o "O").

3. GameController (IIFE - Gestisce regole, turni e stato partita)
   ├── startGame()    -> Resetta la griglia, crea i 2 giocatori, imposta turno a P1.
   ├── switchTurn()   -> Alterna activePlayer tra player[0] e player[1].
   ├── getActivePlayer() -> Restituisce chi deve giocare ora.
   ├── checkWin()     -> Controlla con .some() se uno degli 8 winPatterns ha 3 simboli uguali.
   ├── checkTie()     -> Controlla con .every() se tutte le celle sono piene (pareggio).
   └── playRound(idx) -> Cuore della logica:
                         1. Verifica se gameOver è true.
                         2. Chiama Gameboard.placeMarker(idx, marker).
                         3. Controlla vittoria (checkWin) o pareggio (checkTie).
                         4. Se la partita continua, cambia turno (switchTurn).
                         5. Restituisce un oggetto { status: "..." } al DisplayController.

4. DisplayController (IIFE - Gestisce solo HTML/DOM e click dell'utente)
   ├── renderGrid()   -> Legge getBoard(), svuota .game-grid e ricrea i 9 <button>.
   ├── updateStatus() -> Legge lo status ricevuto da playRound() e aggiorna .message-board.
   ├── Click su griglia -> Legge data-index -> chiama GameController.playRound(index)
   │                       -> aggiorna grafica (renderGrid) e messaggio (updateStatus).
   └── Click su Start   -> Legge i nomi dagli input -> chiama GameController.startGame()
                           -> ridisegna la griglia e resetta il messaggio.

FLUSSO DI UN TURNO TIPO:
Click utente -> DisplayController -> GameController.playRound() -> Gameboard.placeMarker()
             <- { status }        <- verifica win/tie/turno     <- aggiorna array
             -> renderGrid() + updateStatus() aggiornano lo schermo.
================================================================================
*/