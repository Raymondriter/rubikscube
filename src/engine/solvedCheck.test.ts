import { describe, expect, it } from 'vitest'
import { applyMove, createSolvedCubies } from './cubeState'
import { parseMove } from './notation'
import { isCubieHome } from './solvedCheck'

// isCubieHome is the per-piece building block the lesson step-checks reuse,
// but cubeState.test.ts only exercises the whole-cube isSolved/isColorSolved
// wrappers. These tests pin the per-cubie contract directly.
describe('isCubieHome', () => {
  it('is true for all 26 cubies of a fresh cube', () => {
    const cubies = createSolvedCubies()
    expect(cubies.filter((c) => isCubieHome(c))).toHaveLength(26)
  })

  it('is false for exactly the turned layer after R, true for the rest', () => {
    const cubies = createSolvedCubies()
    applyMove(cubies, parseMove('R'))
    // An R turn displaces 8 cubies: the layer's 4 corners and 4 edges. The
    // R center also turns, but it still reads home — its one sticker's
    // normal lies on the turn axis, so neither its position nor its facing
    // changes. 26 - 8 = 18 stay home.
    expect(cubies.filter((c) => isCubieHome(c))).toHaveLength(18)
  })

  it('returns to all-home after the inverse move', () => {
    const cubies = createSolvedCubies()
    applyMove(cubies, parseMove('R'))
    applyMove(cubies, parseMove("R'"))
    expect(cubies.every((c) => isCubieHome(c))).toBe(true)
  })

  it('a cubie untouched by a move stays home while its neighbours move', () => {
    const cubies = createSolvedCubies()
    const lCenter = cubies.find(
      (c) => c.kind === 'center' && c.homePosition.x === -1,
    )
    expect(lCenter).toBeDefined()
    applyMove(cubies, parseMove('R'))
    expect(isCubieHome(lCenter!)).toBe(true)
  })
})
