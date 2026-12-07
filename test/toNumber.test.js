import { expect } from 'chai'
import toNumber from '../src/toNumber.js'

// Oracle: JSDoc of src/toNumber.js and JavaScript Number conversion rules.
describe('toNumber: unit tests', () => {
  it('returns a number unchanged', () => {
    expect(toNumber(3.2)).to.equal(3.2)
    expect(toNumber(Number.MIN_VALUE)).to.equal(5e-324)
    expect(toNumber(Infinity)).to.equal(Infinity)
  })

  it('converts a decimal string price', () => {
    expect(toNumber('3.2')).to.equal(3.2)
  })

  it('trims whitespace around a string', () => {
    expect(toNumber('  4.90 ')).to.equal(4.9)
  })

  it('returns 0 for an empty string and whitespace string', () => {
    expect(toNumber('')).to.equal(0)
    expect(toNumber('   ')).to.equal(0)
  })

  it('returns NaN for a decimal comma string', () => {
    expect(toNumber('4,90')).to.be.NaN
  })

  it('returns NaN for a non numeric string', () => {
    expect(toNumber('abc')).to.be.NaN
  })

  it('converts binary and octal strings', () => {
    expect(toNumber('0b101')).to.equal(5)
    expect(toNumber('0o17')).to.equal(15)
  })

  it('converts an unsigned hex string and rejects a signed one', () => {
    expect(toNumber('0x1f')).to.equal(31)
    expect(toNumber('-0x1f')).to.be.NaN
  })

  it('returns NaN for a symbol', () => {
    expect(toNumber(Symbol('a'))).to.be.NaN
  })

  it('converts null, undefined and booleans', () => {
    expect(toNumber(null)).to.equal(0)
    expect(toNumber(undefined)).to.be.NaN
    expect(toNumber(true)).to.equal(1)
    expect(toNumber(false)).to.equal(0)
  })

  it('uses valueOf of an object', () => {
    expect(toNumber({ valueOf: () => 7 })).to.equal(7)
  })

  it('converts an object without a numeric valueOf through its string', () => {
    expect(toNumber({})).to.be.NaN
    expect(toNumber([5])).to.equal(5)
  })

  it('keeps negative zero', () => {
    expect(Object.is(toNumber(-0), -0)).to.equal(true)
  })
})
