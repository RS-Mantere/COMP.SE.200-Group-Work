import { expect } from 'chai'
import isEmpty from '../src/isEmpty.js'

// Oracle: JSDoc of src/isEmpty.js and the Part 1 test plan.
describe('isEmpty: Part 1 plan test cases (self designed)', () => {
  it('Case 1: returns true for an empty string', () => {
    expect(isEmpty('')).to.equal(true)
  })

  it('Case 1: returns true for null', () => {
    expect(isEmpty(null)).to.equal(true)
  })

  it('Case 1: returns true for undefined', () => {
    expect(isEmpty(undefined)).to.equal(true)
  })

  it('Case 1: returns false for a filled text field', () => {
    expect(isEmpty('Milk')).to.equal(false)
  })

  it('Case 2: returns true for an empty cart array', () => {
    expect(isEmpty([])).to.equal(true)
  })

  it('Case 2: returns true for an empty filter object', () => {
    expect(isEmpty({})).to.equal(true)
  })

  it('Case 2: returns false for a cart with one product', () => {
    expect(isEmpty([{ id: 1, price: 4.90 }])).to.equal(false)
  })

  it('Case 2: returns false for a filter object with a category', () => {
    expect(isEmpty({ category: 'Dairy' })).to.equal(false)
  })

  it('Case 3: returns false for a whitespace string', () => {
    expect(isEmpty(' ')).to.equal(false)
  })

  it('Case 3: returns true for the number 0', () => {
    expect(isEmpty(0)).to.equal(true)
  })

  it('Case 3: returns true for the number 12.50', () => {
    expect(isEmpty(12.50)).to.equal(true)
  })
})

describe('isEmpty: additional unit tests', () => {
  it('returns true for an empty Map and Set', () => {
    expect(isEmpty(new Map())).to.equal(true)
    expect(isEmpty(new Set())).to.equal(true)
  })

  it('returns false for a Map and Set with entries', () => {
    expect(isEmpty(new Map([['a', 1]]))).to.equal(false)
    expect(isEmpty(new Set([1]))).to.equal(false)
  })

  it('returns true for an empty arguments object', function () {
    expect(isEmpty(arguments)).to.equal(true)
  })

  it('returns true for an empty typed array and false for a filled one', () => {
    expect(isEmpty(new Uint8Array(0))).to.equal(true)
    expect(isEmpty(new Uint8Array(2))).to.equal(false)
  })

  it('returns true for booleans as in the JSDoc example', () => {
    expect(isEmpty(true)).to.equal(true)
  })

  it('ignores inherited properties', () => {
    const proto = { inherited: 1 }
    const obj = Object.create(proto)
    expect(isEmpty(obj)).to.equal(true)
  })

  it('does not mutate the input', () => {
    const cart = [{ id: 1 }]
    isEmpty(cart)
    expect(cart).to.deep.equal([{ id: 1 }])
  })
})
