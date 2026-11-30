import { expect } from 'chai'
import toInteger from '../src/toInteger.js'

// Oracle: JSDoc of src/toInteger.js.
describe('toInteger: unit tests', () => {
  it('truncates a decimal number', () => {
    expect(toInteger(3.2)).to.equal(3)
  })

  it('truncates a negative decimal toward zero', () => {
    expect(toInteger(-3.7)).to.equal(-3)
  })

  it('returns 0 for Number.MIN_VALUE', () => {
    expect(toInteger(Number.MIN_VALUE)).to.equal(0)
  })

  it('returns Number.MAX_VALUE for Infinity', () => {
    expect(toInteger(Infinity)).to.equal(1.7976931348623157e+308)
    expect(toInteger(-Infinity)).to.equal(-1.7976931348623157e+308)
  })

  it('converts a numeric string quantity', () => {
    expect(toInteger('3.2')).to.equal(3)
    expect(toInteger('12')).to.equal(12)
  })

  it('returns 0 for NaN, a non numeric string, null and undefined', () => {
    expect(toInteger(NaN)).to.equal(0)
    expect(toInteger('abc')).to.equal(0)
    expect(toInteger(null)).to.equal(0)
    expect(toInteger(undefined)).to.equal(0)
  })

  it('keeps an integer unchanged', () => {
    expect(toInteger(5)).to.equal(5)
    expect(toInteger(0)).to.equal(0)
  })
})
