import { expect } from 'chai'
import ceil from '../src/ceil.js'

// Oracle: JSDoc of src/ceil.js and the Part 1 test plan.
describe('ceil: Part 1 plan test cases (self designed)', () => {
  it('Case 1: rounds a page ratio up to a whole number with default precision', () => {
    expect(ceil(4.006)).to.equal(5)
  })

  it('Case 1: rounds a price up to two decimals', () => {
    expect(ceil(6.004, 2)).to.equal(6.01)
  })

  it('Case 2: keeps a value that already has two decimals', () => {
    expect(ceil(4.50, 2)).to.equal(4.5)
  })

  it('Case 2: keeps zero as zero', () => {
    expect(ceil(0, 2)).to.equal(0)
  })

  it('Case 2: rounds a negative number toward positive infinity', () => {
    expect(ceil(-6.004, 2)).to.equal(-6)
  })

  it('Case 3: converts a numeric string from a form input', () => {
    expect(ceil('4.006', 2)).to.equal(4.01)
  })

  it('Case 3: returns NaN for a non numeric string', () => {
    expect(ceil('abc', 2)).to.be.NaN
  })
})

describe('ceil: additional unit tests', () => {
  it('rounds up to a negative precision as in the JSDoc example', () => {
    expect(ceil(6040, -2)).to.equal(6100)
  })

  it('returns an integer unchanged with default precision', () => {
    expect(ceil(7)).to.equal(7)
  })

  it('rounds the smallest step above a cent up to the next cent', () => {
    expect(ceil(4.901, 2)).to.equal(4.91)
  })

  it('treats precision null as precision 0', () => {
    expect(ceil(4.1, null)).to.equal(5)
  })

  it('returns NaN for undefined input', () => {
    expect(ceil(undefined, 2)).to.be.NaN
  })
})
