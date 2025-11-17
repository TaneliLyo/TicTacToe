import { useState } from "react";
import './App.css'

function Square({values, setValues, xToMove, setXToMove}) {
  const [winner, setWinner] = useState(null);
  function toMove() {
          xToMove === true
          ? setXToMove(false)
          : setXToMove(true)
  }

  function Winner(values) {
      const lines = [
          [0, 1, 2],
          [3, 4, 5],
          [6, 7, 8],
          [0, 3, 6],
          [1, 4, 7],
          [2, 5, 8],
          [0, 4, 8],
          [2, 4, 6]
      ];
      for (let i = 0; i < lines.length; i++) {
          const [a, b, c] = lines[i];
          if (values[a] && values[a] === values[b] && values[a] === values[c]) {
              return values[a];
          }
          
      }
      return null;
  }
  
  function setValue(index) {
          const newValues =[...values];
          newValues[index] = xToMove ? "X" : "O";
          setValues(newValues); 
          const result = Winner(newValues);
          if (result) {
              setWinner(result); 
          }        
  }
  function handleChange(index) {               
          
          setValue(index);
          
          toMove();
  }

  
  
  return (
      <>
          <p>{winner ? `Winner: ${winner}` : ""}</p>
          <div className="Mason">
              <button className="square" onClick={() => handleChange(0)} disabled={values[0] !== "" || winner !== null}>{values[0]}</button>
              <button className="square" onClick={() => handleChange(1)} disabled={values[1] !== "" || winner !== null}>{values[1]}</button>
              <button className="square" onClick={() => handleChange(2)} disabled={values[2] !== "" || winner !== null}>{values[2]}</button>
          </div>
          <div className="Mason">
              <button className="square" onClick={() => handleChange(3)} disabled={values[3] !== "" || winner !== null}>{values[3]}</button>
              <button className="square" onClick={() => handleChange(4)} disabled={values[4] !== "" || winner !== null}>{values[4]}</button>
              <button className="square" onClick={() => handleChange(5)} disabled={values[5] !== "" || winner !== null}>{values[5]}</button>
          </div>
          <div className="Mason">
              <button className="square" onClick={() => handleChange(6)} disabled={values[6] !== "" || winner !== null}>{values[6]}</button>
              <button className="square" onClick={() => handleChange(7)} disabled={values[7] !== "" || winner !== null}>{values[7]}</button>
              <button className="square" onClick={() => handleChange(8)} disabled={values[8] !== "" || winner !== null}>{values[8]}</button>
          </div>
      </>
  );
}

export default function App() {
  const [values, setValues] = useState(Array(9).fill(""))
  const [xToMove, setXToMove] = useState(true)

  function refreshPage(){ 
      window.location.reload(); 
  }
  return (
      <>
          <h3>Welcome to Tic-Tac-Toe</h3>
          <Square 
          values={values}
          setValues={setValues}
          xToMove={xToMove}
          setXToMove={setXToMove}
          />
          <button className="Peter" onClick={ refreshPage }> <span>New game</span> </button>
      </>
  );
}