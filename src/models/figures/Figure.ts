import type { Cell } from '../Cell'

import logo from '../../assets/black_horse.png'
import { Colors } from '../Color'

export enum FiguresNames {
  FIGURE = 'Фигура',
  KING = 'Король',
  KNIGHT = 'Конь',
  PAWN = 'Пешка',
  QUEEN = 'Ферзь',
  ROOK = 'Ладья',
  BISHOP = 'Слон',
}

export class Figure {
  color: Colors
  logo: typeof logo | null
  cell: Cell
  name: FiguresNames
  id: number

  constructor(colors: Colors, cell: Cell) {
    this.color = colors
    this.cell = cell
    this.cell.figure = this
    this.logo = null
    this.name = FiguresNames.FIGURE
    this.id = Math.random()
  }

  //объявили общие условия - логика движения каждой фигуры описана внутри ее класса
  canMove(target: Cell): boolean {
    if (target.figure?.color === this.color) {
      return false
    }
    if (target.figure?.name === FiguresNames.KING) {
      return false
    }

    return true
  }

  moveFigure(target: Cell) {}
}
