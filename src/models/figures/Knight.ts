import { Figure, FiguresNames } from './Figure'

import type { Cell } from '../Cell'
import { Colors } from '../Color'

import blackLogo from '../../assets/black_horse.png'
import whiteLogo from '../../assets/white_horse.png'

export class Knight extends Figure {
  constructor(color: Colors, cell: Cell) {
    super(color, cell)
    this.logo = color === Colors.BLACK ? blackLogo : whiteLogo
    this.name = FiguresNames.KNIGHT
  }

  canMove(target: Cell): boolean {
    if (!super.canMove(target)) {
      return false
    }

    // x меняется на 2 когда идем вправо/влево иначе на 1
    // y меняетя на 1

    // x меняется на 1
    // y меняется на 2 когда идем вверх/вниз иначе на 1

    // дельту также ищем через модуль
    const dx = Math.abs(this.cell.x - target.x)
    const dy = Math.abs(this.cell.y - target.y)

    return (dx == 1 && dy == 2) || (dx == 2 && dy == 1)
  }
}
