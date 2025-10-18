const { useState } = React;

function Square({ value, onClick, isWinning }) {
  return (
    <button className={"square" + (isWinning ? " winning" : "")} onClick={onClick}>
      {value}
    </button>
  );
}

function Board({ squares, onClick, winningLine }) {
  // Use two loops to generate 3x3 grid
  const size = 3;
  let rows = [];
  for (let r = 0; r < size; r++) {
    let cols = [];
    for (let c = 0; c < size; c++) {
      const idx = r * size + c;
      const isWinning = !!(winningLine && winningLine.includes(idx));
      cols.push(
        <Square key={idx} value={squares[idx]} onClick={() => onClick(idx)} isWinning={isWinning} />
      );
    }
    rows.push(
      <div key={r} className="board-row">
        {cols}
      </div>
    );
  }

  return <div className="board">{rows}</div>;
}

function calculateWinner(squares) {
  const lines = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a,b,c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: lines[i] };
    }
  }
  return null;
}

function Game() {
  const [history, setHistory] = useState([{ squares: Array(9).fill(null), movePos: null }]);
  const [stepNumber, setStepNumber] = useState(0);
  const [xIsNext, setXIsNext] = useState(true);
  const [ascending, setAscending] = useState(true);

  const current = history[stepNumber];
  const result = calculateWinner(current.squares);

  function handleClick(i) {
    const hist = history.slice(0, stepNumber + 1);
    const current = hist[hist.length -1];
    const squares = current.squares.slice();
    if (calculateWinner(squares) || squares[i]) return;
    squares[i] = xIsNext ? 'X' : 'O';
    setHistory(hist.concat([{ squares: squares, movePos: i }]));
    setStepNumber(hist.length);
    setXIsNext(!xIsNext);
  }

  function jumpTo(step) {
    setStepNumber(step);
    setXIsNext((step % 2) === 0);
  }

  const moves = history.map((step, move) => {
    const desc = move ? `Go to move #${move} (${posToRowCol(step.movePos)})` : 'Go to game start';
    const isCurrent = move === stepNumber;
    return {
      desc,
      move,
      isCurrent,
    };
  });

  const orderedMoves = ascending ? moves : moves.slice().reverse();

  const status = result ? `Winner: ${result.winner}` : (stepNumber === 9 ? 'Draw' : `Next player: ${xIsNext ? 'X' : 'O'}`);

  return (
    <div className="game">
      <div>
        <div className="controls">
          <button onClick={() => setAscending(!ascending)} className="toggle">Sort {ascending ? '▲' : '▼'}</button>
        </div>
        <div className="status">{status}</div>
        <Board squares={current.squares} onClick={(i) => handleClick(i)} winningLine={result ? result.line : null} />
      </div>
      <div className="moves">
        <div className="status">
          { /* For the current move only, show text instead of button */ }
          {orderedMoves.map(item => {
            // When descending, move numbers reversed; compute displayIndex
            const displayMove = item.move;
            if (item.isCurrent) {
              return <div key={item.move}>You are at move #{displayMove}</div>;
            }
            return (
              <div key={item.move}>
                <button onClick={() => jumpTo(item.move)}>{item.desc}</button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function posToRowCol(pos) {
  if (pos == null) return '';
  const row = Math.floor(pos / 3) + 1;
  const col = (pos % 3) + 1;
  return `${row}, ${col}`;
}

ReactDOM.render(<Game />, document.getElementById('root'));
