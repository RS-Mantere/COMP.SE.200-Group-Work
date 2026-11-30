import { expect } from 'chai'
import clamp from '../src/clamp.js'

// Oracle: JSDoc of src/clamp.js ("Clamps number within the inclusive lower and upper bounds").
describe('clamp: unit tests', () => {
  it('raises a number below the range to the lower bound', () => {
    expect(clamp(-10, -5, 5)).to.equal(-5)
  })

  it('lowers a number above the range to the upper bound', () => {
    expect(clamp(10, -5, 5)).to.equal(5)
  })

  it('keeps a number inside the range unchanged', () => {
    expect(clamp(3, 1, 10)).to.equal(3)
  })

  it('keeps a number equal to the lower bound', () => {
    expect(clamp(1, 1, 10)).to.equal(1)
  })

  it('keeps a number equal to the upper bound', () => {
    expect(clamp(10, 1, 10)).to.equal(10)
  })

  it('limits a cart quantity to the stock of 99', () => {
    expect(clamp(150, 1, 99)).to.equal(99)
  })

  it('raises a page number of 0 to page 1', () => {
    expect(clamp(0, 1, 20)).to.equal(1)
  })

  it('converts numeric strings', () => {
    expect(clamp('15', '1', '10')).to.equal(10)
  })

  it('returns NaN when the number is NaN', () => {
    expect(clamp(NaN, 1, 10)).to.be.NaN
  })
})
