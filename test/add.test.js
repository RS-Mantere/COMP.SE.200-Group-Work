import { expect } from 'chai'
import add from '../src/add.js'

// Oracle: JSDoc of src/add.js ("Adds two numbers") and store needs from Scenario 2.
describe('add: unit tests', () => {
  it('adds two integers as in the JSDoc example', () => {
    expect(add(6, 4)).to.equal(10)
  })

  it('adds two prices', () => {
    expect(add(4.5, 2.25)).to.equal(6.75)
  })

  it('adds negative numbers and zero', () => {
    expect(add(-3, 5)).to.equal(2)
    expect(add(0, 0)).to.equal(0)
  })

  it('returns the other value when one argument is undefined', () => {
    expect(add(5, undefined)).to.equal(5)
    expect(add(undefined, 5)).to.equal(5)
  })

  it('returns 0 when both arguments are undefined', () => {
    expect(add(undefined, undefined)).to.equal(0)
  })

  it('gives a floating point result close to 0.3 for 0.1 + 0.2', () => {
    expect(add(0.1, 0.2)).to.be.closeTo(0.3, 1e-9)
  })

  it('adds numeric strings from form fields as numbers', () => {
    // Store requirement from Scenario 2. The plan expects this to fail,
    // because add.js joins strings instead of adding them.
    expect(add('6', '4')).to.equal(10)
  })

  it('adds a number and a numeric string as numbers', () => {
    expect(add(6, '4')).to.equal(10)
  })
})
