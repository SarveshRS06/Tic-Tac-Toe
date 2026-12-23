import "./App.css" ;
import { useState } from "react";

function calculateWinner(squares)
{
    const lines = [
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6]
    ];

    for(let line of lines){
        const [a,b,c] = line ;

        if(squares[a] && squares[a] === squares[b] && squares[a] === squares[c]){
            return {
                winner :squares[a],
                winningLine : line
            } ;
        }
    }
    return null ;
}

function App(){
    const [squares , setSquares] =  useState(Array(9).fill(null)) ;
    const [isXNext , setIsXNext] = useState(true) ;
    const [scores , setScores ] = useState({
        X : 0 ,
        O : 0 ,
        draws : 0
    });


    const result = calculateWinner(squares) ;
    const winner = result?.winner ;
    const winningLine = result?.winningLine ;

    const isDraw = squares.every(square => square !== null) && !winner ;

    function handleClicks(index){
        if(winner || squares[index] !== null) return ;

        const newSquares = [...squares];
        newSquares[index] = isXNext ? "X" : "O" ;

        setSquares(newSquares);
        
        const result = calculateWinner(newSquares) ;
        if(result){
            setScores(prev => ({
                ...prev , 
               [ result.winner] : prev[result.winner]+1
            }));
        }
        else if(newSquares.every(square => square !== null)){
            setScores(prev => ({
                ...prev,
                draws : prev.draws + 1 
            }));
        }
        
        setIsXNext(!isXNext);
    }

    function resetGame(){
        setSquares(Array(9).fill(null));
        setIsXNext(true);
    }

    function resetScores() {
        setScores({
            X:0,
            O:0,
            draws:0
        });
    }

    return(
        <div className="container">
            <h1>Tic Tac Toe</h1>
            
            <h2>
                {
                    winner ?  `Winner : ${winner}` : isDraw ? `Its a Draw` : `Current Player : ${isXNext ? "X" : "O"}`
                }
            </h2>

            <div className="scoreboard">
                <div className="score">
                    <h3>Player X</h3>
                    <p>{scores.X}</p>
                </div>
                <div className="score">
                    <h3>Draws</h3>
                    <p>{scores.draws}</p>
                </div>
                <div className="score">
                    <h3>Player O</h3>
                    <p>{scores.O}</p>
                </div>

                <button className="reset"
                onClick={()=>resetScores()}>
                    RESET SCORES
                </button>

            </div>

            <div className="board">
                {squares.map((value , index) =>(
                    <button className={`cell ${winningLine?.includes(index) ? "winning-cell" : ""}`}
                    key={index}
                    onClick={()=> handleClicks(index) }>
                        {value}
                    </button>
                ))}


            </div>
            <div>
                <button className="restartGame"
                onClick={ ()=> resetGame()}>RESTART</button>
                
            </div>
            
        </div>
    )
}
export default App ;