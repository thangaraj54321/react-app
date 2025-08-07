const cells = document.querySelectorAll('.cell')
const titleHeader = document.querySelector('#titleHeader')
const xPlayerDisplay = document.querySelector('#xplayerDisplay')
const oPlayerDisplay = document.querySelector('#oPlayerDisplay')

// Initialize variables for the game
let player = 'O'
let isPauseGame = true
let isGameStart = false

// Array of win conditions
const inputCells = [" "," "," ",
                    " "," "," ",
                    " "," "," "]
   //Array of win condition
   const winCondition = [
    [0,1,2],[3,4,5],[6,7,8],   //Rows
    [0,3,6],[1,4,7],[2,5,8],  //columns
    [0,4,8],[2,4,6]   //Diagonals
   ]
   //Add click event listeners to each cell
    cells.forEach((cell, index) => {
       cell.addEventListener('click', ()  =>  tapCell(cell,index))
    })
    function tapCell(cell,index){
        //Ensure cell is empty and game isn't pause
        if (cell.textContent == '' &&
            isPauseGame
        ){
            isGameStart = true
            updateCell(cell, index)

            // Do a random pick if there are no results
               if(!checkWinner()){
                changePlayer()
            }
        }
    }
    function updateCell(cell, index) {
        cell.textContent = player
        inputCells[index] = player
        cell.style.color = (player == 'O')? '#1892EA' :'#A737FF'
       
    }
    function changePlayer(){
        player = (player == 'X') ? 'O' : 'X'
        player = (player == 'O') ? 'X' : 'O'
    }
    function checkWinner(){
        for (const [a,b,c] of winCondition){
         // Check each winCondition
         if (inputCells[a] ==  player &&
            inputCells[b] ==  player &&
            inputCells[c] == player

         ){
            declarWinner([a,b,c])
            return true
         }
        }
    }
    function declarWinner(winningIndices){
        console.log(player + 'win')
    }