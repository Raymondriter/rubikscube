import { describe, expect, it } from 'vitest'
import { createSolvedCubies, resetToSolved } from './cubeState'
import { isSolved } from './solvedCheck'
import { applyScramble, generateScramble } from './scramble'

// cubeState.test.ts covers the scramble invariants that need the whole cube
// (no same-axis repeats; scramble + inverse solves). These pin the
// generator's own contract: lengths, token shape, and the reset lifecycle.
describe('generateScramble', () => {
  it('defaults to 22 moves', () => {
    expect(generateScramble()).toHaveLength(22)
  })

  it('honours edge-case lengths', () => {
    expect(generateScramble(0)).toEqual([])
    expect(generateScramble(1)).toHaveLength(1)
  })

  it('only ever emits the six faces with an optional prime/double suffix', () => {
    for (const token of generateScramble(200)) {
      expect(token).toMatch(/^[RLUDFB]['2]?$/)
    }
  })
})

describe('scramble lifecycle', () => {
  it('a fixed scramble unsolves the cube, and resetToSolved restores it', () => {
    const cubies = createSolvedCubies()
    applyScramble(cubies, ['R', 'U', "F'"])
    expect(isSolved(cubies)).toBe(false)
    resetToSolved(cubies)
    expect(isSolved(cubies)).toBe(true)
  })
})
