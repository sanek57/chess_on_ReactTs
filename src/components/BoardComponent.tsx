import React, { useEffect, useState, type FC } from 'react'
import type { Board } from '../models/Board'
import { CellComponent } from './CellComponent'
import type { Cell } from '../models/Cell'
import type { Player } from '../models/Player'
import { Colors } from '../models/Color'

interface BoardProps {
  board: Board
  setBoard: (board: Board) => void
  currentPlayer: Player | null
  swapPlayer: () => void
}

export const BoardComponent: FC<BoardProps> = ({
  board,
  setBoard,
  currentPlayer,
  swapPlayer,
}) => {
  const [selectedCell, setSelectedCell] = useState<Cell | null>(null)

  function click(cell: Cell) {
    if (cell === selectedCell) {
      setSelectedCell(null)
      return
    }

    if (
      selectedCell &&
      selectedCell !== cell &&
      selectedCell.figure?.canMove(cell)
    ) {
      selectedCell.moveFigure(cell)
      swapPlayer()
      setSelectedCell(null)
    } else {
      if (cell.figure?.color === currentPlayer?.color) setSelectedCell(cell)
    }
  }

  useEffect(() => {
    higlightCells()
  }, [selectedCell])

  function higlightCells() {
    // при выполнении компонент не перерендерится -
    //  поэтому сделали еще одну функцию для смены состояния и отрисовки доски
    board.highlightCells(selectedCell)
    updateBoard()
  }

  function updateBoard() {
    const newBoard = board.getCopyBoard()
    setBoard(newBoard)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <h3>Ходят {currentPlayer?.color}</h3>
      <div className='board'>
        {board.cells.map((row, index) => (
          <>
            <React.Fragment key={index}>
              {row.map(cell => (
                <CellComponent
                  click={click}
                  key={cell.id}
                  cell={cell}
                  selected={
                    cell.x === selectedCell?.x && cell.y === selectedCell?.y
                  }
                />
              ))}
            </React.Fragment>
            <div className='mark_right'>{Math.abs(index - 8)}</div>
          </>
        ))}
      </div>
      <div style={{ display: 'flex' }}>
        {['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].map(item => (
          <div className='mark_bottom'>{item}</div>
        ))}
      </div>
    </div>
  )
}
