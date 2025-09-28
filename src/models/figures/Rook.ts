import { Figure, FiguresNames } from './Figure'

import type { Cell } from '../Cell'
import { Colors } from '../Color'

import blackLogo from '../../assets/black_lad.png'
import whiteLogo from '../../assets/white_lad.png'

export class Rook extends Figure {
  constructor(color: Colors, cell: Cell) {
    super(color, cell)
    this.logo = color === Colors.BLACK ? blackLogo : whiteLogo
    this.name = FiguresNames.ROOK
  }

  canMove(target: Cell): boolean {
    if (!super.canMove(target)) {
      return false
    }

    if (this.cell.isEmptyVertical(target)) {
      return true
    }

    if (this.cell.isEmptyHorizontal(target)) {
      return true
    }

    return false
  }
}
