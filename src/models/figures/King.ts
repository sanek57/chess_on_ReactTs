import { Figure, FiguresNames } from './Figure'
import { Colors } from '../Color'
import type { Cell } from '../Cell'

import blackLogo from '../../assets/black_king.png'
import whiteLogo from '../../assets/white_king.png'

export class King extends Figure {
  constructor(color: Colors, cell: Cell) {
    super(color, cell)
    this.logo = color === Colors.BLACK ? blackLogo : whiteLogo
    this.name = FiguresNames.KING
  }

  canMove(target: Cell): boolean {
    if (!super.canMove(target)) {
      return false
    }

    // дельту также ищем через модуль
    const dx = Math.abs(this.cell.x - target.x)
    const dy = Math.abs(this.cell.y - target.y)

    if (
      (target.y === this.cell.y - 1 && target.x === this.cell.x) ||
      (target.y === this.cell.y + 1 && target.x === this.cell.x) ||
      (target.y === this.cell.y && target.x === this.cell.x - 1) ||
      (target.y === this.cell.y && target.x === this.cell.x + 1) ||
      (dx == 1 && dy == 1) ||
      (dx == 1 && dy == 1) && 
        (this.cell.board.getCell(target.x, target.y).isEmpty())
    ) {
      return true
    }

    return false
  }
}
